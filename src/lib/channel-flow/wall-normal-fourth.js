/**
 * Fourth-order staggered differences across the channel, for the Fourier
 * solver in `spectral-channel-flow.js`.
 *
 * The wall-normal coordinate is mapped from a uniform computational
 * coordinate xi in [0, 1], y = y(xi), with Jacobian J = dy/dxi. Row j has
 * its centre at xi = (j + 1/2) / Ny and its lower face at xi = j / Ny. On
 * the uniform xi grid the staggered difference and interpolation are
 *
 *   (D f)_j = [9/8 (f_{j+1/2} - f_{j-1/2}) - 1/24 (f_{j+3/2} - f_{j-3/2})] / dxi
 *   (I f)_j = 9/16 (f_{j+1/2} + f_{j-1/2}) - 1/16 (f_{j+3/2} + f_{j-3/2})
 *
 * and d/dy is D divided by J.
 *
 * The convective term is the fourth-order energy-conserving form of
 * Morinishi et al. (1998), carried to a mapped grid as in Vasilyev (2000):
 * a combination, with weights 9/8 and -1/8, of two second-order divergence
 * forms whose fluxes span one and three cells, with the advecting flux
 * interpolated at fourth order. In the interior it conserves kinetic energy
 * as the second-order scheme does. The wall-normal differences of those
 * fluxes are taken on the grid before the transforms in x and z, which
 * comes to the same thing as taking them afterwards and costs three
 * transforms where six would be needed; see `products`.
 *
 * Stencils near a wall reach beyond it. The mapping is smooth, so its
 * Jacobian is simply evaluated there. In the viscous term, the divergence
 * and the pressure gradient, the values of the flow beyond the wall are
 * extrapolated with the cubic that passes through the three nearest interior
 * values and through zero on the wall, which is where the no-slip condition
 * enters. A plain reflection of the interior values would be simpler but
 * limits the scheme to second order.
 *
 * The convective fluxes are the exception. There the reflection is kept,
 * because the sums that express conservation of energy only close at the
 * wall if the values beyond it are mirror images. With extrapolated values
 * in the fluxes the scheme is unstable without viscosity. The fluxes are
 * small next to a no-slip wall, so the reflection costs little accuracy
 * there.
 *
 * The pressure equation, the divergence of the gradient, couples each row
 * to four on either side, so the tridiagonal solve of the second-order
 * scheme becomes a banded one. Its LU factors are computed in double
 * precision for every retained wavenumber pair and stored.
 */

const BAND = 4;
export const LU_FLOATS = 2 * BAND + 1;
export const FOURTH_ORDER_PRODUCTS = 8;
// Rows beyond each wall for which the metric is tabulated.
const METRIC_GHOSTS = 3;

/**
 * Weights that extrapolate to position `target` from values at positions
 * `nodes`, with the polynomial that also vanishes at 0.
 */
function ghostWeights(nodes, target) {
  return nodes.map((xn, n) => {
    let w = target / xn;
    nodes.forEach((xm, m) => {
      if (m !== n) w *= (target - xm) / (xn - xm);
    });
    return w;
  });
}

/**
 * Ghost rules for a wall. Centre values (u, w) sit at 1/2, 3/2, 5/2 cells
 * from it and face values (v) at 1, 2, 3.
 *
 * No slip: every component vanishes on the wall, and is extrapolated with
 * the cubic through that zero. Free slip: the tangential components have
 * zero gradient there, so they are mirrored, and v, which still vanishes,
 * is mirrored with a change of sign. For a field that really has those
 * symmetries, as between two free-slip walls, the mirror image is exact.
 */
function ghostRules(freeSlip) {
  if (freeSlip) {
    return {
      centre: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
      face: [[-1, 0, 0], [0, -1, 0]],
    };
  }
  return {
    centre: [-0.5, -1.5, -2.5].map((t) => ghostWeights([0.5, 1.5, 2.5], t)),
    face: [-1, -2].map((t) => ghostWeights([1, 2, 3], t)),
  };
}

/**
 * Ghost rules for the convective fluxes alone: every component mirrored
 * with a change of sign (or, between free-slip walls, as above). With these
 * the sums that express conservation of energy still telescope at a wall,
 * which the cubic extrapolation does not allow. Used everywhere, they would
 * reduce the scheme to second order; confined to the convective fluxes,
 * which are small next to a no-slip wall, they cost little accuracy.
 */
function convectiveGhostRules(freeSlip) {
  if (freeSlip) return ghostRules(true);
  return {
    centre: [[-1, 0, 0], [0, -1, 0], [0, 0, -1]],
    face: [[-1, 0, 0], [0, -1, 0]],
  };
}

/** The rules for the lower and the upper wall of a configuration. */
function wallRules(cfg, convective = false) {
  const rules = convective ? convectiveGhostRules : ghostRules;
  return { lo: rules(cfg.wallSign === 1), hi: rules((cfg.wallSignTop ?? cfg.wallSign) === 1) };
}

const vec3 = (w) => `vec3f(${w.map((x) => x.toExponential(9)).join(', ')})`;

/** WGSL for the mirrored metric lookups and the ghost weights. */
function metricWGSL(binding, ghosts) {
  return /* wgsl */ `
// Entry j + ${METRIC_GHOSTS}, for j from -${METRIC_GHOSTS} to NY + ${METRIC_GHOSTS}: (1 / (J dxi) at centre j,
// 1 / (J dxi) at face j, J at centre j, J at face j). Beyond the walls the
// metric is that of the mapping continued smoothly, not a mirror image.
@group(0) @binding(${binding}) var<storage, read> metric: array<vec4f>;
// Ghost weights below the lower wall, and above the upper one.
const WC = array<vec3f, 3>(${ghosts.lo.centre.map(vec3).join(', ')});
const WF = array<vec3f, 2>(${ghosts.lo.face.map(vec3).join(', ')});
const WCT = array<vec3f, 3>(${ghosts.hi.centre.map(vec3).join(', ')});
const WFT = array<vec3f, 2>(${ghosts.hi.face.map(vec3).join(', ')});
fn rc(j: i32) -> u32 {
  if (j < 0) { return u32(-1 - j); }
  if (j >= i32(NY)) { return u32(2 * i32(NY) - 1 - j); }
  return u32(j);
}
fn iJc(j: i32) -> f32 { return metric[u32(j + ${METRIC_GHOSTS})].x; }
fn iJf(j: i32) -> f32 { return metric[u32(j + ${METRIC_GHOSTS})].y; }
fn Jc(j: i32) -> f32 { return metric[u32(j + ${METRIC_GHOSTS})].z; }
fn Jf(j: i32) -> f32 { return metric[u32(j + ${METRIC_GHOSTS})].w; }
`;
}

/**
 * WGSL function `name(args, j: i32) -> type` giving a centre value on any
 * row, extrapolated beyond the walls. `at(row)` is the expression for the
 * stored value on interior row `row` (a u32 expression).
 */
function centreAccessor(name, args, type, at) {
  return /* wgsl */ `
fn ${name}(${args}j: i32) -> ${type} {
  if (j >= 0 && j < i32(NY)) { return ${at('u32(j)')}; }
  if (j < 0) {
    let w = WC[u32(-1 - j)];
    return w.x * ${at('0u')} + w.y * ${at('1u')} + w.z * ${at('2u')};
  }
  let w = WCT[u32(j - i32(NY))];
  return w.x * ${at('NY - 1u')} + w.y * ${at('NY - 2u')} + w.z * ${at('NY - 3u')};
}
`;
}

/** The same for a face value, which is zero on both walls. */
function faceAccessor(name, args, type, zero, at) {
  return /* wgsl */ `
fn ${name}(${args}j: i32) -> ${type} {
  if (j == 0 || j == i32(NY)) { return ${zero}; }
  if (j > 0 && j < i32(NY)) { return ${at('u32(j)')}; }
  if (j < 0) {
    let w = WF[u32(-1 - j)];
    return w.x * ${at('1u')} + w.y * ${at('2u')} + w.z * ${at('3u')};
  }
  let w = WFT[u32(j - i32(NY) - 1)];
  return w.x * ${at('NY - 1u')} + w.y * ${at('NY - 2u')} + w.z * ${at('NY - 3u')};
}
`;
}

const D = (hi, lo, far, near) => `(1.125 * (${hi} - ${lo}) - (1.0 / 24.0) * (${far} - ${near}))`;

/**
 * The eight fields the convective term is transformed from, all of them
 * formed in physical space on row j:
 *
 *   0 u u    1 u w    2 w w                      at the centre
 *   3, 4     d/dy of the fluxes of u and w       at the centre
 *   5 v utilde    6 v wtilde                     on the face below
 *   7        d/dy of the flux of v               on the face below
 *
 * The wall-normal fluxes are products too:
 *
 *   v ubar1, v ubar3, v wbar1, v wbar3           on faces
 *   vhat vbar1, vhat vbar3                       at centres
 *
 * where bar1 and bar3 are plain means of the two values one and three
 * half-cells either side, vhat is v interpolated to the centre at fourth
 * order, and utilde is the fourth-order interpolation of J u divided by J,
 * the flux that carries v. Only their differences across the channel are
 * needed, and differencing commutes with the transforms in x and z and
 * with the truncation that follows. So the differences are taken here, on
 * the grid, and three fields are transformed where the six fluxes would
 * otherwise be. The right-hand side then needs nothing from neighbouring
 * rows of the transformed fields.
 */
function products() {
  return /* wgsl */ `
${centreAccessor('uw', 'i: u32, k: u32, ', 'vec2f', (r) => `P(i, k, ${r}).xz`)}
${faceAccessor('vf', 'i: u32, k: u32, ', 'f32', '0.0', (r) => `P(i, k, ${r}).y`)}
fn sample(i: u32, k: u32, row: u32) -> array<f32, ${FOURTH_ORDER_PRODUCTS}> {
  let j = i32(row);
  // (u, w) on rows j - 3 .. j + 3 and v on faces j - 3 .. j + 3. The lowest
  // face is held within the rows the ghost rules cover; where that matters
  // its value is not used.
  var um3: vec2f; var um2: vec2f; var um1: vec2f; var u0: vec2f; var up1: vec2f; var up3: vec2f;
  var vm3: f32; var vm2: f32; var vm1: f32; var v0: f32; var vp1: f32; var vp2: f32; var vp3: f32;
  if (j >= 4 && j + 3 < i32(NY)) {
    // Away from the walls every row is read once and holds all three.
    let a = P(i, k, row - 3u); let b = P(i, k, row - 2u); let c = P(i, k, row - 1u);
    let d = P(i, k, row);
    let e = P(i, k, row + 1u); let f = P(i, k, row + 2u); let g = P(i, k, row + 3u);
    um3 = a.xz; um2 = b.xz; um1 = c.xz; u0 = d.xz; up1 = e.xz; up3 = g.xz;
    vm3 = a.y; vm2 = b.y; vm1 = c.y; v0 = d.y; vp1 = e.y; vp2 = f.y; vp3 = g.y;
  } else {
    um3 = uw(i, k, j - 3);
    um2 = uw(i, k, j - 2);
    um1 = uw(i, k, j - 1);
    u0 = uw(i, k, j);
    up1 = uw(i, k, j + 1);
    up3 = uw(i, k, j + 3);
    vm3 = vf(i, k, max(j - 3, -2));
    vm2 = vf(i, k, j - 2);
    vm1 = vf(i, k, j - 1);
    v0 = vf(i, k, j);
    vp1 = vf(i, k, j + 1);
    vp2 = vf(i, k, j + 2);
    vp3 = vf(i, k, j + 3);
  }

  var out = array<f32, ${FOURTH_ORDER_PRODUCTS}>();
  out[0] = u0.x * u0.x;
  out[1] = u0.x * u0.y;
  out[2] = u0.y * u0.y;
  // Fluxes of (u, w) through faces j + 1 and j, with the one-cell mean,
  // and through faces j + 2 and j - 1, with the three-cell mean.
  let near1 = vp1 * 0.5 * (u0 + up1);
  let near0 = v0 * 0.5 * (um1 + u0);
  let far1 = vp2 * 0.5 * (u0 + up3);
  let far0 = vm1 * 0.5 * (um3 + u0);
  let across = iJc(j) * ${D('near1', 'near0', 'far1', 'far0')};
  out[3] = across.x;
  out[4] = across.y;
  if (j >= 1) {
    let carried = (0.5625 * (Jc(j - 1) * um1 + Jc(j) * u0)
                 - 0.0625 * (Jc(j - 2) * um2 + Jc(j + 1) * up1)) / Jf(j);
    out[5] = v0 * carried.x;
    out[6] = v0 * carried.y;
    // v at centres j - 2 .. j + 1, and its fluxes there: the one-cell mean
    // at centres j and j - 1, the three-cell mean at j + 1 and j - 2.
    let hm2 = 0.5625 * (vm2 + vm1) - 0.0625 * (vm3 + v0);
    let hm1 = 0.5625 * (vm1 + v0) - 0.0625 * (vm2 + vp1);
    let h0 = 0.5625 * (v0 + vp1) - 0.0625 * (vm1 + vp2);
    let hp1 = 0.5625 * (vp1 + vp2) - 0.0625 * (v0 + vp3);
    let vnear1 = h0 * 0.5 * (v0 + vp1);
    let vnear0 = hm1 * 0.5 * (vm1 + v0);
    let vfar1 = hp1 * 0.5 * (v0 + vp3);
    let vfar0 = hm2 * 0.5 * (vm3 + v0);
    out[7] = iJf(j) * ${D('vnear1', 'vnear0', 'vfar1', 'vfar0')};
  }
  return out;
}
`;
}

function predictorShader(cfg, header) {
  const F = FOURTH_ORDER_PRODUCTS;
  const ghosts = wallRules(cfg);
  const implicit = !!cfg.implicitViscosity;
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> spec: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> rprev: array<vec2f>;
@group(0) @binding(2) var<storage, read> prod: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> star: array<vec2f>;
${metricWGSL(4, ghosts)}
@group(0) @binding(5) var<uniform> params: Params;
${implicit ? `// The wall-normal part of the viscous operator, row by row: seven entries
// for a centre field (u, w), then seven for the face field v.
@group(0) @binding(6) var<storage, read> bands: array<f32>;
// Per site, what back substitution needs: three entries of the eliminated
// row for the centre fields and three for v.
@group(0) @binding(7) var<storage, read_write> factors: array<f32>;
// The pressure on any row, mirrored through the walls like phi.
fn pp(col: u32, j: i32) -> vec2f { return spec[4u * (col + PLANE * rc(j)) + 3u]; }
// One row of a banded system with three entries either side of the
// diagonal, reduced with the three rows before it. Those are already
// reduced and scaled to a unit diagonal, so that row r - q reads
// x[r - q] + c.x x[r - q + 1] + c.y x[r - q + 2] + c.z x[r - q + 3] = y.
struct Row { lower: vec3f, d: f32, upper: vec3f }
fn bandRow(o: u32, shift: f32) -> Row {
  let t = params.theta;
  return Row(
    -t * vec3f(bands[o], bands[o + 1u], bands[o + 2u]),
    shift - t * bands[o + 3u],
    -t * vec3f(bands[o + 4u], bands[o + 5u], bands[o + 6u]));
}
// Multipliers of rows r - 3, r - 2, r - 1 and the reduced row's reciprocal
// pivot and scaled upper entries.
struct Reduced { m: vec3f, inv: f32, c: vec3f }
fn reduce(row: Row, c3: vec3f, c2: vec3f, c1: vec3f) -> Reduced {
  let m3 = row.lower.x;
  let m2 = row.lower.y - m3 * c3.x;
  let m1 = row.lower.z - m3 * c3.y - m2 * c2.x;
  let d = row.d - m3 * c3.z - m2 * c2.y - m1 * c1.x;
  let u = vec3f(row.upper.x - m2 * c2.z - m1 * c1.y, row.upper.y - m1 * c1.z, row.upper.z);
  let inv = 1.0 / d;
  return Reduced(vec3f(m3, m2, m1), inv, u * inv);
}
` : ''}
${centreAccessor('sc', 'c: u32, col: u32, ', 'vec2f', (r) => `spec[4u * (col + PLANE * (${r})) + c]`)}
${faceAccessor('sv', 'col: u32, ', 'vec2f', 'vec2f(0.0)', (r) => `spec[4u * (col + PLANE * (${r})) + 1u]`)}
// d/dy of a centre field at face f, and of the face field v at centre c.
fn slope(c: u32, col: u32, f: i32) -> vec2f {
  return iJf(f) * ${D('sc(c, col, f)', 'sc(c, col, f - 1)', 'sc(c, col, f + 1)', 'sc(c, col, f - 2)')};
}
fn slopeV(col: u32, c: i32) -> vec2f {
  return iJc(c) * ${D('sv(col, c + 1)', 'sv(col, c)', 'sv(col, c + 2)', 'sv(col, c - 1)')};
}
// One thread per wavenumber pair, marching up the column. The viscous term
// is a difference of slopes that are themselves differences, and evaluated
// row by row it would fetch each value sixteen times. Here the last four
// values and the last four slopes of each component travel up the column
// with the thread, so every value is fetched and every slope formed once.
@compute @workgroup_size(${cfg.columnWorkgroup})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let m = gid.x;
  let n = gid.y;
  if (m >= KXN || n >= NZC) { return; }
  let col = m + KXN * n;
  let kx = KX0 * f32(m);
  let kz = waveZ(n);

  // On row j: values on rows j .. j + 3, and slopes at faces j - 1 .. j + 2
  // (for v, which lives on faces, at centres j - 2 .. j + 1).
  var u1 = sc(0u, col, 0); var u2 = sc(0u, col, 1); var u3 = sc(0u, col, 2);
  var w1 = sc(2u, col, 0); var w2 = sc(2u, col, 1); var w3 = sc(2u, col, 2);
  var v1 = sv(col, 0); var v2 = sv(col, 1); var v3 = sv(col, 2);
  var gu1 = slope(0u, col, -1); var gu2 = slope(0u, col, 0); var gu3 = slope(0u, col, 1);
  var gw1 = slope(2u, col, -1); var gw2 = slope(2u, col, 0); var gw3 = slope(2u, col, 1);
  // The slope two rows below the wall is never used.
  var gv1 = vec2f(0.0); var gv2 = slopeV(col, -1); var gv3 = slopeV(col, 0);
${implicit ? `
  // With the viscous term implicit, the change x in each component solves
  //   (1 - theta (L - k^2)) x = right-hand side
  // up its column, L being the wall-normal part of the operator. The
  // matrix depends on the wavenumber and on the time step, so it is
  // reduced here as the thread climbs, keeping the last three reduced rows
  // and right-hand sides at hand, and solved on the way back down.
  let aDt = 1.0 / params.invAlphaDt;
  let diagonal = 1.0 + params.theta * (kx * kx + kz * kz);
  var cc1 = vec3f(0.0); var cc2 = vec3f(0.0); var cc3 = vec3f(0.0);
  var cf1 = vec3f(0.0); var cf2 = vec3f(0.0); var cf3 = vec3f(0.0);
  var yu1 = vec2f(0.0); var yu2 = vec2f(0.0); var yu3 = vec2f(0.0);
  var yw1 = vec2f(0.0); var yw2 = vec2f(0.0); var yw3 = vec2f(0.0);
  var yv1 = vec2f(0.0); var yv2 = vec2f(0.0); var yv3 = vec2f(0.0);
` : ''}
  for (var r = 0u; r < NY; r++) {
    let j = i32(r);
    let s = col + PLANE * r;
    let u0 = u1; u1 = u2; u2 = u3; u3 = sc(0u, col, j + 3);
    let w0 = w1; w1 = w2; w2 = w3; w3 = sc(2u, col, j + 3);
    let v0 = v1; v1 = v2; v2 = v3; v3 = sv(col, j + 3);
    let gu0 = gu1; gu1 = gu2; gu2 = gu3; gu3 = iJf(j + 2) * ${D('u2', 'u1', 'u3', 'u0')};
    let gw0 = gw1; gw1 = gw2; gw2 = gw3; gw3 = iJf(j + 2) * ${D('w2', 'w1', 'w3', 'w0')};
    let gv0 = gv1; gv1 = gv2; gv2 = gv3; gv3 = iJc(j + 1) * ${D('v2', 'v1', 'v3', 'v0')};

    // The convective term: products differentiated in x and z here, and
    // the wall-normal part already differenced before it was transformed.
    let uw = prod[${F}u * s + 1u];
    let convU = mulI(kx, prod[${F}u * s]) + mulI(kz, uw) + prod[${F}u * s + 3u];
    let viscU = -(kx * kx + kz * kz) * u0 + iJc(j) * ${D('gu2', 'gu1', 'gu3', 'gu0')};
    var ru = -convU${implicit ? '' : ' + params.nu * viscU'};
    let convW = mulI(kx, uw) + mulI(kz, prod[${F}u * s + 2u]) + prod[${F}u * s + 4u];
    let viscW = -(kx * kx + kz * kz) * w0 + iJc(j) * ${D('gw2', 'gw1', 'gw3', 'gw0')};
    var rw = -convW${implicit ? '' : ' + params.nu * viscW'};
    // In a frame moving along x at speed c, d/dt gains c d/dx.
    ru += mulI(kx * params.frame, u0);
    rw += mulI(kx * params.frame, w0);
    if (m == 0u && n == 0u) { ru.x += params.fx * ${(cfg.Nx * cfg.Nz).toFixed(1)}; }

    var rv = vec2f(0.0);
    var viscV = vec2f(0.0);
    if (j > 0) {
      let conv = mulI(kx, prod[${F}u * s + 5u]) + mulI(kz, prod[${F}u * s + 6u]) + prod[${F}u * s + 7u];
      viscV = -(kx * kx + kz * kz) * v0 + iJf(j) * ${D('gv2', 'gv1', 'gv3', 'gv0')};
      rv = -conv${implicit ? '' : ' + params.nu * viscV'} + mulI(kx * params.frame, v0);
    }
${implicit ? `
    // Right-hand sides, for the change in each component over the stage:
    // the explicit terms, the viscous term of the present velocity, both
    // halves of it, and the gradient of the pressure as it stands. The
    // projection then only has to find the change in the pressure. Solving
    // for the change keeps the rounding of the solve in proportion to it;
    // solving for the velocity itself loses a digit or two in single
    // precision, every stage.
    let p0 = spec[4u * s + 3u];
    var yu = params.a * ru + params.b * rprev[4u * s] + 2.0 * params.theta * viscU - aDt * mulI(kx, p0);
    var yw = params.a * rw + params.b * rprev[4u * s + 2u] + 2.0 * params.theta * viscW - aDt * mulI(kz, p0);
    var yv = vec2f(0.0);
    if (j > 0) {
      let gradP = iJf(j) * ${D('pp(col, j)', 'pp(col, j - 1)', 'pp(col, j + 1)', 'pp(col, j - 2)')};
      yv = params.a * rv + params.b * rprev[4u * s + 1u] + 2.0 * params.theta * viscV - aDt * gradP;
    }
    rprev[4u * s] = ru;
    rprev[4u * s + 1u] = rv;
    rprev[4u * s + 2u] = rw;

    let centre = reduce(bandRow(14u * r, diagonal), cc3, cc2, cc1);
    yu = (yu - centre.m.x * yu3 - centre.m.y * yu2 - centre.m.z * yu1) * centre.inv;
    yw = (yw - centre.m.x * yw3 - centre.m.y * yw2 - centre.m.z * yw1) * centre.inv;
    cc3 = cc2; cc2 = cc1; cc1 = centre.c;
    yu3 = yu2; yu2 = yu1; yu1 = yu;
    yw3 = yw2; yw2 = yw1; yw1 = yw;
    let face = reduce(bandRow(14u * r + 7u, diagonal), cf3, cf2, cf1);
    yv = (yv - face.m.x * yv3 - face.m.y * yv2 - face.m.z * yv1) * face.inv;
    cf3 = cf2; cf2 = cf1; cf1 = face.c;
    yv3 = yv2; yv2 = yv1; yv1 = yv;

    star[4u * s] = yu;
    star[4u * s + 1u] = yv;
    star[4u * s + 2u] = yw;
    factors[6u * s] = centre.c.x; factors[6u * s + 1u] = centre.c.y; factors[6u * s + 2u] = centre.c.z;
    factors[6u * s + 3u] = face.c.x; factors[6u * s + 4u] = face.c.y; factors[6u * s + 5u] = face.c.z;
  }

  // Back substitution, keeping the three rows above at hand.
  var xu1 = vec2f(0.0); var xu2 = vec2f(0.0); var xu3 = vec2f(0.0);
  var xw1 = vec2f(0.0); var xw2 = vec2f(0.0); var xw3 = vec2f(0.0);
  var xv1 = vec2f(0.0); var xv2 = vec2f(0.0); var xv3 = vec2f(0.0);
  for (var r = NY; r > 0u; ) {
    r--;
    let s = col + PLANE * r;
    let c = vec3f(factors[6u * s], factors[6u * s + 1u], factors[6u * s + 2u]);
    let f = vec3f(factors[6u * s + 3u], factors[6u * s + 4u], factors[6u * s + 5u]);
    let xu = star[4u * s] - c.x * xu1 - c.y * xu2 - c.z * xu3;
    let xw = star[4u * s + 2u] - c.x * xw1 - c.y * xw2 - c.z * xw3;
    let xv = star[4u * s + 1u] - f.x * xv1 - f.y * xv2 - f.z * xv3;
    xu3 = xu2; xu2 = xu1; xu1 = xu;
    xw3 = xw2; xw2 = xw1; xw1 = xw;
    xv3 = xv2; xv2 = xv1; xv1 = xv;
    star[4u * s] = spec[4u * s] + xu;
    star[4u * s + 1u] = spec[4u * s + 1u] + xv;
    star[4u * s + 2u] = spec[4u * s + 2u] + xw;
  }
}
` : `
    star[4u * s] = u0 + params.a * ru + params.b * rprev[4u * s];
    star[4u * s + 1u] = spec[4u * s + 1u] + params.a * rv + params.b * rprev[4u * s + 1u];
    star[4u * s + 2u] = w0 + params.a * rw + params.b * rprev[4u * s + 2u];
    rprev[4u * s] = ru;
    rprev[4u * s + 1u] = rv;
    rprev[4u * s + 2u] = rw;
  }
}
`}`;
}

const divergenceOf = (field) =>
  `mulI(kx, ${field}[4u * s]) + mulI(kz, ${field}[4u * s + 2u])
     + iJc(j) * ${D('vface(col, j + 1)', 'vface(col, j)', 'vface(col, j + 2)', 'vface(col, j - 1)')}`;

function projectionShader(cfg, header) {
  const L = LU_FLOATS;
  const ghosts = wallRules(cfg);
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> star: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> spec: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> phi: array<vec2f>;
// Per site: multipliers for the four rows below, the reciprocal pivot, and
// the four upper entries.
@group(0) @binding(3) var<storage, read> lu: array<f32>;
${metricWGSL(5, ghosts)}
@group(0) @binding(6) var<uniform> params: Params;

${faceAccessor('vface', 'col: u32, ', 'vec2f', 'vec2f(0.0)', (r) => `star[4u * (col + PLANE * (${r})) + 1u]`)}
// phi on any row, mirrored through the walls: its gradient vanishes there.
fn ph(col: u32, j: i32) -> vec2f { return phi[col + PLANE * rc(j)]; }

@compute @workgroup_size(${cfg.columnWorkgroup})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let m = gid.x;
  let n = gid.y;
  if (m >= KXN || n >= NZC) { return; }
  let col = m + KXN * n;
  let kx = KX0 * f32(m);
  let kz = waveZ(n);

  // Forward substitution, keeping the last four results at hand.
  var g = array<vec2f, ${BAND}>();
  for (var r = 0u; r < NY; r++) {
    let s = col + PLANE * r;
    let j = i32(r);
    var d = ${divergenceOf('star')};
    // The mean mode's first equation is replaced by phi = 0 on the first row.
    if (m == 0u && n == 0u && r == 0u) { d = vec2f(0.0); }
    for (var b = 0u; b < ${BAND}u; b++) { d -= lu[${L}u * s + b] * g[b]; }
    for (var b = ${BAND - 1}u; b > 0u; b--) { g[b] = g[b - 1u]; }
    g[0] = d;
    phi[s] = d;
  }
  // Back substitution.
  var f = array<vec2f, ${BAND}>();
  for (var r = NY; r > 0u; ) {
    r--;
    let s = col + PLANE * r;
    var x = phi[s];
    for (var b = 0u; b < ${BAND}u; b++) { x -= lu[${L}u * s + ${BAND + 1}u + b] * f[b]; }
    x *= lu[${L}u * s + ${BAND}u];
    for (var b = ${BAND - 1}u; b > 0u; b--) { f[b] = f[b - 1u]; }
    f[0] = x;
    phi[s] = x;
  }
  // Subtract the gradient.
  for (var r = 0u; r < NY; r++) {
    let s = col + PLANE * r;
    let j = i32(r);
    let p = phi[s];
    spec[4u * s] = star[4u * s] - mulI(kx, p);
    spec[4u * s + 2u] = star[4u * s + 2u] - mulI(kz, p);
    // phi is the whole pressure when every term is explicit, and the
    // change in it when the pressure is carried from stage to stage.
    spec[4u * s + 3u] = params.carry * spec[4u * s + 3u] + p * params.invAlphaDt;
    var v = vec2f(0.0);
    if (r > 0u) {
      v = star[4u * s + 1u]
        - iJf(j) * ${D('ph(col, j)', 'ph(col, j - 1)', 'ph(col, j + 1)', 'ph(col, j - 2)')};
    }
    spec[4u * s + 1u] = v;
  }
}
`;
}

function divergenceShader(cfg, header) {
  const ghosts = wallRules(cfg);
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> spec: array<vec2f>;
${metricWGSL(1, ghosts)}
@group(0) @binding(2) var<storage, read_write> result: array<f32>;
${faceAccessor('vface', 'col: u32, ', 'vec2f', 'vec2f(0.0)', (r) => `spec[4u * (col + PLANE * (${r})) + 1u]`)}

@compute @workgroup_size(1)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NY) { return; }
  let j = i32(gid.x);
  var total = 0.0;
  for (var n = 0u; n < NZC; n++) {
    let kz = waveZ(n);
    for (var m = 0u; m < KXN; m++) {
      let col = m + KXN * n;
      let s = col + PLANE * gid.x;
      let kx = KX0 * f32(m);
      let d = ${divergenceOf('spec')};
      total += select(2.0, 1.0, m == 0u) * dot(d, d);
    }
  }
  result[gid.x] = sqrt(total) / ${(cfg.Nx * cfg.Nz).toFixed(1)};
}
`;
}

/**
 * Everything the Fourier solver needs to use fourth-order differences
 * across the channel.
 *
 * @param {Object} cfg - the solver's grid configuration
 * @param {{ y: (xi: number) => number, dy: (xi: number) => number }} mapping
 * @param {(m: number) => number} waveX, @param {(n: number) => number} waveZ
 */
export function fourthOrderWallNormal(cfg, mapping, waveX, waveZ) {
  const { Ny, Nz, Mx, keptX, keptZ } = cfg;
  const ghosts = wallRules(cfg);
  if (Ny < 8) throw new Error('Fourth-order wall-normal differences need at least 8 rows');
  const dxi = 1 / Ny;
  const yFaces = Float64Array.from({ length: Ny + 1 }, (_, j) => mapping.y(j * dxi));
  const yCenters = Float64Array.from({ length: Ny }, (_, j) => mapping.y((j + 0.5) * dxi));
  // The Jacobian at the centre and at the lower face of any row, including
  // rows beyond the walls, where the mapping is continued smoothly.
  const jacC = (j) => mapping.dy((j + 0.5) * dxi);
  const jacF = (j) => mapping.dy(j * dxi);
  const Jf = Float64Array.from({ length: Ny + 1 }, (_, j) => jacF(j));
  // The lengths that weight each row in sums over the channel.
  const heights = Float64Array.from({ length: Ny }, (_, j) => jacC(j) * dxi);
  const faceSpacings = Jf.map((J) => J * dxi);

  const metric = new Float32Array(4 * (Ny + 2 * METRIC_GHOSTS + 1));
  for (let j = -METRIC_GHOSTS; j <= Ny + METRIC_GHOSTS; j++) {
    const o = 4 * (j + METRIC_GHOSTS);
    metric[o] = 1 / (jacC(j) * dxi);
    metric[o + 1] = 1 / (jacF(j) * dxi);
    metric[o + 2] = jacC(j);
    metric[o + 3] = jacF(j);
  }

  // The ghost rules, as in the shaders.
  const rc = (j) => (j < 0 ? -1 - j : j >= Ny ? 2 * Ny - 1 - j : j);
  const iJc = (j) => 1 / (jacC(j) * dxi);
  const iJf = (j) => 1 / (jacF(j) * dxi);
  const faceGhost = (get) => (j) => {
    if (j === 0 || j === Ny) return 0;
    if (j > 0 && j < Ny) return get(j);
    if (j < 0) return ghosts.lo.face[-1 - j].reduce((s, w, k) => s + w * get(k + 1), 0);
    return ghosts.hi.face[j - Ny - 1].reduce((s, w, k) => s + w * get(Ny - 1 - k), 0);
  };
  const d4 = (hi, lo, far, near) => 1.125 * (hi - lo) - (far - near) / 24;

  // The wall-normal part of the pressure operator, row by row, found by
  // applying divergence-of-gradient to unit vectors.
  const width = 2 * BAND + 1;
  const base = new Float64Array(Ny * width);
  for (let k = 0; k < Ny; k++) {
    const e = (j) => (rc(j) === k ? 1 : 0); // mirrored through the walls
    const grad = faceGhost((f) => iJf(f) * d4(e(f), e(f - 1), e(f + 1), e(f - 2)));
    for (let c = Math.max(0, k - BAND - 2); c <= Math.min(Ny - 1, k + BAND + 2); c++) {
      const value = iJc(c) * d4(grad(c + 1), grad(c), grad(c + 2), grad(c - 1));
      if (value === 0) continue;
      if (Math.abs(k - c) > BAND) throw new Error('Pressure operator is wider than its band');
      base[c * width + (k - c + BAND)] = value;
    }
  }

  // Banded LU without pivoting for every retained wavenumber pair.
  // Stored for the retained wavenumbers only, packed as the solver packs
  // its spectra: kz indices 0 .. keptZ, then -keptZ .. -1.
  const NzC = 2 * keptZ + 1;
  const plane = keptX * NzC;
  const lu = new Float32Array(plane * Ny * LU_FLOATS);
  const a = new Float64Array(Ny * width);
  let worstPivot = Infinity;
  for (let packed = 0; packed < NzC; packed++) {
    const n = packed <= keptZ ? packed : packed + Nz - NzC;
    for (let m = 0; m < keptX; m++) {
      const k2 = waveX(m) ** 2 + waveZ(n) ** 2;
      a.set(base);
      for (let c = 0; c < Ny; c++) a[c * width + BAND] -= k2;
      if (m === 0 && n === 0) {
        // Pressure is defined up to a constant; fix it on the first row.
        for (let b = 0; b < width; b++) a[b] = b === BAND ? 1 : 0;
      }
      let scale = 0;
      for (let c = 0; c < Ny; c++) scale = Math.max(scale, Math.abs(a[c * width + BAND]));
      for (let c = 0; c < Ny; c++) {
        const pivot = a[c * width + BAND];
        worstPivot = Math.min(worstPivot, Math.abs(pivot) / scale);
        for (let r = c + 1; r <= Math.min(Ny - 1, c + BAND); r++) {
          const f = a[r * width + (c - r + BAND)] / pivot;
          if (f === 0) continue;
          a[r * width + (c - r + BAND)] = f;
          for (let q = c + 1; q <= Math.min(Ny - 1, c + BAND); q++) {
            a[r * width + (q - r + BAND)] -= f * a[c * width + (q - c + BAND)];
          }
        }
      }
      const col = m + keptX * packed;
      for (let c = 0; c < Ny; c++) {
        const o = LU_FLOATS * (col + plane * c);
        // Multipliers for rows c-1 .. c-4, reciprocal pivot, entries c+1 .. c+4.
        for (let b = 0; b < BAND; b++) lu[o + b] = c - 1 - b >= 0 ? a[c * width + (BAND - 1 - b)] : 0;
        lu[o + BAND] = 1 / a[c * width + BAND];
        for (let b = 0; b < BAND; b++) lu[o + BAND + 1 + b] = c + 1 + b < Ny ? a[c * width + (BAND + 1 + b)] : 0;
      }
    }
  }
  if (!(worstPivot > 1e-10)) throw new Error('Pressure factorisation met a vanishing pivot');

  // The wall-normal part of the viscous operator as banded rows, for the
  // implicit solve: found, like the pressure operator, by applying the
  // shader's own stencils and ghost rules to unit vectors. Row j holds the
  // entries for columns j - 3 .. j + 3 of the operator on a centre field,
  // then those of the operator on v. On the wall itself v is zero and its
  // row is empty.
  const VISCOUS_BAND = 3;
  const bands = new Float32Array(14 * Ny);
  const centreGhost = (get) => (j) => {
    if (j >= 0 && j < Ny) return get(j);
    if (j < 0) return ghosts.lo.centre[-1 - j].reduce((s, w, k) => s + w * get(k), 0);
    return ghosts.hi.centre[j - Ny].reduce((s, w, k) => s + w * get(Ny - 1 - k), 0);
  };
  const store = (offset, row, column, value) => {
    if (value === 0) return;
    if (Math.abs(column - row) > VISCOUS_BAND) throw new Error('Viscous operator is wider than its band');
    bands[14 * row + offset + (column - row + VISCOUS_BAND)] = value;
  };
  for (let k = 0; k < Ny; k++) {
    const lo = Math.max(0, k - 2 * VISCOUS_BAND), hi = Math.min(Ny - 1, k + 2 * VISCOUS_BAND);
    const e = centreGhost((j) => (j === k ? 1 : 0));
    const slope = (f) => iJf(f) * d4(e(f), e(f - 1), e(f + 1), e(f - 2));
    for (let c = lo; c <= hi; c++) store(0, c, k, iJc(c) * d4(slope(c + 1), slope(c), slope(c + 2), slope(c - 1)));
    if (k === 0) continue;
    const g = faceGhost((j) => (j === k ? 1 : 0));
    const slopeV = (c) => iJc(c) * d4(g(c + 1), g(c), g(c + 2), g(c - 1));
    for (let f = Math.max(1, lo); f <= hi; f++) store(7, f, k, iJf(f) * d4(slopeV(f), slopeV(f - 1), slopeV(f + 1), slopeV(f - 2)));
  }

  // Row data in the layout the statistics and Q-criterion shaders expect.
  const statsMesh = new Float32Array(4 * Ny);
  for (let j = 0; j < Ny; j++) {
    statsMesh[4 * j] = 1 / heights[j];
    statsMesh[4 * j + 1] = 1 / faceSpacings[j];
    statsMesh[4 * j + 2] = 1 / faceSpacings[j + 1];
    statsMesh[4 * j + 3] = 0.5;
  }

  // du/dy on each wall from a mean profile, with the scheme's own stencil.
  const wallSlopes = (u) => {
    const slope = (get, rules) => {
      const g1 = rules.centre[0].reduce((s, w, k) => s + w * get(k), 0);
      const g2 = rules.centre[1].reduce((s, w, k) => s + w * get(k), 0);
      return d4(get(0), g1, get(1), g2) / (Jf[0] * dxi);
    };
    return [slope((k) => u[k], ghosts.lo), slope((k) => u[Ny - 1 - k], ghosts.hi) * (Jf[0] / Jf[Ny])];
  };

  const productWGSL = products();
  return {
    order: 4,
    rows: Ny,
    productFields: FOURTH_ORDER_PRODUCTS,
    productSample: (binding) => metricWGSL(binding, wallRules(cfg, true)) + productWGSL,
    predictorShader,
    predictorByColumn: true,
    projectionShader,
    divergenceShader,
    yFaces, yCenters, heights, faceSpacings,
    tables: { metric, lu, statsMesh, bands },
    wallSlopes,
    // The widest effective wavenumbers of the differences, relative to the
    // second-order ones, for the time-step limits.
    cflY: 1.25,
    viscousY: 5.5,
  };
}

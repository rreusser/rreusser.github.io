/**
 * Incompressible Navier-Stokes in a plane channel: Fourier in the two
 * periodic directions, staggered finite differences across the channel.
 *
 * Derivatives in x and z are exact for every wave the grid holds, so the
 * streamwise and spanwise truncation error of a finite-difference scheme is
 * gone. The wall-normal direction keeps the second-order staggered
 * arrangement of `createChannelFlow`: v on cell faces, u, w and p at cell
 * centres, arbitrary cell heights.
 *
 * The unknowns are the Fourier coefficients of the velocity in x and z, one
 * set per row. Products are formed in physical space on the grid and
 * transformed (the pseudo-spectral method). A product of two fields holds
 * wavenumbers up to twice those of its factors, and on a grid the excess
 * folds back onto resolved waves. To keep that aliasing out, only the lowest
 * two thirds of the wavenumbers in each direction are kept, which leaves the
 * retained part of every quadratic product exact.
 *
 * The convective term is in divergence form with the same face averages
 * across the channel as the finite-difference solver. With the exact
 * products this conserves kinetic energy in the absence of viscosity.
 *
 * Time stepping and projection are as in `createChannelFlow`: Wray's
 * three-stage Runge-Kutta with everything explicit and an exact projection
 * after each stage. In Fourier space the projection is one tridiagonal
 * solve in y per wavenumber pair, with the exact k^2 in place of the
 * modified eigenvalues of a difference scheme.
 *
 * One stage:
 *
 *   forward transform   of every product at once, formed from the physical
 *                       velocity as it is loaded
 *   1 pass              right-hand side and provisional velocity
 *   1 pass              projection, one thread per wavenumber pair
 *   inverse transform   of the three velocity components at once
 *
 * A pass costs about what it takes to sweep the buffers it touches once,
 * and far less for its arithmetic, so fields that share a buffer are
 * always transformed together: the physical state is read once per stage
 * and written once.
 *
 * The spectral buffers hold the retained wavenumbers only, which is four
 * ninths of the half spectrum a real transform produces. Between their x
 * and z transforms the fields pass through a scratch buffer, where they
 * have the retained kx but still every z, and are packed in z by the second
 * transform. The inverse unpacks in the same two steps. Both go through the
 * scratch buffer a few rows at a time, so it stays small.
 *
 * The flow may be solved in a frame of reference that moves along x at a
 * speed c, set in `sim.frameSpeed`. The velocities stay those seen from the
 * walls, which stay at rest; only the grid moves, so the one change to the
 * equations is that d/dt gains c d/dx, a multiplication by i kx c, and the
 * discretisation in space is otherwise untouched. The time step is then
 * limited by the speed of the fluid relative to the grid, which with c
 * midway between the fastest and slowest fluid is half what it is past a
 * grid at rest. `sim.frameOffset` is how far the grid has travelled.
 *
 * The physical velocity is therefore always current, and is what `state`
 * exposes: vec4f(u, v, w, p) per grid point at index i + Nx * (k + Nz * j),
 * with u, w and p at the cell centre in y and v on the face below. Unlike
 * the finite-difference solver, all components share the same x and z.
 */

import {
  generateBatchedR2C,
  generateBatchedC2R,
  generateBatchedC2C,
  makeTwiddles,
  batchedStorageBytes,
} from '../webgpu-poisson/line-fft.js';
import { buildPivots, wallNormalCoefficients } from '../webgpu-poisson/channel-poisson.js';
import { gridHeaderWGSL } from './wgsl-common.js';
import { createFlowStatistics } from './flow-statistics.js';
import { rk3TimeStep } from './channel-flow.js';
import { fourthOrderWallNormal } from './wall-normal-fourth.js';

const GAMMA = [8 / 15, 5 / 12, 3 / 4];
const ZETA = [0, -17 / 60, -5 / 12];
const PARAM_FLOATS = 8;

// Fields per site in the interleaved spectral buffers.
const STATE_FIELDS = 4; // u, v, w, p

/**
 * The eight products the convective term needs, as functions of the
 * physical velocity P(i, k, j) = (u, v, w, p). Centre products live on row
 * j; face products on the face below row j, where v lives.
 *
 *   0 u u      1 u w      2 w w      3 v v, with v averaged to the centre
 *   4 v ubar   5 v wbar   with u, w the plain mean of the rows either side
 *   6 v utilde 7 v wtilde with u, w the height-weighted mean
 *
 * The two kinds of mean are what make the scheme conserve energy on a
 * stretched grid: the plain mean is the value carried through a face of a
 * u or w control volume, and the weighted mean is the flux that carries v.
 * On a uniform grid they coincide.
 *
 * `sample` returns all eight at one point, from one reading of the rows
 * they need.
 */
const PRODUCT_SAMPLE = /* wgsl */ `
fn sample(i: u32, k: u32, row: u32) -> array<f32, 8> {
  let j = row;
  let q = P(i, k, j);
  var out = array<f32, 8>();
  out[0] = q.x * q.x;
  out[1] = q.x * q.z;
  out[2] = q.z * q.z;
  var above = 0.0;
  if (j + 1u < NY) { above = P(i, k, j + 1u).y; }
  let vc = 0.5 * (q.y + above);
  out[3] = vc * vc;
  if (j > 0u) {
    let d = P(i, k, j - 1u);
    let m = ymesh[j].w;
    out[4] = q.y * 0.5 * (d.x + q.x);
    out[5] = q.y * 0.5 * (d.z + q.z);
    out[6] = q.y * (m * d.x + (1.0 - m) * q.x);
    out[7] = q.y * (m * d.z + (1.0 - m) * q.z);
  }
  return out;
}
`;

/**
 * Input of a forward transform: WGSL declaring `sample(i, k, row)`, which
 * returns every field to be transformed at point i of line (k, row) as an
 * array of floats. The declarations may read the physical velocity through
 * P(i, k, j) = (u, v, w, p), and mesh data on binding 3.
 */
function physicalSource(cfg, declarations) {
  return {
    declarations: /* wgsl */ `
const NX = ${cfg.Nx}u;
const NY = ${cfg.Ny}u;
const NZ = ${cfg.Nz}u;
@group(0) @binding(0) var<storage, read> phys: array<vec4f>;
fn P(i: u32, k: u32, j: u32) -> vec4f { return phys[i + NX * (k + NZ * j)]; }
${declarations}`,
    sample: (i) => `sample(${i}, a, b)`,
  };
}

function spectralHeader(cfg) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
// Only the retained wavenumbers are stored. Site m + KXN * (n + NZC * j)
// holds kx index m and, in n, the kz indices 0 .. KZN followed by
// -KZN .. -1.
const KXN = ${cfg.keptX}u;   // kx indices 0 .. KXN - 1 are kept
const KZN = ${cfg.keptZ}u;   // kz indices with |n| <= KZN are kept
const NZC = ${2 * cfg.keptZ + 1}u;
const PLANE = ${cfg.keptX * (2 * cfg.keptZ + 1)}u;
const KX0 = ${((2 * Math.PI) / cfg.Lx).toExponential(9)};
const KZ0 = ${((2 * Math.PI) / cfg.Lz).toExponential(9)};

fn mulI(k: f32, q: vec2f) -> vec2f { return vec2f(-k * q.y, k * q.x); }
fn waveZ(n: u32) -> f32 { return KZ0 * select(f32(n) - f32(NZC), f32(n), n <= KZN); }
`;
}

function predictorShader(cfg, header) {
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> spec: array<vec2f>;        // 4 fields: u, v, w, p
@group(0) @binding(1) var<storage, read_write> rprev: array<vec2f>; // 4 fields
@group(0) @binding(2) var<storage, read> prod: array<vec2f>;        // 8 fields
@group(0) @binding(3) var<storage, read_write> star: array<vec2f>;  // 4 fields
@group(0) @binding(4) var<storage, read> ymesh: array<vec4f>;
@group(0) @binding(5) var<uniform> params: Params;

@compute @workgroup_size(${cfg.wg.join(', ')})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let m = gid.x;
  let n = gid.y;
  let j = gid.z;
  if (m >= KXN || n >= NZC || j >= NY) { return; }
  let s = m + KXN * (n + NZC * j);
  let kx = KX0 * f32(m);
  let kz = waveZ(n);
  let k2 = kx * kx + kz * kz;
  let up = j + 1u < NY;
  let dn = j > 0u;
  let sp = s + PLANE;
  let sm = s - PLANE;
  let mesh = ymesh[j];
  let ih = mesh.x;
  let ihm = mesh.y;
  let ihp = mesh.z;

  // Tangential components at cell centres. Beyond a wall the ghost value is
  // WALL (below) or WALL_TOP (above) times the interior one.
  let u = spec[4u * s];
  let w = spec[4u * s + 2u];
  var uP = WALL_TOP * u; var uM = WALL * u;
  var wP = WALL_TOP * w; var wM = WALL * w;
  var fluxUP = vec2f(0.0); var fluxWP = vec2f(0.0);
  if (up) {
    uP = spec[4u * sp]; wP = spec[4u * sp + 2u];
    fluxUP = prod[8u * sp + 4u]; fluxWP = prod[8u * sp + 5u];
  }
  if (dn) { uM = spec[4u * sm]; wM = spec[4u * sm + 2u]; }

  let uu = prod[8u * s];
  let uw = prod[8u * s + 1u];
  let ww = prod[8u * s + 2u];
  let vv = prod[8u * s + 3u];

  var ru = -(mulI(kx, uu) + mulI(kz, uw) + (fluxUP - prod[8u * s + 4u]) * ih)
         + params.nu * (-k2 * u + ih * ((uP - u) * ihp - (u - uM) * ihm));
  var rw = -(mulI(kx, uw) + mulI(kz, ww) + (fluxWP - prod[8u * s + 5u]) * ih)
         + params.nu * (-k2 * w + ih * ((wP - w) * ihp - (w - wM) * ihm));
  // In a frame moving along x at speed c, d/dt gains c d/dx.
  ru += mulI(kx * params.frame, u);
  rw += mulI(kx * params.frame, w);
  // The uniform body force acts on the mean mode, whose coefficient is the
  // sum over the plane.
  if (m == 0u && n == 0u) { ru.x += params.fx * ${(cfg.Nx * cfg.Nz).toFixed(1)}; }

  // Wall-normal component on the face below row j; zero on the wall itself.
  var rv = vec2f(0.0);
  let v = spec[4u * s + 1u];
  if (dn) {
    var vP = vec2f(0.0);
    if (up) { vP = spec[4u * sp + 1u]; }
    let vM = spec[4u * sm + 1u];
    rv = -(mulI(kx, prod[8u * s + 6u]) + mulI(kz, prod[8u * s + 7u]) + (vv - prod[8u * sm + 3u]) * ihm)
       + params.nu * (-k2 * v + ihm * ((vP - v) * ih - (v - vM) * ymesh[j - 1u].x))
       + mulI(kx * params.frame, v);
  }

  star[4u * s] = u + params.a * ru + params.b * rprev[4u * s];
  star[4u * s + 1u] = v + params.a * rv + params.b * rprev[4u * s + 1u];
  star[4u * s + 2u] = w + params.a * rw + params.b * rprev[4u * s + 2u];
  rprev[4u * s] = ru;
  rprev[4u * s + 1u] = rv;
  rprev[4u * s + 2u] = rw;
}
`;
}

/**
 * One thread per wavenumber pair: form the divergence of the provisional
 * velocity and eliminate down the column, then substitute back up it,
 * subtracting the pressure gradient on the way.
 */
function projectionShader(cfg, header) {
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> star: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> spec: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> phi: array<vec2f>;
@group(0) @binding(3) var<storage, read> piv: array<f32>;
@group(0) @binding(4) var<storage, read> coef: array<vec2f>;   // (lower_j, upper_j)
@group(0) @binding(5) var<storage, read> ymesh: array<vec4f>;
@group(0) @binding(6) var<uniform> params: Params;

@compute @workgroup_size(${cfg.columnWorkgroup})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let m = gid.x;
  let n = gid.y;
  if (m >= KXN || n >= NZC) { return; }
  let col = m + KXN * n;
  let kx = KX0 * f32(m);
  let kz = waveZ(n);

  var g = vec2f(0.0);
  for (var j = 0u; j < NY; j++) {
    let s = col + PLANE * j;
    var vAbove = vec2f(0.0);
    if (j + 1u < NY) { vAbove = star[4u * (s + PLANE) + 1u]; }
    var vHere = vec2f(0.0);
    if (j > 0u) { vHere = star[4u * s + 1u]; }
    let d = mulI(kx, star[4u * s]) + mulI(kz, star[4u * s + 2u]) + (vAbove - vHere) * ymesh[j].x;
    g = (d - coef[j].x * g) * piv[s];
    phi[s] = g;
  }

  var f = g;        // phi on row j
  var fAbove = g;   // phi on row j + 1
  for (var j = NY; j > 0u; ) {
    j--;
    let s = col + PLANE * j;
    if (j + 1u < NY) {
      f = phi[s] - coef[j].y * piv[s] * fAbove;
      // The face between rows j and j + 1.
      spec[4u * (s + PLANE) + 1u] = star[4u * (s + PLANE) + 1u] - (fAbove - f) * ymesh[j + 1u].y;
    }
    spec[4u * s] = star[4u * s] - mulI(kx, f);
    spec[4u * s + 2u] = star[4u * s + 2u] - mulI(kz, f);
    spec[4u * s + 3u] = f * params.invAlphaDt;
    fAbove = f;
  }
  spec[4u * col + 1u] = vec2f(0.0);
}
`;
}

/** Root-mean-square divergence on each plane, by Parseval's theorem. */
function divergenceShader(cfg, header) {
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> spec: array<vec2f>;
@group(0) @binding(1) var<storage, read> ymesh: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

@compute @workgroup_size(1)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let j = gid.x;
  if (j >= NY) { return; }
  var total = 0.0;
  for (var n = 0u; n < NZC; n++) {
    let kz = waveZ(n);
    for (var m = 0u; m < KXN; m++) {
      let s = m + KXN * (n + NZC * j);
      var vAbove = vec2f(0.0);
      if (j + 1u < NY) { vAbove = spec[4u * (s + PLANE) + 1u]; }
      let d = mulI(KX0 * f32(m), spec[4u * s]) + mulI(kz, spec[4u * s + 2u])
            + (vAbove - spec[4u * s + 1u]) * ymesh[j].x;
      // Only kx >= 0 is stored; the other half is its mirror image.
      total += select(2.0, 1.0, m == 0u) * dot(d, d);
    }
  }
  result[j] = sqrt(total) / ${(cfg.Nx * cfg.Nz).toFixed(1)};
}
`;
}

/**
 * Energy spectra of the fluctuations on each plane, straight from the
 * Fourier coefficients. Per row, KXN + KZN + 1 floats: the kinetic energy
 * at each streamwise wavenumber index 0 .. KXN - 1, summed over the
 * spanwise ones, then at each spanwise index 0 .. KZN, summed over the
 * streamwise ones and over both signs. The mean flow, kx = kz = 0, is left
 * out. By Parseval's theorem either set sums to the mean over the plane of
 * (u'^2 + v^2 + w'^2) / 2.
 */
function spectraShader(cfg, header) {
  return /* wgsl */ `
${header}
@group(0) @binding(0) var<storage, read> spec: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> result: array<f32>;
const WIDTH = KXN + KZN + 1u;

fn energy(m: u32, n: u32, j: u32) -> f32 {
  if (m == 0u && n == 0u) { return 0.0; }
  let s = 4u * (m + KXN * (n + NZC * j));
  let u = spec[s];
  let v = spec[s + 1u];
  let w = spec[s + 2u];
  // Only kx >= 0 is stored; the other half is its mirror image.
  return select(2.0, 1.0, m == 0u) * (dot(u, u) + dot(v, v) + dot(w, w));
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let index = gid.x;
  let j = gid.y;
  if (index >= WIDTH || j >= NY) { return; }
  var total = 0.0;
  if (index < KXN) {
    for (var n = 0u; n < NZC; n++) { total += energy(index, n, j); }
  } else {
    let q = index - KXN;
    for (var m = 0u; m < KXN; m++) {
      total += energy(m, q, j);
      if (q > 0u) { total += energy(m, NZC - q, j); }
    }
  }
  result[index + WIDTH * j] = 0.5 * total / ${((cfg.Nx * cfg.Nz) ** 2).toExponential(9)};
}
`;
}

/** The second-order staggered differences across the channel. */
function secondOrderWallNormal(cfg, yFacesIn, waveX, waveZ) {
  const { Nx, Ny, Nz, Mx } = cfg;
  const yFaces = Float64Array.from(yFacesIn);
  const h = Float64Array.from({ length: Ny }, (_, j) => yFaces[j + 1] - yFaces[j]);
  const yc = Float64Array.from({ length: Ny }, (_, j) => 0.5 * (yFaces[j] + yFaces[j + 1]));
  const hf = Float64Array.from({ length: Ny + 1 }, (_, j) =>
    j === 0 ? h[0] : j === Ny ? h[Ny - 1] : yc[j] - yc[j - 1]
  );
  const mesh = new Float32Array(4 * Ny);
  for (let j = 0; j < Ny; j++) {
    mesh[4 * j] = 1 / h[j];
    mesh[4 * j + 1] = 1 / hf[j];
    mesh[4 * j + 2] = 1 / hf[j + 1];
    mesh[4 * j + 3] = j === 0 ? 0.5 : h[j - 1] / (h[j - 1] + h[j]);
  }
  const { lower, upper } = wallNormalCoefficients(yFaces);
  const coef = new Float32Array(2 * Ny);
  for (let j = 0; j < Ny; j++) {
    coef[2 * j] = lower[j];
    coef[2 * j + 1] = upper[j];
  }
  const full = buildPivots({
    Nx, Ny, Nz, lower, upper,
    lamX: Float64Array.from({ length: Mx }, (_, m) => waveX(m) ** 2),
    lamZ: Float64Array.from({ length: Nz }, (_, n) => waveZ(n) ** 2),
  });
  // Keep the pivots of the retained wavenumbers only, in the packed layout.
  const { keptX, keptZ } = cfg;
  const NzC = 2 * keptZ + 1;
  const piv = new Float32Array(keptX * NzC * Ny);
  for (let j = 0; j < Ny; j++)
    for (let c = 0; c < NzC; c++) {
      const n = c <= keptZ ? c : c + Nz - NzC;
      for (let m = 0; m < keptX; m++) piv[m + keptX * (c + NzC * j)] = full[m + Mx * (n + Nz * j)];
    }
  return {
    order: 2,
    rows: Ny,
    productFields: 8,
    productSample: (binding) => `@group(0) @binding(${binding}) var<storage, read> ymesh: array<vec4f>;\n${PRODUCT_SAMPLE}`,
    predictorShader,
    projectionShader,
    divergenceShader,
    yFaces, yCenters: yc, heights: h, faceSpacings: hf,
    tables: { mesh, piv, coef, statsMesh: mesh },
    wallSlopes: null,
    cflY: 1,
    viscousY: 4,
  };
}

/**
 * @param {GPUDevice} device
 * @param {Object} opts - as for `createChannelFlow`: Nx, Ny, Nz, Lx, Lz,
 *   yFaces, nu, forcing, wall, workgroup, maxInvocations, and
 * @param {2|4} [opts.wallNormalOrder] - order of the differences across the
 *   channel. Fourth order (the default when a mapping is given) needs
 * @param {{ y, dy }} [opts.mapping] - the wall-normal coordinate as a
 *   function of xi in [0, 1], and its derivative. With fourth order the
 *   rows are placed by the mapping and `yFaces` is ignored.
 */
export function createSpectralChannelFlow(device, opts) {
  const { Nx, Ny, Nz, Lx, Lz } = opts;
  const dx = Lx / Nx;
  const dz = Lz / Nz;
  const cells = Nx * Ny * Nz;
  const Mx = Nx / 2 + 1;
  // Two-thirds rule: keep wavenumber indices strictly below N / 3.
  const keptX = Math.floor((Nx - 1) / 3) + 1;
  const keptZ = Math.floor((Nz - 1) / 3);
  // The spectral buffers hold the retained wavenumbers only: keptX in x and
  // NzC in z, which is four ninths of the full half spectrum.
  const NzC = 2 * keptZ + 1;
  const plane = keptX * NzC;
  const sites = plane * Ny;
  const limits = device.limits;
  const maxInvocations = Math.min(
    opts.maxInvocations ?? 256,
    limits.maxComputeInvocationsPerWorkgroup,
    limits.maxComputeWorkgroupSizeX
  );
  // How many fields one transform pass can hold in workgroup memory.
  const maxFields = Math.floor(
    Math.min(opts.maxWorkgroupStorage ?? Infinity, limits.maxComputeWorkgroupStorageSize) /
      batchedStorageBytes(Math.max(Nx / 2, Nz), 1)
  );
  if (maxFields < 1) {
    throw new Error(`Nx = ${Nx}, Nz = ${Nz} exceeds the device's workgroup storage`);
  }
  const largest = Math.max(cells * 16, plane * Ny * 8 * 8);
  if (largest > limits.maxStorageBufferBindingSize) {
    throw new Error(
      `Grid needs a ${largest} byte storage binding; the device allows ` +
        `${limits.maxStorageBufferBindingSize}. Request a larger ` +
        `maxStorageBufferBindingSize when creating the device.`
    );
  }

  // The largest wavenumber kept, relative to 1 / h, sets the convective and
  // viscous limits in the periodic directions.
  const kxMax = ((2 * Math.PI) / Lx) * (keptX - 1);
  const kzMax = ((2 * Math.PI) / Lz) * keptZ;
  const cfg = {
    Nx, Ny, Nz, Lx, Lz, dx, dz, Mx, keptX, keptZ,
    wg: opts.workgroup ?? [16, 4, 4],
    columnWorkgroup: Math.min(64, maxInvocations),
    wallSign: opts.wall === 'free-slip' ? 1 : -1,
    wallSignTop: (opts.upperWall ?? opts.wall) === 'free-slip' ? 1 : -1,
    collocated: true,
    implicitViscosity: !!opts.implicitViscosity,
    cflX: kxMax * dx,
    cflZ: kzMax * dz,
  };

  const waveX = (m) => ((2 * Math.PI) / Lx) * m;
  const waveZ = (n) => ((2 * Math.PI) / Lz) * (n <= Nz / 2 ? n : n - Nz);
  const order = opts.wallNormalOrder ?? (opts.mapping ? 4 : 2);
  if (order === 4 && !opts.mapping) throw new Error('Fourth-order wall-normal differences need opts.mapping');
  if (cfg.implicitViscosity && order !== 4) throw new Error('Implicit viscosity needs fourth-order wall-normal differences');
  const scheme = order === 4
    ? fourthOrderWallNormal(cfg, opts.mapping, waveX, waveZ)
    : secondOrderWallNormal(cfg, opts.yFaces, waveX, waveZ);
  const { yFaces, yCenters: yc, heights: h, faceSpacings: hf } = scheme;
  cfg.cflY = scheme.cflY;
  const productRows = scheme.rows;
  const PRODUCT_FIELDS = scheme.productFields;
  const header = spectralHeader(cfg);

  const owned = [];
  const makeBuffer = (label, size, usage, data) => {
    const buffer = device.createBuffer({ label, size, usage });
    if (data) device.queue.writeBuffer(buffer, 0, data);
    owned.push(buffer);
    return buffer;
  };
  const S = GPUBufferUsage.STORAGE;
  const TABLE = S | GPUBufferUsage.COPY_DST;
  const state = makeBuffer('flow physical state', cells * 16, S | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST);
  const spec = makeBuffer('flow spectral state', sites * 8 * STATE_FIELDS, S);
  const star = makeBuffer('flow spectral predictor', sites * 8 * STATE_FIELDS, S);
  const rprev = makeBuffer('flow previous rhs', sites * 8 * STATE_FIELDS, S);
  const prod = makeBuffer('flow products', plane * productRows * 8 * PRODUCT_FIELDS, S);
  // Fields between their two transforms, with the retained kx and every z.
  // Only a few rows are there at a time: both transforms of those rows run
  // before the next rows are started, which keeps this buffer small however
  // many fields are transformed together.
  const scratchBudget = opts.scratchBytes ?? 16 * 2 ** 20;
  const rowBytes = (fields) => keptX * Nz * fields * 8;
  const rowsAtOnce = (fields, rows) => Math.max(1, Math.min(rows, Math.floor(scratchBudget / rowBytes(fields))));
  // Room for the budget, or for one row of the most fields if that is more.
  const work = makeBuffer('flow transform scratch',
    Math.max(scratchBudget, rowBytes(Math.min(maxFields, Math.max(PRODUCT_FIELDS, STATE_FIELDS)))), S);
  const phi = makeBuffer('flow phi', sites * 8, S);
  const table = (label, data) => makeBuffer(label, data.byteLength, TABLE, data);
  // Mesh data in the layout the scheme's own shaders read, and in the one
  // the statistics shader reads; for second order they are the same.
  const mesh = table('flow y mesh', order === 4 ? scheme.tables.metric : scheme.tables.mesh);
  const statsMesh = order === 4 ? table('flow y mesh for statistics', scheme.tables.statsMesh) : mesh;
  const solveTables = order === 4
    ? [[3, table('flow pressure factors', scheme.tables.lu)]]
    : [[3, table('flow pivots', scheme.tables.piv)], [4, table('flow y coefficients', scheme.tables.coef)]];
  const twX = makeBuffer('flow twiddles x', (Nx / 2 + 1) * 8, TABLE, makeTwiddles(Nx, Nx / 2 + 1));
  const twZ = makeBuffer('flow twiddles z', Math.max(Nz / 2, 1) * 8, TABLE, makeTwiddles(Nz, Math.max(Nz / 2, 1)));
  const divergence = makeBuffer('flow divergence', Ny * 4, S | GPUBufferUsage.COPY_SRC);
  const params = [0, 1, 2].map((s) =>
    makeBuffer(`flow params ${s}`, PARAM_FLOATS * 4, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST)
  );

  const pipelineFor = (label, code) => device.createComputePipeline({
    label,
    layout: 'auto',
    compute: { module: device.createShaderModule({ label, code }), entryPoint: 'main' },
  });
  const bind = (pipeline, buffers) => device.createBindGroup({
    label: pipeline.label,
    layout: pipeline.getBindGroupLayout(0),
    entries: buffers.map(([binding, buffer]) => ({ binding, resource: { buffer } })),
  });
  // `kind` names the sort of pass, for the profile.
  const step = (kind, code, buffers, dispatch) => {
    const pipeline = pipelineFor(`flow: ${kind}`, code);
    return { pipeline, bindGroup: bind(pipeline, buffers), dispatch, kind };
  };
  const run = (pass, s) => {
    pass.setPipeline(s.pipeline);
    pass.setBindGroup(0, s.bindGroup);
    pass.dispatchWorkgroups(...s.dispatch);
  };

  // A transform in both directions is two passes, with the fields in `work`
  // in between: site m + keptX * (k + Nz * r), where r counts from the first
  // row of the group of rows being transformed. The row a group starts at
  // reaches the shaders through a small uniform, one per starting row.
  const CHUNK_BINDING = 4;
  const rowUniforms = new Map();
  const rowUniform = (row) => {
    if (!rowUniforms.has(row)) {
      rowUniforms.set(row, makeBuffer(`flow first row ${row}`, 16,
        GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST, new Uint32Array([row, 0, 0, 0])));
    }
    return rowUniforms.get(row);
  };
  const twoPasses = (kinds, rows, atOnce, first, second) => {
    const stages = [first, second].map((t, i) => ({ ...t, kind: kinds[i], pipeline: pipelineFor(`flow: ${kinds[i]}`, t.code) }));
    const steps = [];
    for (let row = 0; row < rows; row += atOnce) {
      const count = Math.min(atOnce, rows - row);
      for (const t of stages) {
        steps.push({
          pipeline: t.pipeline,
          bindGroup: bind(t.pipeline, [...t.buffers, [CHUNK_BINDING, rowUniform(row)]]),
          dispatch: [t.lines, count],
          kind: t.kind,
        });
      }
    }
    return steps;
  };
  // As many fields at a time as workgroup memory allows; all of them, on
  // the devices and grids this has been run on.
  const fieldGroups = (fields) => {
    const groups = [];
    for (let first = 0; first < fields; first += maxFields) groups.push([first, Math.min(maxFields, fields - first)]);
    return groups;
  };
  const halfWay = { stride: keptX, lineStrideY: keptX * Nz };
  const packedZ = { stride: keptX, lineStrideY: plane };

  // Forward transform of `fields` real fields, defined by the WGSL function
  // `sample`, into fields 0 .. fields - 1 of an interleaved spectral buffer
  // with `targetStride` fields per site: real-to-complex along x for every
  // line, keeping the retained kx, then along z, keeping the retained kz.
  // The physical state is read once for all of them.
  const forward = (sample, usesMesh, fields, target, targetStride, rows) => {
    const source = physicalSource(cfg, sample);
    return fieldGroups(fields).flatMap(([first, count]) =>
      twoPasses(['forward x', 'forward z'], rows, rowsAtOnce(count, rows), {
        code: generateBatchedR2C({
          N: Nx, linesX: Nz, maxInvocations, fuse: opts.fuse, fields: count, firstField: first, source, outModes: keptX,
          rowOffset: { binding: CHUNK_BINDING, on: 'src' },
        }).code,
        buffers: [[0, state], [1, work], [2, twX], ...(usesMesh ? [[3, mesh]] : [])],
        lines: Nz,
      }, {
        code: generateBatchedC2C({
          N: Nz, maxInvocations, fuse: opts.fuse, inverse: false, fields: count, ...halfWay,
          dst: { stride: targetStride, offset: first }, dstStride: packedZ.stride, dstLineStrideY: packedZ.lineStrideY,
          truncate: { kept: keptZ, on: 'output' },
          rowOffset: { binding: CHUNK_BINDING, on: 'dst' },
        }).code,
        buffers: [[0, work], [1, twZ], [2, target]],
        lines: keptX,
      })
    );
  };
  const productSteps = forward(scheme.productSample(3), true, PRODUCT_FIELDS, prod, PRODUCT_FIELDS, productRows);
  // For setState: the velocity components themselves, into the predictor
  // buffer, from which the projection produces a valid state.
  const loadSteps = forward(
    'fn sample(i: u32, k: u32, row: u32) -> array<f32, 3> { let q = P(i, k, row); return array<f32, 3>(q.x, q.y, q.z); }',
    false, 3, star, STATE_FIELDS, Ny);

  // Back to physical space: the first `fields` of (u, v, w, p), written
  // together so that the physical state is swept once. Without the
  // pressure its place is filled with zero, which is cheaper than leaving
  // it alone: a point written in full need not be read first.
  // The unscaled round trip gains Nx / 2 from the half-length x transform
  // and Nz from the z transform.
  const scale = 1 / ((Nx / 2) * Nz);
  const inverse = (fields) => {
    const groups = fieldGroups(fields);
    return groups.flatMap(([first, count]) =>
      twoPasses(['inverse z', 'inverse x'], Ny, rowsAtOnce(count, Ny), {
        code: generateBatchedC2C({
          N: Nz, maxInvocations, fuse: opts.fuse, inverse: true, fields: count, ...packedZ,
          src: { stride: STATE_FIELDS, offset: first },
          dstStride: halfWay.stride, dstLineStrideY: halfWay.lineStrideY,
          truncate: { kept: keptZ, on: 'input' },
          rowOffset: { binding: CHUNK_BINDING, on: 'src' },
        }).code,
        buffers: [[0, spec], [1, twZ], [2, work]],
        lines: keptX,
      }, {
        code: generateBatchedC2R({
          N: Nx, linesX: Nz, maxInvocations, fuse: opts.fuse, fields: count, scale, inModes: keptX,
          dst: { stride: STATE_FIELDS, offset: first }, zeroFill: groups.length === 1,
          rowOffset: { binding: CHUNK_BINDING, on: 'dst' },
        }).code,
        buffers: [[0, work], [1, state], [2, twX]],
        lines: Nz,
      })
    );
  };
  const toVelocity = inverse(3);
  const toVelocityAndPressure = inverse(4);

  const columns = [Math.ceil(keptX / cfg.columnWorkgroup), NzC];
  // The fourth-order predictor has a thread per wavenumber pair, like the
  // projection; the second-order one has a thread per site.
  const grid = scheme.predictorByColumn
    ? columns
    : [Math.ceil(keptX / cfg.wg[0]), Math.ceil(NzC / cfg.wg[1]), Math.ceil(Ny / cfg.wg[2])];
  // With implicit viscosity: the banded viscous operator, and room for
  // what the solve in each column leaves for its back substitution.
  const implicitBuffers = cfg.implicitViscosity
    ? [[6, table('flow viscous bands', scheme.tables.bands)], [7, makeBuffer('flow viscous factors', sites * 24, S)]]
    : [];
  const predictor = params.map((p) =>
    step('predictor', scheme.predictorShader(cfg, header),
      [[0, spec], [1, rprev], [2, prod], [3, star], [4, mesh], [5, p], ...implicitBuffers], grid)
  );
  const projection = params.map((p) =>
    step('projection', scheme.projectionShader(cfg, header),
      [[0, star], [1, spec], [2, phi], ...solveTables, [5, mesh], [6, p]],
      columns)
  );
  // Where the pressure is carried from stage to stage it must start from
  // something: loading a state projects it with parameters that are all
  // zero, which leaves the pressure zero.
  const projectionOnLoad = cfg.implicitViscosity
    ? step('projection', scheme.projectionShader(cfg, header),
        [[0, star], [1, spec], [2, phi], ...solveTables, [5, mesh],
          [6, makeBuffer('flow params for loading', PARAM_FLOATS * 4, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST)]],
        columns)
    : null;
  const divergenceStep = step('divergence', scheme.divergenceShader(cfg, header),
    [[0, spec], [1, mesh], [2, divergence]], [Ny]);

  // `frameSpeed` is the speed along x of the frame of reference the flow is
  // solved in, and `frameOffset` how far that frame has travelled: grid
  // point i is at x = (i + 1/2) dx + frameOffset in the frame of the walls.
  // The speed may be changed between calls to `advance`.
  const spectraWidth = keptX + keptZ + 1;
  const spectraBuffer = makeBuffer('flow spectra', spectraWidth * Ny * 4, S | GPUBufferUsage.COPY_SRC);
  const spectraRead = makeBuffer('flow spectra readback', spectraWidth * Ny * 4, GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ);
  const spectraStep = step('spectra', spectraShader(cfg, header),
    [[0, spec], [1, spectraBuffer]], [Math.ceil(spectraWidth / 64), Ny]);
  const spectraState = { busy: false, destroyed: false };

  const sim = { nu: opts.nu, forcing: opts.forcing ?? 0, dt: NaN, time: 0, steps: 0, frameSpeed: 0, frameOffset: 0 };
  const travel = (distance) => {
    sim.frameOffset = (((sim.frameOffset + distance) % Lx) + Lx) % Lx;
  };
  let written = {};
  const writeParams = (dt) => {
    if (written.dt === dt && written.nu === sim.nu && written.fx === sim.forcing && written.frame === sim.frameSpeed) return;
    for (let s = 0; s < 3; s++) {
      const data = new Float32Array(PARAM_FLOATS);
      data[0] = dt * GAMMA[s];
      data[1] = dt * ZETA[s];
      data[2] = sim.nu;
      data[3] = sim.forcing;
      data[4] = 1 / (dt * (GAMMA[s] + ZETA[s]));
      data[5] = sim.frameSpeed;
      if (cfg.implicitViscosity) {
        data[6] = 0.5 * dt * (GAMMA[s] + ZETA[s]) * sim.nu;
        data[7] = 1;
      }
      device.queue.writeBuffer(params[s], 0, data);
    }
    written = { dt, nu: sim.nu, fx: sim.forcing, frame: sim.frameSpeed };
  };

  const statistics = createFlowStatistics(device, {
    cfg, state, ymesh: statsMesh, sim,
    grid: { Nx, Ny, Nz, yFaces, yCenters: yc, heights: h, faceSpacings: hf },
    divergence: { encode: (pass) => run(pass, divergenceStep), buffer: divergence },
    wallSlopes: scheme.wallSlopes,
  });

  return {
    Nx, Ny, Nz, Lx, Lz, dx, dz, cells,
    yFaces, yCenters: yc, heights: h, faceSpacings: hf,
    /** Physical-space (u, v, w, p), always current. */
    state,
    config: cfg,
    sim,
    method: 'fourier',
    wallNormalOrder: order,
    implicitViscosity: cfg.implicitViscosity,
    /** Where u sits within a cell in x, and w in z: the centre. */
    xOffsetU: 0.5,
    zOffsetW: 0.5,
    retained: { kx: keptX, kz: 2 * keptZ + 1 },
    get time() { return sim.time; },
    get steps() { return sim.steps; },
    get bytes() { return owned.reduce((sum, b) => sum + b.size, 0) + statistics.bytes; },

    advance(dt, n = 1) {
      writeParams(dt);
      const encoder = device.createCommandEncoder();
      const pass = encoder.beginComputePass({ label: 'flow step' });
      for (let i = 0; i < n; i++) {
        for (let s = 0; s < 3; s++) {
          for (const p of productSteps) run(pass, p);
          run(pass, predictor[s]);
          run(pass, projection[s]);
          // Pressure is only looked at, never fed back, so it is brought
          // back to physical space once per call, with the final velocity.
          const last = i === n - 1 && s === 2;
          for (const t of last ? toVelocityAndPressure : toVelocity) run(pass, t);
        }
      }
      pass.end();
      device.queue.submit([encoder.finish()]);
      sim.dt = dt;
      sim.time += n * dt;
      travel(n * dt * sim.frameSpeed);
      sim.steps += n;
    },

    /**
     * Take one time step with every pass timed on the GPU, and return the
     * milliseconds spent in each kind of pass. Needs `timestamp-query`.
     */
    async profile(dt) {
      if (!device.features.has('timestamp-query')) throw new Error('profile needs the timestamp-query feature');
      writeParams(dt);
      const steps = [];
      for (let s = 0; s < 3; s++) {
        steps.push(...productSteps, predictor[s], projection[s], ...(s === 2 ? toVelocityAndPressure : toVelocity));
      }
      const querySet = device.createQuerySet({ type: 'timestamp', count: 2 * steps.length });
      const resolve = device.createBuffer({ size: 16 * steps.length, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
      const staging = device.createBuffer({ size: 16 * steps.length, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
      const encoder = device.createCommandEncoder();
      steps.forEach((s, i) => {
        const pass = encoder.beginComputePass({
          timestampWrites: { querySet, beginningOfPassWriteIndex: 2 * i, endOfPassWriteIndex: 2 * i + 1 },
        });
        run(pass, s);
        pass.end();
      });
      encoder.resolveQuerySet(querySet, 0, 2 * steps.length, resolve, 0);
      encoder.copyBufferToBuffer(resolve, 0, staging, 0, 16 * steps.length);
      device.queue.submit([encoder.finish()]);
      sim.dt = dt;
      sim.time += dt;
      travel(dt * sim.frameSpeed);
      sim.steps += 1;
      await staging.mapAsync(GPUMapMode.READ);
      const times = new BigInt64Array(staging.getMappedRange().slice(0));
      staging.unmap();
      staging.destroy();
      resolve.destroy();
      querySet.destroy();
      const out = {};
      let total = 0;
      steps.forEach((s, i) => {
        const ms = Number(times[2 * i + 1] - times[2 * i]) / 1e6;
        out[s.kind] = (out[s.kind] ?? 0) + ms;
        total += ms;
      });
      out.total = total;
      return out;
    },

    /**
     * Upload interleaved physical (u, v, w, p). The field is truncated to the
     * retained wavenumbers and projected, so the state that results is
     * free of divergence whatever was uploaded.
     */
    setState(data) {
      if (data.length !== cells * 4) throw new Error(`state must have ${cells * 4} floats`);
      device.queue.writeBuffer(state, 0, data);
      this.stateWritten();
    },

    /**
     * Take the contents of the `state` buffer as the new state, after
     * something other than `setState` has written the velocities there on
     * the GPU: they are transformed, projected and transformed back.
     */
    stateWritten() {
      writeParams(Number.isFinite(written.dt) ? written.dt : 1);
      const encoder = device.createCommandEncoder();
      const pass = encoder.beginComputePass({ label: 'flow load' });
      for (const s of loadSteps) run(pass, s);
      run(pass, projectionOnLoad ?? projection[0]);
      for (const t of toVelocityAndPressure) run(pass, t);
      pass.end();
      device.queue.submit([encoder.finish()]);
    },

    /** Present for compatibility: `setState` already projects. */
    project() {},

    async readState() {
      const staging = device.createBuffer({
        size: cells * 16,
        usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
      });
      const encoder = device.createCommandEncoder();
      encoder.copyBufferToBuffer(state, 0, staging, 0, cells * 16);
      device.queue.submit([encoder.finish()]);
      await staging.mapAsync(GPUMapMode.READ);
      const out = new Float32Array(staging.getMappedRange().slice(0));
      staging.unmap();
      staging.destroy();
      return out;
    },

    /**
     * As for `createChannelFlow`, except that `maxDivergence` is the largest
     * root-mean-square divergence over the planes, computed from the
     * Fourier coefficients.
     */
    statistics: () => statistics.read(),

    /**
     * Energy spectra of the fluctuations on every plane, from the Fourier
     * coefficients: { time, kx, kz, streamwise, spanwise }. `streamwise`
     * holds, for row j and streamwise wavenumber kx[m], the kinetic energy
     * summed over the spanwise wavenumbers, at j * kx.length + m;
     * `spanwise` the same with the roles exchanged and both signs of kz
     * together. The mean flow is left out, so each row of either sums to
     * the mean of (u'^2 + v^2 + w'^2) / 2 over that plane. Returns null if
     * a read is already in flight or the flow has been destroyed.
     */
    async spectra() {
      if (spectraState.busy || spectraState.destroyed) return null;
      spectraState.busy = true;
      try {
        const encoder = device.createCommandEncoder();
        const pass = encoder.beginComputePass({ label: 'flow spectra' });
        run(pass, spectraStep);
        pass.end();
        encoder.copyBufferToBuffer(spectraBuffer, 0, spectraRead, 0, spectraRead.size);
        device.queue.submit([encoder.finish()]);
        const time = sim.time;
        await spectraRead.mapAsync(GPUMapMode.READ);
        const raw = new Float32Array(spectraRead.getMappedRange().slice(0));
        spectraRead.unmap();
        const streamwise = new Float32Array(keptX * Ny);
        const spanwise = new Float32Array((keptZ + 1) * Ny);
        for (let j = 0; j < Ny; j++) {
          streamwise.set(raw.subarray(spectraWidth * j, spectraWidth * j + keptX), keptX * j);
          spanwise.set(raw.subarray(spectraWidth * j + keptX, spectraWidth * (j + 1)), (keptZ + 1) * j);
        }
        return {
          time,
          kx: Float64Array.from({ length: keptX }, (_, m) => waveX(m)),
          kz: Float64Array.from({ length: keptZ + 1 }, (_, n) => waveZ(n)),
          streamwise,
          spanwise,
        };
      } catch (error) {
        if (spectraState.destroyed) return null;
        throw error;
      } finally {
        spectraState.busy = false;
      }
    },

    stableTimeStep(stats, safety = 0.5) {
      let hmin = Infinity;
      for (let j = 0; j < Ny; j++) hmin = Math.min(hmin, h[j]);
      // An implicit viscous term places no limit on the step.
      const viscous = cfg.implicitViscosity
        ? 0
        : sim.nu * (kxMax * kxMax + kzMax * kzMax + scheme.viscousY / (hmin * hmin));
      // The convective rate in the frame the flow is being solved in.
      const c = sim.frameSpeed;
      const convective = Math.max(
        stats.cflForward - stats.cflStreamwise * c,
        stats.cflBackward + stats.cflStreamwise * c
      );
      return rk3TimeStep(convective, viscous, safety);
    },

    /**
     * The speed of the frame of reference in which the convective limit on
     * the time step is least severe: about midway between the fastest and
     * the slowest fluid. Assign it to `sim.frameSpeed`.
     */
    bestFrameSpeed(stats) {
      return (stats.cflForward - stats.cflBackward) / (2 * stats.cflStreamwise);
    },

    destroy() {
      spectraState.destroyed = true;
      statistics.destroy();
      for (const b of owned) b.destroy();
    },
  };
}

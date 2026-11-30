/**
 * Isosurfaces of the Q-criterion, extracted on the GPU with marching cubes.
 *
 * Q = (|Omega|^2 - |S|^2) / 2 = -(du_i/dx_j)(du_j/dx_i) / 2 is positive where
 * rotation dominates strain, which picks out vortex cores.
 *
 * Two compute passes per extraction:
 *
 *  1. Q at every cell centre from the velocities, whether staggered in x
 *     and z or not (the flow's `config.collocated`), stored together
 *     with the cell-centred streamwise velocity (used to colour the surface).
 *  2. Marching cubes on the grid whose corners are the cell centres. Each
 *     thread handles one cube; if the surface crosses it, the thread reserves
 *     room for its triangles with an atomic counter and writes them. The
 *     triangle order is therefore arbitrary, which does not matter for an
 *     opaque surface drawn with a depth buffer.
 *
 * A third, single-thread pass copies the vertex count into an indirect draw
 * buffer, so the count never has to be read back to the CPU.
 *
 * A second surface marks low-speed streaks. It is the surface on which the
 * streamwise velocity falls short of its average over the plane at the same
 * height by a given amount. The plane averages come from one more pass over
 * the buffer written in step 1, and the marching cubes pass is the same with
 * a different scalar.
 *
 * Either threshold can be given as a multiple of the current root-mean-square
 * of its scalar, which the same extra pass provides.
 *
 * Vertices are two vec4f: (position, colour scalar) and (grad Q, 0). The
 * gradient points into the vortex core, so the outward normal is its negative.
 */

import { gridHeaderWGSL, stateAccessorWGSL } from './wgsl-common.js';
import { TRIANGLE_TABLE, EDGE_CORNERS, CORNER_OFFSETS } from './marching-cubes-table.js';

export const VERTEX_BYTES = 32;

const EDGE_BASE = 4096;
const CORNER_BASE = EDGE_BASE + 24;

function qShader(cfg) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
@group(0) @binding(0) var<storage, read> U: array<vec4f>;
@group(0) @binding(1) var<storage, read_write> q: array<vec2f>;
// Per row: (centre height, 1 / h_j, 1 / (yc_{j+1} - yc_{j-1}), 0)
@group(0) @binding(2) var<storage, read> rows: array<vec4f>;
${stateAccessorWGSL('U')}
@compute @workgroup_size(${cfg.wg.join(', ')})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NZ || gid.z >= NY) { return; }
  let i = i32(gid.x);
  let k = i32(gid.y);
  let j = i32(gid.z);
  let c = at(i, j, k);
  let xm = at(i - 1, j, k);
  let xp = at(i + 1, j, k);
  let ym = at(i, j - 1, k);
  let yp = at(i, j + 1, k);
  let zm = at(i, j, k - 1);
  let zp = at(i, j, k + 1);
  let xp_yp = at(i + 1, j + 1, k);
  let xp_ym = at(i + 1, j - 1, k);
  let xm_yp = at(i - 1, j + 1, k);
  let xp_zp = at(i + 1, j, k + 1);
  let xp_zm = at(i + 1, j, k - 1);
  let xm_zp = at(i - 1, j, k + 1);
  let yp_zp = at(i, j + 1, k + 1);
  let yp_zm = at(i, j + 1, k - 1);
  let ym_zp = at(i, j - 1, k + 1);

  let row = rows[gid.z];
  let hx = 0.5 * IDX;
  let hz = 0.5 * IDZ;

${cfg.collocated ? `
  // u and w share the cell centre in x and z, so their derivatives there
  // are plain central differences. v is on the faces below and above; it is
  // averaged to the centre before being differenced in x and z.
  let ux = (xp.x - xm.x) * hx;
  let vy = (yp.y - c.y) * row.y;
  let wz = (zp.z - zm.z) * hz;
  let uy = (yp.x - ym.x) * row.z;
  let uz = (zp.x - zm.x) * hz;
  let vx = 0.5 * (xp.y + xp_yp.y - xm.y - xm_yp.y) * hx;
  let vz = 0.5 * (zp.y + yp_zp.y - zm.y - yp_zm.y) * hz;
  let wx = (xp.z - xm.z) * hx;
  let wy = (yp.z - ym.z) * row.z;
  let uc = c.x;` : `
  // Diagonal terms are exact differences across the cell. Off-diagonal terms
  // average the staggered component to cell centres, then difference centrally.
  let ux = (xp.x - c.x) * IDX;
  let vy = (yp.y - c.y) * row.y;
  let wz = (zp.z - c.z) * IDZ;
  let uy = 0.5 * (yp.x + xp_yp.x - ym.x - xp_ym.x) * row.z;
  let uz = 0.5 * (zp.x + xp_zp.x - zm.x - xp_zm.x) * hz;
  let vx = 0.5 * (xp.y + xp_yp.y - xm.y - xm_yp.y) * hx;
  let vz = 0.5 * (zp.y + yp_zp.y - zm.y - yp_zm.y) * hz;
  let wx = 0.5 * (xp.z + xp_zp.z - xm.z - xm_zp.z) * hx;
  let wy = 0.5 * (yp.z + yp_zp.z - ym.z - ym_zp.z) * row.z;
  let uc = 0.5 * (c.x + xp.x);`}

  let Q = -0.5 * (ux * ux + vy * vy + wz * wz) - (uy * vx + uz * wx + vz * wy);
  q[gid.x + NX * (gid.y + NZ * gid.z)] = vec2f(Q, uc);
}
`;
}

function rowShader(cfg) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
@group(0) @binding(0) var<storage, read> q: array<vec2f>;
// Per row: (mean u, sum Q^2, sum u^2, 0)
@group(0) @binding(1) var<storage, read_write> rowStats: array<vec4f>;
@compute @workgroup_size(16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NY) { return; }
  // Summed line by line so that the partial sums stay comparable in size.
  var total = vec3f(0.0);
  for (var k = 0u; k < NZ; k++) {
    var partial = vec3f(0.0);
    for (var i = 0u; i < NX; i++) {
      let s = q[i + NX * (k + NZ * gid.x)];
      partial += vec3f(s.y, s.x * s.x, s.y * s.y);
    }
    total += partial;
  }
  rowStats[gid.x] = vec4f(total.x / f32(NX * NZ), total.y, total.z, 0.0);
}
`;
}

// Turns the requested thresholds into the levels the marching cubes passes
// use. A relative threshold is a multiple of the root-mean-square over the
// whole channel, of Q for the vortices and of the departure of u from its
// plane average for the streaks, and is kept above a floor so that a flow
// with no fluctuations does not show its rounding noise.
function levelShader(cfg) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
struct Request { q: f32, streak: f32, relative: f32, shift: f32, qFloor: f32, streakFloor: f32 }
@group(0) @binding(0) var<storage, read> rowStats: array<vec4f>;
@group(0) @binding(1) var<uniform> request: Request;
// (Q level, streak level, rms Q, rms u', shift of the view along x)
@group(0) @binding(2) var<storage, read_write> levels: array<f32>;
@compute @workgroup_size(1)
fn main() {
  let n = f32(NX * NZ);
  var q2 = 0.0;
  var u2 = 0.0;
  for (var j = 0u; j < NY; j++) {
    let s = rowStats[j];
    q2 += s.y;
    u2 += max(s.z - n * s.x * s.x, 0.0);
  }
  let qRms = sqrt(q2 / (n * f32(NY)));
  let uRms = sqrt(u2 / (n * f32(NY)));
  let relative = request.relative > 0.5;
  levels[0] = select(request.q, max(request.q * qRms, request.qFloor), relative);
  levels[1] = select(request.streak, max(request.streak * uRms, request.streakFloor), relative);
  levels[2] = qRms;
  levels[3] = uRms;
  levels[4] = request.shift;
}
`;
}

/**
 * `streak` selects the scalar: the velocity deficit below the plane mean
 * instead of Q.
 */
function marchShader(cfg, capacity, streak = false) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
const CAPACITY = ${capacity}u;

struct Vertex { position: vec4f, gradient: vec4f }
struct Counter { count: atomic<u32> }

@group(0) @binding(0) var<storage, read> q: array<vec2f>;
@group(0) @binding(1) var<storage, read> rows: array<vec4f>;
// [0, 4096): triangle table. Then 12 edges x 2 corners, then 8 corners x 3 offsets.
@group(0) @binding(2) var<storage, read> tables: array<i32>;
@group(0) @binding(3) var<storage, read_write> vertices: array<Vertex>;
@group(0) @binding(4) var<storage, read_write> counter: Counter;
@group(0) @binding(5) var<storage, read> levels: array<f32>;
${streak ? '@group(0) @binding(6) var<storage, read> rowStats: array<vec4f>;' : ''}

fn sample(i: i32, j: i32, k: i32) -> vec2f {
  let ii = u32(i + i32(NX)) & (NX - 1u);
  let kk = u32(k + i32(NZ)) & (NZ - 1u);
  let jj = u32(clamp(j, 0, i32(NY) - 1));
  return q[ii + NX * (kk + NZ * jj)];
}

// The scalar whose level surface is extracted. It grows towards the inside
// of the structure.
fn field(i: i32, j: i32, k: i32) -> f32 {
  ${streak
    ? 'return rowStats[u32(clamp(j, 0, i32(NY) - 1))].x - sample(i, j, k).y;'
    : 'return sample(i, j, k).x;'}
}

fn gradient(i: i32, j: i32, k: i32) -> vec3f {
  return vec3f(
    (field(i + 1, j, k) - field(i - 1, j, k)) * 0.5 * IDX,
    (field(i, j + 1, k) - field(i, j - 1, k)) * rows[u32(j)].z,
    (field(i, j, k + 1) - field(i, j, k - 1)) * 0.5 * IDZ
  );
}

@compute @workgroup_size(${cfg.wg.join(', ')})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  // Cubes span rows j and j + 1, and wrap around in x and z.
  if (gid.x >= NX || gid.y >= NZ || gid.z >= NY - 1u) { return; }
  let origin = vec3i(i32(gid.x), i32(gid.z), i32(gid.y)); // (i, j, k)

  var value: array<f32, 8>;
  var scalar: array<f32, 8>;
  let level = levels[${streak ? 1 : 0}];
  // The view may move along the channel with the flow: positions are then
  // shifted back by the distance it has travelled, and a cube that would
  // fall off the upstream end reappears at the other.
  let shift = levels[4];
  let wrapped = select(0.0, f32(NX) / IDX, (f32(origin.x) + 0.5) / IDX < shift);
  var cube = 0u;
  for (var n = 0u; n < 8u; n++) {
    let o = ${CORNER_BASE}u + 3u * n;
    let p = origin + vec3i(tables[o], tables[o + 1u], tables[o + 2u]);
    value[n] = field(p.x, p.y, p.z) - level;
    scalar[n] = sample(p.x, p.y, p.z).y;
    if (value[n] > 0.0) { cube |= 1u << n; }
  }
  if (cube == 0u || cube == 255u) { return; }

  var count = 0u;
  while (count < 15u && tables[16u * cube + count] >= 0) { count += 3u; }
  let base = atomicAdd(&counter.count, count);
  if (base + count > CAPACITY) { return; }

  var position: array<vec3f, 8>;
  var grad: array<vec3f, 8>;
  for (var n = 0u; n < 8u; n++) {
    let o = ${CORNER_BASE}u + 3u * n;
    let p = origin + vec3i(tables[o], tables[o + 1u], tables[o + 2u]);
    position[n] = vec3f((f32(p.x) + 0.5) / IDX - shift + wrapped, rows[u32(p.y)].x, (f32(p.z) + 0.5) / IDZ);
    grad[n] = gradient(p.x, p.y, p.z);
  }

  for (var v = 0u; v < count; v++) {
    let edge = u32(tables[16u * cube + v]);
    let a = u32(tables[${EDGE_BASE}u + 2u * edge]);
    let b = u32(tables[${EDGE_BASE}u + 2u * edge + 1u]);
    let t = clamp(value[a] / (value[a] - value[b]), 0.0, 1.0);
    vertices[base + v] = Vertex(
      vec4f(mix(position[a], position[b], t), mix(scalar[a], scalar[b], t)),
      vec4f(mix(grad[a], grad[b], t), 0.0)
    );
  }
}
`;
}

// Every reservation that starts below CAPACITY - 15 succeeds, so vertices
// below that mark are all valid; anything above may be a hole left by a
// reservation that did not fit.
function finalizeShader(capacity) {
  const drawable = Math.floor((capacity - 15) / 3) * 3;
  return /* wgsl */ `
@group(0) @binding(0) var<storage, read> counter: array<u32>;
@group(0) @binding(1) var<storage, read_write> indirect: array<u32>;
@compute @workgroup_size(1)
fn main() {
  indirect[0] = min(counter[0], ${drawable}u);
}
`;
}

/**
 * @param {GPUDevice} device
 * @param {Object} flow - result of createChannelFlow
 * @param {Object} [opts]
 * @param {number} [opts.maxVertices] - capacity of the vortex vertex buffer.
 *   The default allows one triangle for every two cells, capped by the
 *   device's storage binding limit and at 192 MB.
 * @param {number} [opts.maxStreakVertices] - the same for the streak
 *   surface, capped at 96 MB.
 */
export function createQCriterion(device, flow, opts = {}) {
  const { Nx, Ny, Nz, cells, yCenters, heights } = flow;
  const cfg = flow.config;
  const capacityFor = (requested, megabytes) => {
    const byteCap = Math.min(device.limits.maxStorageBufferBindingSize, megabytes * 2 ** 20);
    return Math.max(48, 3 * Math.floor(Math.min(requested ?? 1.5 * cells, byteCap / VERTEX_BYTES) / 3));
  };

  // Row data, with centres mirrored through the walls for the wall rows.
  const rowData = new Float32Array(4 * Ny);
  for (let j = 0; j < Ny; j++) {
    const below = j > 0 ? yCenters[j - 1] : 2 * flow.yFaces[0] - yCenters[0];
    const above = j < Ny - 1 ? yCenters[j + 1] : 2 * flow.yFaces[Ny] - yCenters[Ny - 1];
    rowData[4 * j] = yCenters[j];
    rowData[4 * j + 1] = 1 / heights[j];
    rowData[4 * j + 2] = 1 / (above - below);
  }
  const tableData = new Int32Array(CORNER_BASE + 24);
  tableData.set(TRIANGLE_TABLE, 0);
  tableData.set(EDGE_CORNERS.flat(), EDGE_BASE);
  tableData.set(CORNER_OFFSETS.flat(), CORNER_BASE);

  const owned = [];
  const makeBuffer = (label, size, usage, data) => {
    const buffer = device.createBuffer({ label, size, usage });
    if (data) device.queue.writeBuffer(buffer, 0, data);
    owned.push(buffer);
    return buffer;
  };
  const S = GPUBufferUsage.STORAGE;
  const q = makeBuffer('q criterion', cells * 8, S | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST);
  const rows = makeBuffer('q rows', rowData.byteLength, S | GPUBufferUsage.COPY_DST, rowData);
  const tables = makeBuffer('marching cubes tables', tableData.byteLength, S | GPUBufferUsage.COPY_DST, tableData);
  const pipeline = (label, code) =>
    device.createComputePipeline({
      label,
      layout: 'auto',
      compute: { module: device.createShaderModule({ label, code }), entryPoint: 'main' },
    });
  const bind = (pipe, buffers) =>
    device.createBindGroup({
      layout: pipe.getBindGroupLayout(0),
      entries: buffers.map((buffer, binding) => ({ binding, resource: { buffer } })),
    });

  const rowStats = makeBuffer('isosurface row statistics', Ny * 16, S);
  const request = makeBuffer('isosurface request', 32, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST);
  const levels = makeBuffer('isosurface levels', 32, S | GPUBufferUsage.COPY_SRC);
  const levelsRead = makeBuffer('isosurface levels readback', 16, GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ);
  const qPipe = pipeline('q criterion', qShader(cfg));
  const rowPipe = pipeline('isosurface row statistics', rowShader(cfg));
  const levelPipe = pipeline('isosurface levels', levelShader(cfg));
  const qBind = bind(qPipe, [flow.state, q, rows]);
  const rowBind = bind(rowPipe, [q, rowStats]);
  const levelBind = bind(levelPipe, [rowStats, request, levels]);

  const wg = cfg.wg;
  const grid = [Math.ceil(Nx / wg[0]), Math.ceil(Nz / wg[1]), Math.ceil(Ny / wg[2])];
  let destroyed = false;
  let levelsBusy = false;

  // One extracted surface: its vertices, the counter the threads share, and
  // the draw arguments derived from it.
  const makeSurface = (name, capacity, streak) => {
    const vertices = makeBuffer(`${name} vertices`, capacity * VERTEX_BYTES, S | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_SRC);
    const counter = makeBuffer(`${name} counter`, 4, S | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST);
    const indirect = makeBuffer(
      `${name} indirect`,
      16,
      S | GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST,
      new Uint32Array([0, 1, 0, 0])
    );
    const countRead = makeBuffer(`${name} count readback`, 4, GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ);
    const marchPipe = pipeline(`marching cubes: ${name}`, marchShader(cfg, capacity, streak));
    const finalizePipe = pipeline(`${name} finalize`, finalizeShader(capacity));
    const marchBind = bind(marchPipe, [q, rows, tables, vertices, counter, levels, ...(streak ? [rowStats] : [])]);
    const finalizeBind = bind(finalizePipe, [counter, indirect]);
    let countBusy = false;
    return {
      vertices,
      indirect,
      capacity,
      // To be called before the compute pass begins.
      prepare(encoder) {
        encoder.clearBuffer(counter);
      },
      encode(pass) {
        pass.setPipeline(marchPipe);
        pass.setBindGroup(0, marchBind);
        pass.dispatchWorkgroups(...grid);
        pass.setPipeline(finalizePipe);
        pass.setBindGroup(0, finalizeBind);
        pass.dispatchWorkgroups(1);
      },
      /**
       * Number of vertices the last extraction wanted. More than `capacity`
       * means the surface was truncated. Returns null if a read is in flight
       * or the buffers are destroyed before it completes.
       */
      async vertexCount() {
        if (countBusy || destroyed) return null;
        countBusy = true;
        try {
          const encoder = device.createCommandEncoder();
          encoder.copyBufferToBuffer(counter, 0, countRead, 0, 4);
          device.queue.submit([encoder.finish()]);
          await countRead.mapAsync(GPUMapMode.READ);
          const n = new Uint32Array(countRead.getMappedRange())[0];
          countRead.unmap();
          return n;
        } catch (error) {
          if (destroyed) return null;
          throw error;
        } finally {
          countBusy = false;
        }
      },
    };
  };
  // The vertex buffers are by far the largest thing here, so each surface is
  // only created when it is first asked for. A view that reads the fields
  // directly never pays for them.
  const lazy = (make) => {
    let made = null;
    return () => (made ??= make());
  };
  const vortexSurface = lazy(() => makeSurface('q isosurface', capacityFor(opts.maxVertices, 192), false));
  const streakSurface = lazy(() => makeSurface('streak isosurface', capacityFor(opts.maxStreakVertices, 96), true));

  return {
    get vertices() { return vortexSurface().vertices; },
    get indirect() { return vortexSurface().indirect; },
    get capacity() { return vortexSurface().capacity; },
    vertexCount: () => vortexSurface().vertexCount(),
    /** The low-speed streak surface: { vertices, indirect, capacity, vertexCount() }. */
    get streaks() { return streakSurface(); },
    q,
    /** For views that read the fields directly, such as the volume view. */
    buffers: { q, rowStats, levels },
    get bytes() { return owned.reduce((sum, b) => sum + b.size, 0); },

    /**
     * Encode an extraction from the current state: the surface Q = `isoLevel`
     * and, if `streaks` is a number, the surface on which the streamwise
     * velocity is that far below its plane average. With `vortices: false`
     * the first is skipped.
     *
     * With `relative: true` both numbers are multiples of the current
     * root-mean-square over the channel, of Q and of the departure of u from
     * its plane average, so that the surfaces follow the flow as it grows
     * or decays. `floors` = { q, streak } then bounds the levels from below.
     *
     * `shift`, between 0 and the length of the channel, moves the triangles
     * that far upstream, wrapping around, for a view that travels with the
     * flow.
     *
     * With `computeQ: false` the contents of the `q` buffer are used as they
     * are, which lets the marching cubes pass be tested on its own. With
     * `march: false` only the fields and the levels are computed, for a
     * view that does not need the triangles.
     */
    extract(encoder, isoLevel, { computeQ = true, vortices = true, streaks = null, relative = false, floors = {}, march = true, shift = 0 } = {}) {
      const withStreaks = streaks !== null;
      vortices = vortices && march;
      device.queue.writeBuffer(request, 0, new Float32Array([
        isoLevel, withStreaks ? streaks : 0, relative ? 1 : 0, shift,
        floors.q ?? 0, floors.streak ?? 0, 0, 0,
      ]));
      if (vortices) vortexSurface().prepare(encoder);
      const marchStreaks = withStreaks && march;
      if (marchStreaks) streakSurface().prepare(encoder);
      const pass = encoder.beginComputePass({ label: 'isosurfaces' });
      if (computeQ) {
        pass.setPipeline(qPipe);
        pass.setBindGroup(0, qBind);
        pass.dispatchWorkgroups(...grid);
      }
      pass.setPipeline(rowPipe);
      pass.setBindGroup(0, rowBind);
      pass.dispatchWorkgroups(Math.ceil(Ny / 16));
      pass.setPipeline(levelPipe);
      pass.setBindGroup(0, levelBind);
      pass.dispatchWorkgroups(1);
      if (vortices) vortexSurface().encode(pass);
      if (marchStreaks) streakSurface().encode(pass);
      pass.end();
    },

    /**
     * The levels the last extraction used and the root-mean-square values
     * behind them: { q, streak, qRms, uRms }. Returns null if a read is in
     * flight or the buffers are destroyed before it completes.
     */
    async levels() {
      if (levelsBusy || destroyed) return null;
      levelsBusy = true;
      try {
        const encoder = device.createCommandEncoder();
        encoder.copyBufferToBuffer(levels, 0, levelsRead, 0, 16);
        device.queue.submit([encoder.finish()]);
        await levelsRead.mapAsync(GPUMapMode.READ);
        const [qLevel, streak, qRms, uRms] = new Float32Array(levelsRead.getMappedRange());
        levelsRead.unmap();
        return { q: qLevel, streak, qRms, uRms };
      } catch (error) {
        if (destroyed) return null;
        throw error;
      } finally {
        levelsBusy = false;
      }
    },

    destroy() {
      destroyed = true;
      for (const b of owned) b.destroy();
    },
  };
}

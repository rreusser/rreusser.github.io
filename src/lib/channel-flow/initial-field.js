/**
 * Starting fields built on the GPU.
 *
 * Every starting field used here is a sum of separable terms: a profile
 * across the channel times a function of x times a function of z, for one
 * velocity component. The profiles and the two functions are small tables,
 * computed in double precision on the CPU, and a compute shader sums the
 * products straight into the state buffer of a flow. The full field then
 * never exists outside the GPU, where it would take 16 bytes per cell twice
 * over on its way there, and the loop over the cells does not hold up the
 * page.
 *
 * A term is { component, y, x, z }: `component` is 0, 1 or 2 for u, v or w;
 * `y` has one value for each row, `x` one for each point along the channel
 * and `z` one for each point across the span, all taken where that
 * component is stored. `x` or `z` may be left out for a term that does not
 * vary in that direction.
 *
 * The terms of each component are summed from the smallest to the largest.
 * A weak disturbance added to a mean flow ten thousand times stronger is
 * then summed to its own precision before the mean flow is added, and the
 * result is rounded to single precision once, as a sum formed in double
 * precision would be.
 */

const largest = (values) => {
  let max = 0;
  for (const value of values) max = Math.max(max, Math.abs(value));
  return max;
};

// The terms with their tables completed, grouped by component and ordered
// from the smallest to the largest, with those that vanish left out.
function arrange(flow, terms) {
  const { Nx, Ny, Nz } = flow;
  const onesX = new Float64Array(Nx).fill(1);
  const onesZ = new Float64Array(Nz).fill(1);
  const out = [[], [], []];
  for (const { component, y, x = onesX, z = onesZ } of terms) {
    if (y.length !== Ny || x.length !== Nx || z.length !== Nz) {
      throw new Error('initial field: a table does not match the grid');
    }
    const size = largest(y) * largest(x) * largest(z);
    if (size > 0) out[component].push({ y, x, z, size });
  }
  for (const list of out) list.sort((a, b) => a.size - b.size);
  return out;
}

/**
 * The field of `terms` as an interleaved (u, v, w, 0) state, summed on the
 * CPU in double precision. For small grids and for checking `fillTerms`.
 */
export function evaluateTerms(flow, terms) {
  const { Nx, Ny, Nz } = flow;
  const data = new Float32Array(4 * Nx * Ny * Nz);
  arrange(flow, terms).forEach((list, component) => {
    for (let j = 0; j < Ny; j++)
      for (let k = 0; k < Nz; k++)
        for (let i = 0; i < Nx; i++) {
          let sum = 0;
          for (const { y, x, z } of list) sum += y[j] * x[i] * z[k];
          data[4 * (i + Nx * (k + Nz * j)) + component] = sum;
        }
  });
  return data;
}

/**
 * Write the field of `terms` into the state buffer of `flow` on the GPU,
 * with zero pressure. Follow it with `flow.stateWritten()`, and with
 * `flow.project()` as after `setState`.
 */
export function fillTerms(device, flow, terms) {
  const { Nx, Ny, Nz } = flow;
  const groups = arrange(flow, terms);
  const stride = Ny + Nx + Nz;
  const count = groups[0].length + groups[1].length + groups[2].length;
  const tables = new Float32Array(Math.max(1, count) * stride);
  const first = new Uint32Array(4);
  let n = 0;
  groups.forEach((list, component) => {
    first[component] = n;
    for (const { y, x, z } of list) {
      tables.set(y, n * stride);
      tables.set(x, n * stride + Ny);
      tables.set(z, n * stride + Ny + Nx);
      n++;
    }
  });
  first[3] = n;

  const wg = flow.config.wg;
  const code = /* wgsl */ `
const NX = ${Nx}u;
const NY = ${Ny}u;
const NZ = ${Nz}u;
const STRIDE = ${stride}u;
// The first term of u, of v and of w, and the number of terms.
struct Spans { first: vec4u }
// For each term: its profile over the rows, then its values along x, then
// along z.
@group(0) @binding(0) var<storage, read> tables: array<f32>;
@group(0) @binding(1) var<uniform> spans: Spans;
@group(0) @binding(2) var<storage, read_write> state: array<vec4f>;
@compute @workgroup_size(${wg.join(', ')})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NZ || gid.z >= NY) { return; }
  var value = vec4f(0.0);
  for (var c = 0u; c < 3u; c++) {
    var sum = 0.0;
    for (var t = spans.first[c]; t < spans.first[c + 1u]; t++) {
      let base = t * STRIDE;
      sum += tables[base + gid.z] * tables[base + NY + gid.x] * tables[base + NY + NX + gid.y];
    }
    value[c] = sum;
  }
  state[gid.x + NX * (gid.y + NZ * gid.z)] = value;
}
`;
  const tableBuffer = device.createBuffer({ label: 'initial field tables', size: tables.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
  device.queue.writeBuffer(tableBuffer, 0, tables);
  const spans = device.createBuffer({ label: 'initial field spans', size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  device.queue.writeBuffer(spans, 0, first);
  const pipeline = device.createComputePipeline({
    label: 'initial field',
    layout: 'auto',
    compute: { module: device.createShaderModule({ label: 'initial field', code }), entryPoint: 'main' },
  });
  const bind = device.createBindGroup({
    layout: pipeline.getBindGroupLayout(0),
    entries: [
      { binding: 0, resource: { buffer: tableBuffer } },
      { binding: 1, resource: { buffer: spans } },
      { binding: 2, resource: { buffer: flow.state } },
    ],
  });
  const encoder = device.createCommandEncoder();
  const pass = encoder.beginComputePass({ label: 'initial field' });
  pass.setPipeline(pipeline);
  pass.setBindGroup(0, bind);
  pass.dispatchWorkgroups(Math.ceil(Nx / wg[0]), Math.ceil(Nz / wg[1]), Math.ceil(Ny / wg[2]));
  pass.end();
  device.queue.submit([encoder.finish()]);
  // Destroyed once the work already submitted has used them.
  tableBuffer.destroy();
  spans.destroy();
}

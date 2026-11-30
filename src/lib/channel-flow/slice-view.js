/**
 * Draw a planar slice of the channel flow state straight from the GPU state
 * buffer: a full-screen triangle whose fragment shader evaluates the field
 * under each pixel. Nothing is read back to the CPU.
 *
 * By default the field is interpolated between the grid values: with a
 * cubic through four neighbours along the periodic directions, and linearly
 * across the channel, where the rows are unevenly spaced. With
 * `smooth: false` each pixel shows the value of the cell it falls in, which
 * is the way to look at the grid itself.
 */

export const SLICE_PLANES = { xy: 0, xz: 1, zy: 2 };
export const SLICE_COMPONENTS = { u: 0, v: 1, w: 2, p: 3 };

function shader({ Nx, Ny, Nz }) {
  return /* wgsl */ `
const NX = ${Nx}u;
const NY = ${Ny}u;
const NZ = ${Nz}u;

struct View {
  plane: u32,      // 0: x-y at fixed k, 1: x-z at fixed j, 2: z-y at fixed i
  index: u32,
  component: u32,
  diverging: u32,
  lo: f32,
  hi: f32,
  filtered: u32,
  shift: f32,      // fraction of the channel's length the view has travelled
  grid: u32,       // draw the edges of every grid-th cell; 0 for none
}

@group(0) @binding(0) var<storage, read> state: array<vec4f>;
@group(0) @binding(1) var<storage, read> yFaces: array<f32>;
@group(0) @binding(2) var<uniform> view: View;

struct VSOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f }

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VSOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return VSOut(vec4f(p * 2.0 - 1.0, 0.0, 1.0), p);
}

// Row whose cell contains the height fraction t (0 at the bottom wall).
fn row(t: f32) -> u32 {
  let y = mix(yFaces[0], yFaces[NY], clamp(t, 0.0, 1.0));
  var lo = 0u;
  var hi = NY;
  for (var s = 0u; s < 12u; s++) {
    if (hi - lo <= 1u) { break; }
    let mid = (lo + hi) / 2u;
    if (yFaces[mid] <= y) { lo = mid; } else { hi = mid; }
  }
  return lo;
}

fn viridis(t: f32) -> vec3f {
  let c0 = vec3f(0.2777273272234177, 0.005407344544966578, 0.3340998053353061);
  let c1 = vec3f(0.1050930431085774, 1.404613529898575, 1.384590162594685);
  let c2 = vec3f(-0.3308618287255563, 0.214847559468213, 0.09509516302823659);
  let c3 = vec3f(-4.634230498983486, -5.799100973351585, -19.33244095627987);
  let c4 = vec3f(6.228269936347081, 14.17993336680509, 56.69055260068105);
  let c5 = vec3f(4.776384997670288, -13.74514537774601, -65.35303263337234);
  let c6 = vec3f(-5.435455855934631, 4.645852612178535, 26.3124352495832);
  return c0 + t * (c1 + t * (c2 + t * (c3 + t * (c4 + t * (c5 + t * c6)))));
}

fn coolwarm(t: f32) -> vec3f {
  let cold = vec3f(0.230, 0.299, 0.754);
  let mid = vec3f(0.92, 0.92, 0.92);
  let warm = vec3f(0.706, 0.016, 0.150);
  return select(mix(mid, warm, t * 2.0 - 1.0), mix(cold, mid, t * 2.0), t < 0.5);
}

fn sampleAt(i: u32, j: u32, k: u32) -> f32 {
  return state[i + NX * (k + NZ * j)][view.component];
}

// Height at which row j holds its value: v sits on the face below the cell,
// everything else at the cell centre.
fn node(j: u32) -> f32 {
  if (view.component == 1u) { return yFaces[j]; }
  return 0.5 * (yFaces[j] + yFaces[j + 1u]);
}

// The row at or below the height fraction t, and how far towards the next
// row the height lies. Beyond the first and last rows the value is held.
fn rowBlend(t: f32) -> vec2f {
  let y = mix(yFaces[0], yFaces[NY], clamp(t, 0.0, 1.0));
  var lo = 0u;
  var hi = NY;
  for (var s = 0u; s < 12u; s++) {
    if (hi - lo <= 1u) { break; }
    let mid = (lo + hi) / 2u;
    if (node(mid) <= y) { lo = mid; } else { hi = mid; }
  }
  if (lo >= NY - 1u) { return vec2f(f32(NY - 1u), 0.0); }
  let f = (y - node(lo)) / (node(lo + 1u) - node(lo));
  return vec2f(f32(lo), clamp(f, 0.0, 1.0));
}

// Catmull-Rom weights for the four points around a position a fraction f
// of the way from the second to the third.
fn cubic(f: f32) -> vec4f {
  let f2 = f * f;
  let f3 = f2 * f;
  return 0.5 * vec4f(-f3 + 2.0 * f2 - f, 3.0 * f3 - 5.0 * f2 + 2.0, -3.0 * f3 + 4.0 * f2 + f, f3 - f2);
}

fn wrap(i: i32, n: u32) -> u32 {
  let m = i32(n);
  return u32(((i % m) + m) % m);
}

// Interpolated value at the fractions (s, t) of the slice.
fn smoothValue(uv: vec2f) -> f32 {
  let horizontal = select(NX, NZ, view.plane == 2u);
  // Values sit at the centres of the cells.
  let a = uv.x * f32(horizontal) - 0.5;
  let a0 = i32(floor(a));
  let wa = cubic(a - floor(a));
  var total = 0.0;
  if (view.plane == 1u) {
    let j = min(view.index, NY - 1u);
    let b = uv.y * f32(NZ) - 0.5;
    let b0 = i32(floor(b));
    let wb = cubic(b - floor(b));
    for (var m = 0; m < 4; m++) {
      let k = wrap(b0 - 1 + m, NZ);
      var rowSum = 0.0;
      for (var n = 0; n < 4; n++) { rowSum += wa[n] * sampleAt(wrap(a0 - 1 + n, NX), j, k); }
      total += wb[m] * rowSum;
    }
    return total;
  }
  let blend = rowBlend(uv.y);
  let j0 = u32(blend.x);
  let j1 = min(j0 + 1u, NY - 1u);
  for (var n = 0; n < 4; n++) {
    let h = wrap(a0 - 1 + n, horizontal);
    var below = 0.0;
    var above = 0.0;
    if (view.plane == 0u) {
      let k = min(view.index, NZ - 1u);
      below = sampleAt(h, j0, k);
      above = sampleAt(h, j1, k);
    } else {
      let i = min(view.index, NX - 1u);
      below = sampleAt(i, j0, h);
      above = sampleAt(i, j1, h);
    }
    total += wa[n] * mix(below, above, blend.y);
  }
  return total;
}

fn cellValue(uv: vec2f) -> f32 {
  var i = 0u;
  var j = 0u;
  var k = 0u;
  let a = min(u32(uv.x * f32(NX)), NX - 1u);
  if (view.plane == 0u) {
    i = a; j = row(uv.y); k = min(view.index, NZ - 1u);
  } else if (view.plane == 1u) {
    i = a; j = min(view.index, NY - 1u); k = min(u32(uv.y * f32(NZ)), NZ - 1u);
  } else {
    i = min(view.index, NX - 1u); j = row(uv.y); k = min(u32(uv.x * f32(NZ)), NZ - 1u);
  }
  return sampleAt(i, j, k);
}

// Position across the channel in rows: a whole number on the face between
// two rows, and linear in height within a row.
fn rowCoordinate(t: f32) -> f32 {
  let j = row(t);
  let y = mix(yFaces[0], yFaces[NY], clamp(t, 0.0, 1.0));
  return f32(j) + (y - yFaces[j]) / (yFaces[j + 1u] - yFaces[j]);
}

// How much of a pixel is covered by the grid lines that fall on every
// n-th cell edge (n = every), at position g in cells. The lines are about a pixel
// wide, and fade out where they would be closer than a few pixels, as the
// thin rows next to a wall are.
fn gridLine(g: f32, every: f32) -> f32 {
  let s = g / every;
  let perPixel = max(fwidth(s), 1e-6);
  let pixels = abs(fract(s - 0.5) - 0.5) / perPixel;
  return (1.0 - smoothstep(0.5, 1.5, pixels)) * smoothstep(3.0, 6.0, 1.0 / perPixel);
}

@fragment
fn fs(in: VSOut) -> @location(0) vec4f {
  // A view that travels with the flow reads further along x, wrapping
  // around. The plane across the stream has no x to shift.
  var uv = in.uv;
  if (view.plane != 2u) { uv.x = fract(uv.x + view.shift); }
  // The grid, before anything that may return early: derivatives need it.
  let every = f32(max(view.grid, 1u));
  let across = uv.x * f32(select(NX, NZ, view.plane == 2u));
  var up = uv.y * f32(NZ);
  if (view.plane != 1u) { up = rowCoordinate(uv.y); }
  let grid = max(gridLine(across, every), gridLine(up, every)) * f32(min(view.grid, 1u));
  var value = 0.0;
  if (view.filtered != 0u) { value = smoothValue(uv); } else { value = cellValue(uv); }
  if (value != value) { return vec4f(1.0, 0.0, 1.0, 1.0); }
  let t = clamp((value - view.lo) / (view.hi - view.lo), 0.0, 1.0);
  let rgb = clamp(select(viridis(t), coolwarm(t), view.diverging != 0u), vec3f(0.0), vec3f(1.0));
  // Grid lines lighten dark colours and darken light ones.
  let ink = select(vec3f(0.0), vec3f(1.0), dot(rgb, vec3f(0.299, 0.587, 0.114)) < 0.5);
  return vec4f(mix(rgb, ink, 0.4 * grid), 1.0);
}
`;
}

/**
 * @param {GPUDevice} device
 * @param {Object} flow - result of createChannelFlow
 * @param {GPUTextureFormat} format - format of the canvas to draw to
 * @returns {{ draw(encoder, textureView, opts), destroy() }}
 */
export function createSliceView(device, flow, format) {
  const module = device.createShaderModule({ label: 'slice view', code: shader(flow) });
  const pipeline = device.createRenderPipeline({
    label: 'slice view',
    layout: 'auto',
    vertex: { module, entryPoint: 'vs' },
    fragment: { module, entryPoint: 'fs', targets: [{ format }] },
    primitive: { topology: 'triangle-list' },
  });
  const yFaces = device.createBuffer({
    size: (flow.Ny + 1) * 4,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  });
  device.queue.writeBuffer(yFaces, 0, Float32Array.from(flow.yFaces));

  // One uniform buffer and bind group per target, so several slices can be
  // drawn in one submission with different settings.
  const slots = new Map();
  const slot = (key) => {
    if (!slots.has(key)) {
      const uniform = device.createBuffer({
        size: 48,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
      });
      const bindGroup = device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: flow.state } },
          { binding: 1, resource: { buffer: yFaces } },
          { binding: 2, resource: { buffer: uniform } },
        ],
      });
      slots.set(key, { uniform, bindGroup });
    }
    return slots.get(key);
  };

  return {
    /**
     * @param {GPUCommandEncoder} encoder
     * @param {GPUTextureView} target
     * @param {Object} opts
     * @param {'xy'|'xz'|'zy'} opts.plane
     * @param {number} opts.index - cell index along the direction normal to the plane
     * @param {'u'|'v'|'w'|'p'} opts.component
     * @param {number} opts.lo, opts.hi - values mapped to the ends of the colour scale
     * @param {boolean} [opts.diverging]
     * @param {boolean} [opts.smooth=true] - interpolate between grid values
     * @param {number} [opts.shift] - fraction of the channel's length by
     *   which the view has moved downstream, for a view travelling with the flow
     * @param {number} [opts.grid] - draw the edges of every `grid`-th cell
     *   in both directions of the slice; 0 for none
     * @param {string} [opts.key] - identifies the target; defaults to the plane
     */
    draw(encoder, target, { plane, index, component, lo, hi, diverging = false, smooth = true, shift = 0, grid = 0, key = plane }) {
      const { uniform, bindGroup } = slot(key);
      const data = new ArrayBuffer(48);
      new Uint32Array(data, 0, 4).set([
        SLICE_PLANES[plane], index, SLICE_COMPONENTS[component], diverging ? 1 : 0,
      ]);
      new Float32Array(data, 16, 2).set([lo, hi]);
      new Uint32Array(data, 24, 1).set([smooth ? 1 : 0]);
      new Float32Array(data, 28, 1).set([shift]);
      new Uint32Array(data, 32, 1).set([Math.max(0, Math.round(grid))]);
      device.queue.writeBuffer(uniform, 0, data);
      const pass = encoder.beginRenderPass({
        colorAttachments: [{ view: target, loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 1] }],
      });
      pass.setPipeline(pipeline);
      pass.setBindGroup(0, bindGroup);
      pass.draw(3);
      pass.end();
    },
    destroy() {
      yFaces.destroy();
      for (const s of slots.values()) s.uniform.destroy();
    },
  };
}

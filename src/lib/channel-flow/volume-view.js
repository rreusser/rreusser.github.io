/**
 * Volume rendering of the vortices and low-speed streaks, as an alternative
 * to the triangles of marching cubes.
 *
 * Two steps per frame:
 *
 *  1. A compute pass copies the fields that `createQCriterion` has already
 *     computed into a 3D texture, one texel per cell, each divided by its
 *     current threshold: Q over the Q level, the velocity deficit over the
 *     streak level, and the streamwise velocity over the top of the colour
 *     scale. Half floats hold these comfortably, and the GPU interpolates
 *     them between cells for free.
 *  2. A fragment shader marches a ray through the channel for every pixel.
 *     Opacity rises steeply where a normalised field passes one, so what is
 *     drawn is close to the isosurface, but resolved per pixel with a soft
 *     edge, and with a faint haze where the field is weaker. Each sample
 *     that contributes is lit with the gradient of the field as its normal.
 *
 * The rows are unevenly spaced across the channel, so the height of a
 * sample is turned into a texture coordinate with a small lookup table.
 *
 * The view is blended over whatever the target already holds, which is
 * expected to be the lower wall of the channel. Rays stop at the wall, and
 * the translucent edges of the channel are composited along each ray at
 * their own depth.
 */

import { gridHeaderWGSL } from './wgsl-common.js';
import { COLOUR_STOPS, VIRIDIS_STOPS, colourScaleWGSL } from './colour-scale.js';

// Floats in the scene uniform: 48 before the colour scale.
const SCENE_FLOATS = 48 + 4 * COLOUR_STOPS;

const FORMAT = 'rgba16float';
const MAP_SIZE = 256;

function fillShader(cfg) {
  return /* wgsl */ `
${gridHeaderWGSL(cfg)}
struct Fill { hi: f32 }
@group(0) @binding(0) var<storage, read> q: array<vec2f>;
// Per row: (mean u, sum Q^2, sum u^2, 0)
@group(0) @binding(1) var<storage, read> rowStats: array<vec4f>;
// (Q level, streak level, rms Q, rms u')
@group(0) @binding(2) var<storage, read> levels: array<f32>;
@group(0) @binding(3) var<uniform> fill: Fill;
@group(0) @binding(4) var volume: texture_storage_3d<${FORMAT}, write>;
@compute @workgroup_size(${cfg.wg.join(', ')})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= NX || gid.y >= NZ || gid.z >= NY) { return; }
  let s = q[gid.x + NX * (gid.y + NZ * gid.z)];
  let vortex = clamp(s.x / max(levels[0], 1e-30), -8.0, 32.0);
  let streak = clamp((rowStats[gid.z].x - s.y) / max(levels[1], 1e-30), -8.0, 32.0);
  textureStore(volume, vec3u(gid.x, gid.z, gid.y), vec4f(vortex, streak, s.y / fill.hi, 1.0));
}
`;
}

const MARCH = /* wgsl */ `
struct Scene {
  inverse: mat4x4f,      // clip space to world
  eye: vec3f,
  steps: f32,
  light: vec3f,
  spacing: f32,          // a typical cell size, for gradients and opacity
  boxMin: vec3f,
  wallColour: f32,       // 1 to colour by wall distance
  boxMax: vec3f,
  showVortices: f32,
  tint: vec3f,
  showStreaks: f32,
  density: f32,          // scales the opacity of the vortices; 1 makes a structure opaque within a cell
  streakDensity: f32,    // the same for the streaks
  shift: f32,            // distance the view has travelled along the channel
  period: f32,           // length of the channel, which the box may hold several times over
  outline: vec4f,        // colour and opacity of the channel's edges
  contrast: vec4f,       // x: the power applied to the scalar the vortices are coloured by
  ramp: array<vec4f, ${COLOUR_STOPS}>,
}
@group(0) @binding(0) var<uniform> scene: Scene;
@group(0) @binding(1) var volume: texture_3d<f32>;
@group(0) @binding(2) var linear: sampler;
// Texture coordinate across the channel at ${MAP_SIZE} equally spaced heights.
@group(0) @binding(3) var<storage, read> heightMap: array<f32>;
// Depth of the opaque things already in the target, and of the channel's
// edges, which this shader draws itself.
@group(0) @binding(4) var sceneDepth: texture_depth_2d;
@group(0) @binding(5) var lineDepth: texture_depth_2d;

struct VSOut { @builtin(position) pos: vec4f, @location(0) ndc: vec2f }

@vertex
fn vs(@builtin(vertex_index) i: u32) -> VSOut {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2.0 - 1.0;
  return VSOut(vec4f(p, 0.0, 1.0), p);
}

${colourScaleWGSL('scene.ramp', 'scene.contrast.x')}

// (Q / level, deficit / level, u / top of scale) at a point in the channel.
fn field(p: vec3f) -> vec3f {
  let size = scene.boxMax - scene.boxMin;
  let t = clamp((p.y - scene.boxMin.y) / size.y, 0.0, 1.0) * ${MAP_SIZE - 1}.0;
  let n = min(u32(t), ${MAP_SIZE - 2}u);
  let v = mix(heightMap[n], heightMap[n + 1u], t - f32(n));
  // The texture repeats along x, so a shifted view simply reads further
  // along, and so does a box that holds copies of the channel on each side.
  let uvw = vec3f((p.x + scene.shift) / scene.period, v, (p.z - scene.boxMin.z) / size.z);
  return textureSampleLevel(volume, linear, uvw, 0.0).xyz;
}

// How strongly a normalised field absorbs: a faint haze from a quarter of
// the threshold, and a steep rise to full strength across the threshold.
const EDGE = 0.8;
const MAX_STEPS = 4096;
fn density(x: f32) -> f32 {
  return 0.03 * smoothstep(0.25, EDGE, x) + smoothstep(EDGE, 1.25, x);
}

fn noise(p: vec2f) -> f32 {
  return fract(52.9829189 * fract(dot(p, vec2f(0.06711056, 0.00583715))));
}

@fragment
fn fs(in: VSOut) -> @location(0) vec4f {
  let far = scene.inverse * vec4f(in.ndc, 1.0, 1.0);
  let dir = normalize(far.xyz / far.w - scene.eye);
  // Where the ray enters and leaves the channel.
  let inv = 1.0 / dir;
  let a = (scene.boxMin - scene.eye) * inv;
  let b = (scene.boxMax - scene.eye) * inv;
  let lo = min(a, b);
  let hi = max(a, b);
  let enter = max(max(lo.x, lo.y), max(lo.z, 0.0));
  var leave = min(hi.x, min(hi.y, hi.z));
  // Stop at anything opaque already drawn along this ray.
  let pixel = vec2i(in.pos.xy);
  let last = vec2i(textureDimensions(sceneDepth)) - 1;
  let wallDepth = textureLoad(sceneDepth, pixel, 0);
  var wallT = 1e30;
  if (wallDepth < 1.0) {
    let hit = scene.inverse * vec4f(in.ndc, wallDepth, 1.0);
    wallT = dot(hit.xyz / hit.w - scene.eye, dir);
    leave = min(leave, wallT);
  }
  // The edges of the channel are translucent, so they are composited here,
  // at their depth along the ray, with the volume in front of and behind
  // them. Their depth was drawn one pixel wide without antialiasing; a
  // small weighted window turns it into a soft line.
  var cover = 0.0;
  var nearest = 1.0;
  for (var dy = -1; dy <= 1; dy++) {
    for (var dx = -1; dx <= 1; dx++) {
      let d = textureLoad(lineDepth, clamp(pixel + vec2i(dx, dy), vec2i(0), last), 0);
      if (d < 1.0) {
        cover += f32((2 - abs(dx)) * (2 - abs(dy))) / 16.0;
        nearest = min(nearest, d);
      }
    }
  }
  cover = min(1.0, 2.0 * cover) * scene.outline.a;
  var lineT = 1e30;
  if (cover > 0.0) {
    let hit = scene.inverse * vec4f(in.ndc, nearest, 1.0);
    lineT = dot(hit.xyz / hit.w - scene.eye, dir);
    // Hidden by the wall, unless it runs along the wall's own edge.
    if (lineT > wallT + 0.02) { cover = 0.0; }
  }

  let ds = length(scene.boxMax - scene.boxMin) / scene.steps;
  // Full density becomes opaque within about a cell.
  let strength = 3.0 / scene.spacing;
  let h = scene.spacing;
  let l = normalize(scene.light);
  var colour = vec3f(0.0);
  var transmittance = 1.0;
  // Start each ray at a different offset, which trades banding in the haze
  // for grain.
  var t = enter + ds * noise(in.pos.xy);
  // A structure that is cut by the boundary of the channel shows its cross
  // section there. A ray that enters through that face starts inside the
  // structure, so there is no surface for it to find: left alone, its first
  // samples would fall at depths set by the random offset and be lit with
  // the gradient of the field inside, which has nothing to do with the
  // face, and the cut would show a pattern of both. Such a ray starts on
  // the face itself, and its first samples are lit as the flat face.
  var faceNormal = vec3f(0.0);
  var faceEnd = -1.0;
  if (enter > 0.0 && leave > enter) {
    let start = enter + 0.01 * ds;
    let f0 = field(scene.eye + start * dir);
    if (max(f0.x * scene.showVortices, f0.y * scene.showStreaks) >= EDGE) {
      if (lo.x >= lo.y && lo.x >= lo.z) { faceNormal = vec3f(-sign(dir.x), 0.0, 0.0); }
      else if (lo.y >= lo.z) { faceNormal = vec3f(0.0, -sign(dir.y), 0.0); }
      else { faceNormal = vec3f(0.0, 0.0, -sign(dir.z)); }
      t = start;
      faceEnd = start + 2.0 * h;
    }
  }
  var previous = 0.0;
  var previousT = t;
  var refinements = 0;
  var lineDone = cover <= 0.0;
  for (var n = 0; n < MAX_STEPS; n++) {
    if (t >= leave || transmittance < 0.01) { break; }
    if (!lineDone && t >= lineT) {
      colour += transmittance * cover * scene.outline.rgb;
      transmittance *= 1.0 - cover;
      lineDone = true;
    }
    var p = scene.eye + t * dir;
    var f = field(p);
    // Where the ray passes into the steep part of the opacity ramp, find
    // the crossing by bisection and continue from there. The samples that
    // build up a structure's surface then sit at the same depths below it
    // for every pixel, whatever offset the ray started with; without this
    // the offsets show as a dither pattern on the surface.
    let level = max(f.x * scene.showVortices, f.y * scene.showStreaks);
    if (level >= EDGE && previous < EDGE && n > 0 && refinements < 8) {
      var outside = previousT;
      var inside = t;
      for (var m = 0; m < 5; m++) {
        let mid = 0.5 * (outside + inside);
        let g = field(scene.eye + mid * dir);
        if (max(g.x * scene.showVortices, g.y * scene.showStreaks) >= EDGE) { inside = mid; } else { outside = mid; }
      }
      t = inside;
      p = scene.eye + t * dir;
      f = field(p);
      refinements++;
    }
    previous = max(f.x * scene.showVortices, f.y * scene.showStreaks);
    previousT = t;
    let dv = density(f.x) * scene.showVortices * scene.density;
    let dk = density(f.y) * scene.showStreaks * scene.streakDensity;
    let total = dv + dk;
    if (total > 0.0005) {
      // The fields grow towards the inside of a structure, so the outward
      // normal is minus the gradient of whichever one dominates here.
      let gx = field(p + vec3f(h, 0.0, 0.0)) - field(p - vec3f(h, 0.0, 0.0));
      let gy = field(p + vec3f(0.0, h, 0.0)) - field(p - vec3f(0.0, h, 0.0));
      let gz = field(p + vec3f(0.0, 0.0, h)) - field(p - vec3f(0.0, 0.0, h));
      let vortex = dv >= dk;
      var normal = -select(vec3f(gx.y, gy.y, gz.y), vec3f(gx.x, gy.x, gz.x), vortex);
      let len = length(normal);
      normal = select(-dir, normal / max(len, 1e-20), len > 0.0);
      if (t < faceEnd) { normal = faceNormal; }
      if (dot(normal, dir) > 0.0) { normal = -normal; }

      let size = scene.boxMax - scene.boxMin;
      let wall = 2.0 * min(p.y - scene.boxMin.y, scene.boxMax.y - p.y) / size.y;
      let scalar = clamp(select(f.z, wall, scene.wallColour > 0.5), 0.0, 1.0);
      let vortexColour = colourScale(scalar);
      let base = (dv * vortexColour + dk * scene.tint) / total;
      let diffuse = max(dot(normal, l), 0.0);
      let ambient = 0.5 + 0.5 * normal.y;
      let spec = pow(max(dot(normal, normalize(l - dir)), 0.0), 40.0);
      let lit = base * (0.25 + 0.2 * ambient + 0.65 * diffuse) + vec3f(0.18 * spec);

      let alpha = 1.0 - exp(-total * strength * ds);
      colour += transmittance * alpha * lit;
      transmittance *= 1.0 - alpha;
    }
    t += ds;
  }
  // An edge beyond the last sample, or on a ray that misses the channel.
  if (!lineDone) {
    colour += transmittance * cover * scene.outline.rgb;
    transmittance *= 1.0 - cover;
  }
  // Premultiplied, for blending over the target.
  return vec4f(colour, 1.0 - transmittance);
}
`;

// Inverse of a column-major 4x4 matrix.
function invert(m) {
  const out = new Float32Array(16);
  const [a00, a01, a02, a03, a10, a11, a12, a13, a20, a21, a22, a23, a30, a31, a32, a33] = m;
  const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10;
  const b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11;
  const b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30;
  const b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31;
  const b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  const det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  const d = 1 / det;
  out[0] = (a11 * b11 - a12 * b10 + a13 * b09) * d;
  out[1] = (a02 * b10 - a01 * b11 - a03 * b09) * d;
  out[2] = (a31 * b05 - a32 * b04 + a33 * b03) * d;
  out[3] = (a22 * b04 - a21 * b05 - a23 * b03) * d;
  out[4] = (a12 * b08 - a10 * b11 - a13 * b07) * d;
  out[5] = (a00 * b11 - a02 * b08 + a03 * b07) * d;
  out[6] = (a32 * b02 - a30 * b05 - a33 * b01) * d;
  out[7] = (a20 * b05 - a22 * b02 + a23 * b01) * d;
  out[8] = (a10 * b10 - a11 * b08 + a13 * b06) * d;
  out[9] = (a01 * b08 - a00 * b10 - a03 * b06) * d;
  out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * d;
  out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * d;
  out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * d;
  out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * d;
  out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * d;
  out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * d;
  return out;
}

/**
 * @param {GPUDevice} device
 * @param {Object} flow - result of createChannelFlow
 * @param {Object} surface - result of createQCriterion, whose `buffers` this reads
 * @param {GPUTextureFormat} format - format of the target
 */
export function createVolumeView(device, flow, surface, format) {
  const { Nx, Ny, Nz, yFaces, yCenters } = flow;
  const cfg = flow.config;
  const y0 = yFaces[0];
  const y1 = yFaces[Ny];

  // The texture is created when the view is first used, so that a page
  // drawing triangles instead never allocates it.
  let volume = null;
  let volumeView = null;
  let fillBind = null;
  const ensureVolume = () => {
    if (volume) return;
    volume = device.createTexture({
      label: 'vortex volume',
      dimension: '3d',
      size: [Nx, Ny, Nz],
      format: FORMAT,
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING,
    });
    volumeView = volume.createView();
    const { q, rowStats, levels } = surface.buffers;
    fillBind = device.createBindGroup({
      layout: fillPipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: q } },
        { binding: 1, resource: { buffer: rowStats } },
        { binding: 2, resource: { buffer: levels } },
        { binding: 3, resource: { buffer: fillUniform } },
        { binding: 4, resource: volumeView },
      ],
    });
  };
  // Periodic along the channel and across the span, held at the walls.
  const sampler = device.createSampler({
    magFilter: 'linear',
    minFilter: 'linear',
    addressModeU: 'repeat',
    addressModeV: 'clamp-to-edge',
    addressModeW: 'repeat',
  });

  // Texture coordinate of each height: rows hold their values at the cell
  // centres, so a height between two centres falls between two texels.
  const map = new Float32Array(MAP_SIZE);
  for (let n = 0, j = 0; n < MAP_SIZE; n++) {
    const y = y0 + ((y1 - y0) * n) / (MAP_SIZE - 1);
    while (j < Ny - 2 && yCenters[j + 1] < y) j++;
    const fraction = Ny > 1 ? (y - yCenters[j]) / (yCenters[j + 1] - yCenters[j]) : 0;
    map[n] = (j + Math.min(1, Math.max(0, fraction)) + 0.5) / Ny;
  }
  const heightMap = device.createBuffer({ label: 'volume height map', size: map.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
  device.queue.writeBuffer(heightMap, 0, map);
  const fillUniform = device.createBuffer({ label: 'volume fill', size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  const scene = device.createBuffer({ label: 'volume scene', size: 4 * SCENE_FLOATS, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });

  const fillModule = device.createShaderModule({ label: 'volume fill', code: fillShader(cfg) });
  const fillPipeline = device.createComputePipeline({
    label: 'volume fill',
    layout: 'auto',
    compute: { module: fillModule, entryPoint: 'main' },
  });
  const wg = cfg.wg;
  const grid = [Math.ceil(Nx / wg[0]), Math.ceil(Nz / wg[1]), Math.ceil(Ny / wg[2])];

  const marchModule = device.createShaderModule({ label: 'volume march', code: MARCH });
  const marchPipeline = device.createRenderPipeline({
    label: 'volume march',
    layout: 'auto',
    vertex: { module: marchModule, entryPoint: 'vs' },
    fragment: {
      module: marchModule,
      entryPoint: 'fs',
      targets: [{
        format,
        blend: {
          color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
          alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
        },
      }],
    },
    primitive: { topology: 'triangle-list' },
  });
  // Rebuilt when the depth view changes, which it does when the target is resized.
  let marchBind = null;
  let boundDepth = null;
  const bindFor = (depth) => {
    ensureVolume();
    if (depth.wall !== boundDepth) {
      boundDepth = depth.wall;
      marchBind = device.createBindGroup({
        layout: marchPipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: scene } },
          { binding: 1, resource: volumeView },
          { binding: 2, resource: sampler },
          { binding: 3, resource: { buffer: heightMap } },
          { binding: 4, resource: depth.wall },
          { binding: 5, resource: depth.lines },
        ],
      });
    }
    return marchBind;
  };

  const spacing = Math.min(flow.dx, flow.dz, (y1 - y0) / Ny);

  return {
    get bytes() { return (volume ? Nx * Ny * Nz * 8 : 0) + heightMap.size + fillUniform.size + scene.size; },

    /**
     * Encode the copy of the current fields into the volume. Call after
     * `surface.extract`, which computes them and their thresholds; it need
     * not march (`march: false`).
     *
     * @param {number} hi - streamwise velocity at the top of the colour scale
     */
    update(encoder, { hi }) {
      ensureVolume();
      device.queue.writeBuffer(fillUniform, 0, new Float32Array([hi, 0, 0, 0]));
      const pass = encoder.beginComputePass({ label: 'volume fill' });
      pass.setPipeline(fillPipeline);
      pass.setBindGroup(0, fillBind);
      pass.dispatchWorkgroups(...grid);
      pass.end();
    },

    /**
     * Encode the ray march, blended over the contents of `target`.
     *
     * @param {GPUCommandEncoder} encoder
     * @param {GPUTextureView} target
     * @param {Object} view
     * @param {{ wall, lines }} view.depth - depths of the lower wall and of
     *   the channel's edges, of the same size as the target, as
     *   `drawBoxDepth` of the isosurface view returns them
     * @param {number} [view.outline] - opacity of the channel's edges, which
     *   this view draws itself so that the volume can pass in front of and
     *   behind them
     * @param {number[]} [view.outlineColour] - RGB in [0, 1]
     * @param {number} [view.shift] - distance the view has travelled along
     *   the channel with the flow
     * @param {number} [view.repeat] - copies of the channel drawn upstream
     *   and downstream of it. The rays cross one wider box and the texture
     *   repeats, so the cost grows only with the length of the rays
     * @param {Float32Array} view.projView - column-major, depth in [0, 1]
     * @param {ArrayLike<number>} view.eye
     * @param {'velocity' | 'wall'} [view.colourBy]
     * @param {boolean} [view.vortices], [view.streaks] - which fields to draw
     * @param {number[]} [view.streakColour] - RGB in [0, 1]
     * @param {Float32Array} [view.colourScale] - the vortices' colour scale, from
     *   `colourStops`; viridis by default
     * @param {number} [view.contrast] - power applied to the scalar the
     *   vortices are coloured by before it is looked up in the scale
     * @param {number} [view.quality] - samples per cell along a ray. Below
     *   about one, a structure a cell or two thick is stepped over or caught
     *   by a single sample, which shows as bands and broken edges
     * @param {number} [view.density] - scales the opacity of the vortices.
     *   At 1 a structure is opaque within about a cell; lower values let the
     *   eye pass through
     * @param {number} [view.streakDensity] - the same for the streaks; by
     *   default equal to `density`
     * @param {number} [view.steps] - samples along the diagonal of the
     *   channel, overriding `quality`
     */
    draw(encoder, target, {
      depth, projView, eye,
      colourBy = 'velocity', vortices = true, streaks = false, streakColour = [0.86, 0.5, 0.3],
      colourScale = VIRIDIS_STOPS, contrast = 1,
      quality = 1, steps = null, density = 1, streakDensity = density,
      outline = 0, outlineColour = [0.75, 0.78, 0.82], shift = 0, repeat = 0,
    }) {
      const copies = Math.max(0, Math.round(repeat));
      const diagonal = Math.hypot((2 * copies + 1) * flow.Lx, y1 - y0, flow.Lz);
      const count = Math.max(32, Math.min(4096, Math.round(steps ?? (quality * diagonal) / spacing)));
      const data = new Float32Array(SCENE_FLOATS);
      data[44] = contrast;
      data.set(colourScale, 48);
      data[36] = density;
      data[37] = streakDensity;
      data[38] = shift;
      data[39] = flow.Lx;
      data.set([...outlineColour.slice(0, 3), Math.min(1, Math.max(0, Number(outline)))], 40);
      data.set(invert(projView), 0);
      data.set([eye[0], eye[1], eye[2], count], 16);
      // The same light as the isosurface view.
      data.set([eye[0] - 0.5 * flow.Lx, Math.abs(eye[1]) + 2, eye[2] - 0.5 * flow.Lz, spacing], 20);
      data.set([-copies * flow.Lx, y0, 0, colourBy === 'wall' ? 1 : 0], 24);
      data.set([(copies + 1) * flow.Lx, y1, flow.Lz, vortices ? 1 : 0], 28);
      data.set([...streakColour.slice(0, 3), streaks ? 1 : 0], 32);
      device.queue.writeBuffer(scene, 0, data);
      const pass = encoder.beginRenderPass({
        colorAttachments: [{ view: target, loadOp: 'load', storeOp: 'store' }],
      });
      pass.setPipeline(marchPipeline);
      pass.setBindGroup(0, bindFor(depth));
      pass.draw(3);
      pass.end();
    },

    destroy() {
      if (volume) volume.destroy();
      heightMap.destroy();
      fillUniform.destroy();
      scene.destroy();
    },
  };
}

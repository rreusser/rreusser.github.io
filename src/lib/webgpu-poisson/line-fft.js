/**
 * Batched 1D FFTs along lines of a 3D array stored in a flat storage buffer.
 *
 * Each workgroup owns one line: it gathers the line into workgroup memory,
 * runs every radix-2 butterfly stage there, and writes the line back once.
 * Global memory is therefore touched exactly once for reading and once for
 * writing per transform, regardless of line length, and a strided line (one
 * that is not contiguous in memory) costs no transpose pass.
 *
 * All dimensions are baked into the generated WGSL as constants, so the
 * shaders need no uniform buffers and nothing is allocated per solve.
 *
 * Three kinds of transform are generated:
 *
 *  - `r2c`: real line of length N -> half spectrum of N/2+1 complex modes,
 *    computed with a complex FFT of length N/2 (even samples in the real
 *    part, odd samples in the imaginary part, then an untangling step).
 *  - `c2c`: complex line of length N, in place, with an arbitrary stride.
 *  - `c2r`: the inverse of `r2c`.
 *
 * Forward transforms are unnormalised. The `c2r` shader multiplies by a
 * caller-supplied scale so that one constant covers the whole round trip.
 */

function isPow2(n) {
  return Number.isInteger(n) && n >= 1 && (n & (n - 1)) === 0;
}

/**
 * Table of exp(-2 pi i q / period) for q in [0, count), as interleaved f32
 * (re, im). Evaluated in double precision so that the shader never calls
 * sin/cos, whose single-precision accuracy differs between GPU vendors.
 */
export function makeTwiddles(period, count) {
  const out = new Float32Array(2 * count);
  for (let q = 0; q < count; q++) {
    const a = (-2 * Math.PI * q) / period;
    out[2 * q] = Math.cos(a);
    out[2 * q + 1] = Math.sin(a);
  }
  return out;
}

/**
 * Pick the workgroup size for an FFT of length n: as many invocations as the
 * line has elements, capped by `maxInvocations`. When the line is longer than
 * the workgroup, each invocation handles n / W elements per stage.
 */
function workgroupFor(n, maxInvocations) {
  let W = 1;
  while (W * 2 <= Math.min(n, maxInvocations)) W *= 2;
  return { W, E: n / W };
}

/**
 * WGSL for all butterfly stages of a length-n transform held in the
 * workgroup arrays `wa` / `wb`. Stage s reads one and writes the other, so a
 * single barrier per stage suffices. Returns the code and the name of the
 * array holding the result.
 *
 * `twStride` maps a butterfly index onto the twiddle table: the table holds
 * exp(-2 pi i q / period) and stage s needs exp(-+2 pi i k / m), i.e. entry
 * k * (period / m).
 */
function butterflyStages({ n, W, E, period, inverse }) {
  const L = Math.log2(n);
  let code = '';
  for (let s = 0; s < L; s++) {
    const half = 1 << s;
    const m = half * 2;
    const src = s % 2 === 0 ? 'wa' : 'wb';
    const dst = s % 2 === 0 ? 'wb' : 'wa';
    code += `
  // stage ${s}: groups of ${m}
  for (var e = 0u; e < ${E}u; e++) {
    let j = lid + e * ${W}u;
    let k = j & ${half - 1}u;
    let lo = j & ${(~half) >>> 0}u;
    let t = tw[k * ${period / m}u];
    let a = ${src}[lo];
    let b = cmul(${inverse ? 'vec2f(t.x, -t.y)' : 't'}, ${src}[lo + ${half}u]);
    ${dst}[j] = select(a + b, a - b, (j & ${half}u) != 0u);
  }
  workgroupBarrier();
`;
  }
  return { code, result: L % 2 === 0 ? 'wa' : 'wb' };
}

const COMMON = /* wgsl */ `
fn cmul(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}
fn conj(a: vec2f) -> vec2f { return vec2f(a.x, -a.y); }
`;

function workgroupArrays(n) {
  return `
var<workgroup> wa: array<vec2f, ${n}>;
var<workgroup> wb: array<vec2f, ${n}>;
`;
}

/**
 * Where a complex field lives inside a storage buffer declared as
 * array<vec2f>. A buffer may interleave several fields per site: field
 * `offset` of `stride` fields per site is at element offset + stride * site.
 * The default is a buffer holding one field.
 */
const ONE_FIELD = { stride: 1, offset: 0 };
const element = (field, site) =>
  field.stride === 1 && field.offset === 0 ? site : `${field.offset}u + ${field.stride}u * (${site})`;

/**
 * Real-to-complex transform along contiguous lines.
 *
 * Input:  by default array<f32>, line l occupying [l * N, (l + 1) * N).
 * Output: array<vec2f> field, line l occupying sites [l * (N/2+1), ...).
 * Line index: workgroup_id.x + linesX * workgroup_id.y.
 * Twiddles: makeTwiddles(N, N/2 + 1).
 *
 * `source` replaces the input by an arbitrary expression, which lets a
 * product or a difference be formed as it is loaded instead of in a pass of
 * its own. It is { declarations, value }: WGSL declaring whatever bindings
 * the expression reads (binding 0 and any from 3 up; 1 and 2 are the output
 * and the twiddles), and an expression for the sample at position `i` along
 * the line, on line (`a`, `b`) = workgroup_id.xy, all u32.
 *
 * @param {Object} [opts.dst] - { stride, offset } of the output field
 * @param {number} [opts.outModes] - store only this many modes per line,
 *   lines then occupying [l * outModes, ...). The default is all N/2+1.
 */
export function generateR2C({ N, linesX, maxInvocations = 256, source = null, dst = ONE_FIELD, outModes = null }) {
  if (!isPow2(N) || N < 4) throw new Error(`r2c length must be a power of two >= 4, got ${N}`);
  const H = N / 2;
  const M = H + 1;
  const L = Math.log2(H);
  const { W, E } = workgroupFor(H, maxInvocations);
  const stages = butterflyStages({ n: H, W, E, period: N, inverse: false });
  const declarations = source
    ? source.declarations
    : '@group(0) @binding(0) var<storage, read> src: array<f32>;';
  const value = source ? source.value : `src[(a + ${linesX}u * b) * ${N}u + i]`;
  const stored = outModes ?? M;
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// r2c, N = ${N} (complex FFT of length ${H}), ${W} invocations x ${E} elements
${COMMON}
${declarations}
@group(0) @binding(1) var<storage, read_write> dst: array<vec2f>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
${workgroupArrays(H)}
fn load(i: u32, a: u32, b: u32) -> f32 {
  return ${value};
}

@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let line = wid.x + ${linesX}u * wid.y;
  let outBase = line * ${stored}u;

  // Pack even samples into the real part and odd samples into the imaginary
  // part, in bit-reversed order.
  for (var e = 0u; e < ${E}u; e++) {
    let j = lid + e * ${W}u;
    let r = ${L === 0 ? '0u' : `reverseBits(j) >> ${32 - L}u`};
    wa[j] = vec2f(load(2u * r, wid.x, wid.y), load(2u * r + 1u, wid.x, wid.y));
  }
  workgroupBarrier();
${stages.code}
  // Untangle: X[k] = (Z[k] + conj(Z[H-k])) / 2 - i w^k (Z[k] - conj(Z[H-k])) / 2
  for (var e = 0u; e < ${E}u; e++) {
    let k = lid + e * ${W}u;
    let z = ${stages.result}[k];
    let zr = ${stages.result}[(${H}u - k) & ${H - 1}u];
    let zc = vec2f(zr.x, -zr.y);
    let d = cmul(tw[k], z - zc);
    ${stored < H ? `if (k < ${stored}u) {` : '{'}
      dst[${element(dst, 'outBase + k')}] = 0.5 * (z + zc + vec2f(d.y, -d.x));
    }
    ${stored > H ? `if (k == 0u) {
      dst[${element(dst, `outBase + ${H}u`)}] = vec2f(z.x - z.y, 0.0);
    }` : ''}
  }
}
`,
  };
}

/**
 * Complex-to-real inverse of `generateR2C`. Output is multiplied by `scale`
 * (the unscaled round trip r2c -> c2r gains a factor N/2).
 *
 * @param {Object} [opts.src] - { stride, offset } of the input field
 * @param {Object} [opts.dst] - { stride, offset } of the output inside an
 *   array<f32>, so one component of an interleaved real field can be written
 * @param {number} [opts.keptModes] - modes at and above this index are taken
 *   as zero without being read, for spectra truncated to remove aliasing
 * @param {number} [opts.inModes] - the input holds only this many modes per
 *   line, lines occupying [l * inModes, ...); the rest are taken as zero
 */
export function generateC2R({ N, linesX, scale, maxInvocations = 256, src = ONE_FIELD, dst = ONE_FIELD, keptModes = null, inModes = null }) {
  if (!isPow2(N) || N < 4) throw new Error(`c2r length must be a power of two >= 4, got ${N}`);
  const H = N / 2;
  const M = H + 1;
  const L = Math.log2(H);
  const { W, E } = workgroupFor(H, maxInvocations);
  const stages = butterflyStages({ n: H, W, E, period: N, inverse: true });
  const stored = inModes ?? M;
  const kept = Math.min(keptModes ?? M, stored);
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// c2r, N = ${N} (complex FFT of length ${H}), ${W} invocations x ${E} elements
${COMMON}
@group(0) @binding(0) var<storage, read> src: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> dst: array<f32>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
${workgroupArrays(H)}
fn mode(base: u32, k: u32) -> vec2f {
  if (k >= ${kept}u) { return vec2f(0.0); }
  return src[${element(src, 'base + k')}];
}

@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let line = wid.x + ${linesX}u * wid.y;
  let inBase = line * ${stored}u;
  let outBase = line * ${N}u;

  // Tangle: Z[k] = (X[k] + conj(X[H-k])) / 2 + i conj(w^k) (X[k] - conj(X[H-k])) / 2
  for (var e = 0u; e < ${E}u; e++) {
    let j = lid + e * ${W}u;
    let k = ${L === 0 ? '0u' : `reverseBits(j) >> ${32 - L}u`};
    let x = mode(inBase, k);
    let xr = mode(inBase, ${H}u - k);
    let xc = vec2f(xr.x, -xr.y);
    let t = tw[k];
    let d = cmul(vec2f(t.x, -t.y), x - xc);
    wa[j] = 0.5 * (x + xc + vec2f(-d.y, d.x));
  }
  workgroupBarrier();
${stages.code}
  for (var e = 0u; e < ${E}u; e++) {
    let n = lid + e * ${W}u;
    let z = ${stages.result}[n] * ${scale.toExponential(9)};
    dst[${element(dst, 'outBase + 2u * n')}] = z.x;
    dst[${element(dst, 'outBase + 2u * n + 1u')}] = z.y;
  }
}
`,
  };
}

/**
 * Complex transform along strided lines.
 *
 * Sample n of line (a, b) = (workgroup_id.x, workgroup_id.y) is at site
 * a + lineStrideY * b + stride * n. Twiddles: makeTwiddles(N, N/2).
 *
 * By default the transform is in place on binding 0. Every sample of a line
 * is read into workgroup memory before any is written back, and lines are
 * disjoint, so that is safe. With `dst` given, the result goes to a second
 * buffer on binding 2 instead and the input is left alone.
 *
 * A spectrum truncated to the modes |n| <= kept can be stored without the
 * modes that are dropped: the 2 kept + 1 survivors in the order 0 .. kept,
 * then -kept .. -1. `truncate: { kept, on }` says that one side of the
 * transform is stored that way, which needs `dst`:
 *
 *  - `on: 'output'` writes only the surviving modes of the result, packed.
 *  - `on: 'input'` reads a packed spectrum and takes the other modes as zero.
 *
 * The packed side has its own geometry. For `on: 'output'` it is
 * `dstStride` and `dstLineStrideY`; for `on: 'input'` it is `stride` and
 * `lineStrideY`, and `dstStride` and `dstLineStrideY` describe the full
 * output.
 *
 * @param {Object} [opts.src] - { stride, offset } of the input field
 * @param {Object} [opts.dst] - { stride, offset } of a separate output field
 * @param {number} [opts.dstStride], [opts.dstLineStrideY] - geometry of the
 *   output when it differs from that of the input
 */
export function generateC2C({
  N, stride, lineStrideY, inverse, maxInvocations = 256, src = ONE_FIELD, dst = null,
  truncate = null, dstStride = stride, dstLineStrideY = lineStrideY,
}) {
  if (!isPow2(N) || N < 2) throw new Error(`c2c length must be a power of two >= 2, got ${N}`);
  if (truncate && !dst) throw new Error('c2c: a truncated transform needs a separate output');
  const L = Math.log2(N);
  const { W, E } = workgroupFor(N, maxInvocations);
  const stages = butterflyStages({ n: N, W, E, period: N, inverse });
  const out = dst ?? src;
  // Mode n of a packed spectrum, or nothing if it was dropped.
  const kept = truncate ? truncate.kept : 0;
  const isKept = (n) => `(${n} <= ${kept}u || ${n} >= ${N - kept}u)`;
  const packed = (n) => `select(${n} - ${N - (2 * kept + 1)}u, ${n}, ${n} <= ${kept}u)`;
  const mode = `reverseBits(j) >> ${32 - L}u`;
  const read = truncate && truncate.on === 'input'
    ? `let n = ${mode};
    var value = vec2f(0.0);
    if ${isKept('n')} { value = data[${element(src, `base + ${stride}u * ${packed('n')}`)}]; }
    wa[j] = value;`
    : `wa[j] = data[${element(src, `base + ${stride}u * (${mode})`)}];`;
  const target = dst ? 'result' : 'data';
  const write = truncate && truncate.on === 'output'
    ? `if ${isKept('j')} { ${target}[${element(out, `outBase + ${dstStride}u * ${packed('j')}`)}] = ${stages.result}[j]; }`
    : `${target}[${element(out, `outBase + ${dstStride}u * j`)}] = ${stages.result}[j];`;
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// c2c ${inverse ? 'inverse' : 'forward'}, N = ${N}, stride ${stride}, ${W} invocations x ${E} elements
${COMMON}
@group(0) @binding(0) var<storage, ${dst ? 'read' : 'read_write'}> data: array<vec2f>;
@group(0) @binding(1) var<storage, read> tw: array<vec2f>;
${dst ? '@group(0) @binding(2) var<storage, read_write> result: array<vec2f>;' : ''}
${workgroupArrays(N)}
@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let base = wid.x + ${lineStrideY}u * wid.y;
  let outBase = wid.x + ${dstLineStrideY}u * wid.y;
  for (var e = 0u; e < ${E}u; e++) {
    let j = lid + e * ${W}u;
    ${read}
  }
  workgroupBarrier();
${stages.code}
  for (var e = 0u; e < ${E}u; e++) {
    let j = lid + e * ${W}u;
    ${write}
  }
}
`,
  };
}

/** Bytes of workgroup storage a length-n transform needs (two vec2f arrays). */
export function workgroupStorageBytes(n) {
  return 2 * n * 8;
}

/*
 * Batched transforms: several fields per line in one pass.
 *
 * A pass over a large buffer costs about as much as reading or writing the
 * whole of it once, however little of each cache line is used: on the GPUs
 * measured, a transform's arithmetic is a small part of its time and the
 * memory it sweeps is the rest. So when several fields share a buffer, or
 * are all derived from the same input, they should be transformed together.
 * The generators below do that. Each workgroup still owns one line, and
 * holds `fields` transforms of it in workgroup memory at once.
 *
 * To make room, the butterflies run in place: one invocation owns the
 * elements it combines for as long as it works on them, so a single array
 * per field suffices where the generators above use two. Storage is fields * n * 8 bytes for
 * transforms of complex length n.
 *
 * Fields are interleaved per site: field f of `fields` is at element
 * offset + f + stride * site of an array<vec2f>, with stride >= fields.
 *
 * `rowOffset: { binding, on }` adds a uniform holding a row number that is
 * added to workgroup_id.y on the source ('src') or the destination ('dst')
 * side. A large array can then be transformed a few rows at a time through
 * a small intermediate buffer, with one bind group per group of rows.
 */

// The most butterfly stages run between two barriers; see `inPlaceStages`.
const FUSED_STAGES = 2;

function batchedThreads(n, maxInvocations) {
  // Enough invocations for one butterfly each. Fused stages need fewer, and
  // leave the rest idle, but loading and storing the line use them all.
  let W = 1;
  while (W * 2 <= Math.min(Math.max(n / 2, 1), maxInvocations)) W *= 2;
  return { W, elements: n / W };
}

/**
 * WGSL for every butterfly stage of `fields` transforms of length n held in
 * the workgroup array `w`, field f at [f * n, (f + 1) * n).
 *
 * Up to `fuse` consecutive stages run without a barrier between them. Over
 * g stages starting at stage s, the elements lo + q * 2^s, q = 0 .. 2^g - 1,
 * only exchange values with each other, so one invocation can take such a
 * block through all g stages in registers and touch workgroup memory once
 * on the way in and once on the way out. The arithmetic is exactly that of
 * the separate stages.
 */
function inPlaceStages({ n, W, period, inverse, fields, fuse }) {
  const L = Math.log2(n);
  let code = '';
  for (let s = 0; s < L; ) {
    const g = Math.min(fuse, L - s);
    const h = 1 << s;
    const size = 1 << g;
    const twiddles = [];
    const body = [];
    for (let t = 0; t < g; t++) {
      const half = 1 << t; // in units of h
      // Twiddle of the element r * h above the start of its group of stage s + t.
      for (let r = 0; r < half; r++) {
        const index = r === 0 ? 'k' : `(k + ${r * h}u)`;
        twiddles.push(`let t${t}_${r} = ${inverse ? 'conj' : ''}(tw[${index} * ${period / (2 * h * half)}u]);`);
      }
      for (let q = 0; q < size; q++) {
        if (q & half) continue;
        body.push(`{ let b = cmul(t${t}_${q & (half - 1)}, x${q + half}); x${q + half} = x${q} - b; x${q} = x${q} + b; }`);
      }
    }
    const xs = Array.from({ length: size }, (_, q) => q);
    code += `
  // stages ${s} to ${s + g - 1}
  for (var e = 0u; e < ${Math.ceil(n / size / W)}u; e++) {
    let p = lid + e * ${W}u;
    if (p >= ${n / size}u) { break; }
    let k = p & ${h - 1}u;
    let lo = ((p >> ${s}u) << ${s + g}u) | k;
    ${twiddles.join('\n    ')}
    for (var f = 0u; f < ${fields}u; f++) {
      let o = f * ${n}u + lo;
      ${xs.map((q) => `var x${q} = w[o${q ? ` + ${q * h}u` : ''}];`).join(' ')}
      ${body.join('\n      ')}
      ${xs.map((q) => `w[o${q ? ` + ${q * h}u` : ''}] = x${q};`).join(' ')}
    }
  }
  workgroupBarrier();
`;
    s += g;
  }
  return code;
}

const rowOffsetDeclaration = (rowOffset) =>
  rowOffset ? `@group(0) @binding(${rowOffset.binding}) var<uniform> chunk: vec4u;` : '';
const rowOn = (rowOffset, side) => (rowOffset && rowOffset.on === side ? '(wid.y + chunk.x)' : 'wid.y');
const batchedElement = (field, site, f) => `${field.offset}u + ${f} + ${field.stride}u * (${site})`;

/** Bytes of workgroup storage a batched transform of complex length n needs. */
export function batchedStorageBytes(n, fields) {
  return fields * n * 8;
}

/**
 * Real-to-complex transform of several fields along contiguous lines.
 *
 * `source` is { declarations, sample }: WGSL declaring a function that
 * returns every field at one point as an array<f32, K>, and a JavaScript
 * function that gives the call for the sample at position `i` (a WGSL
 * expression) of line (`a`, `b`) = (workgroup_id.x, row), such as
 * (i) => `sample(${i}, a, b)`. Fields `firstField` up to
 * `firstField + fields` of what it returns are transformed. Declarations
 * may use binding 0 and any from 3 up.
 *
 * Output: binding 1, array<vec2f>, `outModes` modes per line (at most N/2),
 * line l at sites [l * outModes, ...). Twiddles: binding 2,
 * makeTwiddles(N, N/2 + 1).
 */
export function generateBatchedR2C({
  N, linesX, fields, source, outModes, firstField = 0, maxInvocations = 256,
  dst = { stride: fields, offset: 0 }, rowOffset = null, fuse = FUSED_STAGES,
}) {
  if (!isPow2(N) || N < 4) throw new Error(`r2c length must be a power of two >= 4, got ${N}`);
  const H = N / 2;
  if (!(outModes <= H)) throw new Error('batched r2c stores at most N / 2 modes');
  const L = Math.log2(H);
  const { W, elements } = batchedThreads(H, maxInvocations);
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// batched r2c, N = ${N}, ${fields} fields, ${W} invocations
${COMMON}
${source.declarations}
@group(0) @binding(1) var<storage, read_write> dst: array<vec2f>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
${rowOffsetDeclaration(rowOffset)}
var<workgroup> w: array<vec2f, ${fields * H}>;

@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let a = wid.x;
  let b = ${rowOn(rowOffset, 'src')};
  let outBase = (wid.x + ${linesX}u * ${rowOn(rowOffset, 'dst')}) * ${outModes}u;

  // Even samples in the real part and odd samples in the imaginary part,
  // in bit-reversed order.
  for (var e = 0u; e < ${elements}u; e++) {
    let j = lid + e * ${W}u;
    let r = ${L === 0 ? '0u' : `reverseBits(j) >> ${32 - L}u`};
    var even = ${source.sample('2u * r')};
    var odd = ${source.sample('2u * r + 1u')};
    for (var f = 0u; f < ${fields}u; f++) {
      w[f * ${H}u + j] = vec2f(even[${firstField}u + f], odd[${firstField}u + f]);
    }
  }
  workgroupBarrier();
${inPlaceStages({ n: H, W, period: N, inverse: false, fields, fuse })}
  // Untangle: X[k] = (Z[k] + conj(Z[H-k])) / 2 - i w^k (Z[k] - conj(Z[H-k])) / 2
  for (var e = 0u; e < ${elements}u; e++) {
    let k = lid + e * ${W}u;
    if (k < ${outModes}u) {
      let t = tw[k];
      let kr = (${H}u - k) & ${H - 1}u;
      for (var f = 0u; f < ${fields}u; f++) {
        let z = w[f * ${H}u + k];
        let zr = w[f * ${H}u + kr];
        let zc = vec2f(zr.x, -zr.y);
        let d = cmul(t, z - zc);
        dst[${batchedElement(dst, 'outBase + k', 'f')}] = 0.5 * (z + zc + vec2f(d.y, -d.x));
      }
    }
  }
}
`,
  };
}

/**
 * The inverse of `generateBatchedR2C`: `fields` spectra of `inModes` modes
 * per line (binding 0, array<vec2f>) to real lines, multiplied by `scale`.
 *
 * Output: binding 1, an array<f32> in which field f of point p is at
 * dst.offset + f + dst.stride * p. With `zeroFill`, the components from
 * `fields` up to dst.stride are written as zero, so that every byte of the
 * output is written and none need be read first.
 */
export function generateBatchedC2R({
  N, linesX, fields, scale, inModes, maxInvocations = 256,
  src = { stride: fields, offset: 0 }, dst = { stride: fields, offset: 0 }, zeroFill = false, rowOffset = null, fuse = FUSED_STAGES,
}) {
  if (!isPow2(N) || N < 4) throw new Error(`c2r length must be a power of two >= 4, got ${N}`);
  const H = N / 2;
  if (!(inModes <= H)) throw new Error('batched c2r reads at most N / 2 modes');
  const L = Math.log2(H);
  const { W, elements } = batchedThreads(H, maxInvocations);
  const fill = [];
  if (zeroFill) for (let f = fields; f < dst.stride; f++) fill.push(f);
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// batched c2r, N = ${N}, ${fields} fields, ${W} invocations
${COMMON}
@group(0) @binding(0) var<storage, read> src: array<vec2f>;
@group(0) @binding(1) var<storage, read_write> dst: array<f32>;
@group(0) @binding(2) var<storage, read> tw: array<vec2f>;
${rowOffsetDeclaration(rowOffset)}
var<workgroup> w: array<vec2f, ${fields * H}>;
fn mode(base: u32, k: u32, f: u32) -> vec2f {
  if (k >= ${inModes}u) { return vec2f(0.0); }
  return src[${batchedElement(src, 'base + k', 'f')}];
}

@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let inBase = (wid.x + ${linesX}u * ${rowOn(rowOffset, 'src')}) * ${inModes}u;
  let outBase = (wid.x + ${linesX}u * ${rowOn(rowOffset, 'dst')}) * ${N}u;

  // Tangle: Z[k] = (X[k] + conj(X[H-k])) / 2 + i conj(w^k) (X[k] - conj(X[H-k])) / 2
  for (var e = 0u; e < ${elements}u; e++) {
    let j = lid + e * ${W}u;
    let k = ${L === 0 ? '0u' : `reverseBits(j) >> ${32 - L}u`};
    let t = tw[k];
    for (var f = 0u; f < ${fields}u; f++) {
      let x = mode(inBase, k, f);
      let xr = mode(inBase, ${H}u - k, f);
      let xc = vec2f(xr.x, -xr.y);
      let d = cmul(vec2f(t.x, -t.y), x - xc);
      w[f * ${H}u + j] = 0.5 * (x + xc + vec2f(-d.y, d.x));
    }
  }
  workgroupBarrier();
${inPlaceStages({ n: H, W, period: N, inverse: true, fields, fuse })}
  for (var e = 0u; e < ${elements}u; e++) {
    let n = lid + e * ${W}u;
    let even = ${dst.offset}u + ${dst.stride}u * (outBase + 2u * n);
    let odd = even + ${dst.stride}u;
    for (var f = 0u; f < ${fields}u; f++) {
      let z = w[f * ${H}u + n] * ${scale.toExponential(9)};
      dst[even + f] = z.x;
      dst[odd + f] = z.y;
    }
${fill.map((f) => `    dst[even + ${f}u] = 0.0;\n    dst[odd + ${f}u] = 0.0;`).join('\n')}
  }
}
`,
  };
}

/**
 * Complex transform of several fields along strided lines, from binding 0
 * to binding 2 (twiddles on binding 1, makeTwiddles(N, N/2)).
 *
 * Geometry and `truncate` are as for `generateC2C`: sample n of line
 * (workgroup_id.x, row) is at site workgroup_id.x + lineStrideY * row +
 * stride * n on the input side, and likewise with `dstStride` and
 * `dstLineStrideY` on the output side.
 */
export function generateBatchedC2C({
  N, fields, inverse, stride, lineStrideY, maxInvocations = 256,
  src = { stride: fields, offset: 0 }, dst = { stride: fields, offset: 0 },
  truncate = null, dstStride = stride, dstLineStrideY = lineStrideY, rowOffset = null, fuse = FUSED_STAGES,
}) {
  if (!isPow2(N) || N < 2) throw new Error(`c2c length must be a power of two >= 2, got ${N}`);
  const L = Math.log2(N);
  const { W, elements } = batchedThreads(N, maxInvocations);
  const kept = truncate ? truncate.kept : 0;
  const isKept = (n) => `(${n} <= ${kept}u || ${n} >= ${N - kept}u)`;
  const packed = (n) => `select(${n} - ${N - (2 * kept + 1)}u, ${n}, ${n} <= ${kept}u)`;
  const packedIn = truncate && truncate.on === 'input';
  const packedOut = truncate && truncate.on === 'output';
  return {
    workgroupSize: W,
    code: /* wgsl */ `
// batched c2c ${inverse ? 'inverse' : 'forward'}, N = ${N}, ${fields} fields, ${W} invocations
${COMMON}
@group(0) @binding(0) var<storage, read> data: array<vec2f>;
@group(0) @binding(1) var<storage, read> tw: array<vec2f>;
@group(0) @binding(2) var<storage, read_write> result: array<vec2f>;
${rowOffsetDeclaration(rowOffset)}
var<workgroup> w: array<vec2f, ${fields * N}>;

@compute @workgroup_size(${W})
fn main(@builtin(local_invocation_index) lid: u32, @builtin(workgroup_id) wid: vec3u) {
  let base = wid.x + ${lineStrideY}u * ${rowOn(rowOffset, 'src')};
  let outBase = wid.x + ${dstLineStrideY}u * ${rowOn(rowOffset, 'dst')};
  for (var e = 0u; e < ${elements}u; e++) {
    let j = lid + e * ${W}u;
    let n = reverseBits(j) >> ${32 - L}u;
    ${packedIn ? `let present = ${isKept('n')};
    let site = base + ${stride}u * ${packed('n')};` : `let site = base + ${stride}u * n;`}
    for (var f = 0u; f < ${fields}u; f++) {
      ${packedIn
        ? `var value = vec2f(0.0);
      if (present) { value = data[${batchedElement(src, 'site', 'f')}]; }
      w[f * ${N}u + j] = value;`
        : `w[f * ${N}u + j] = data[${batchedElement(src, 'site', 'f')}];`}
    }
  }
  workgroupBarrier();
${inPlaceStages({ n: N, W, period: N, inverse, fields, fuse })}
  for (var e = 0u; e < ${elements}u; e++) {
    let j = lid + e * ${W}u;
    ${packedOut ? `if ${isKept('j')} {
      let site = outBase + ${dstStride}u * ${packed('j')};` : `{
      let site = outBase + ${dstStride}u * j;`}
      for (var f = 0u; f < ${fields}u; f++) {
        result[${batchedElement(dst, 'site', 'f')}] = w[f * ${N}u + j];
      }
    }
  }
}
`,
  };
}

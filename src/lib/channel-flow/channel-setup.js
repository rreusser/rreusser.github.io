/**
 * Set-up of a pressure-driven turbulent channel in wall units: half-height
 * 1, friction velocity 1, so nu = 1 / Re_tau and the driving force is 1.
 * Time is then in units of half-height / friction velocity, and a balanced
 * flow has wall shear stress 1 on each wall.
 */

import { tanhFaces, tanhMapping } from '../webgpu-poisson/channel-poisson.js';
import { orrSommerfeldMode } from './orr-sommerfeld.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Options for `createChannelFlow` for a channel at friction Reynolds number `reTau`. */
export function channelOptions({ reTau = 180, Nx, Ny, Nz, Lx = Math.PI, Lz = Math.PI / 2, stretch = 2 }) {
  return {
    Nx, Ny, Nz, Lx, Lz,
    yFaces: tanhFaces(Ny, stretch),
    mapping: tanhMapping(stretch),
    nu: 1 / reTau,
    forcing: 1,
  };
}

/** Grid spacings in wall units, to judge resolution. */
export function wallUnits(flow, reTau) {
  let hmin = Infinity, hmax = 0;
  for (const h of flow.heights) {
    hmin = Math.min(hmin, h);
    hmax = Math.max(hmax, h);
  }
  return {
    dxPlus: flow.dx * reTau,
    dzPlus: flow.dz * reTau,
    dyWallPlus: hmin * reTau,
    dyCentrePlus: hmax * reTau,
    LxPlus: flow.Lx * reTau,
    LzPlus: flow.Lz * reTau,
  };
}

/**
 * A parabolic profile with bulk velocity `bulk` plus finite-amplitude
 * disturbances: streamwise vortices and a few oblique modes with random
 * phases, all vanishing at the walls. Plane Poiseuille flow is linearly
 * stable at these Reynolds numbers, so the disturbance has to be large
 * enough to trigger transition directly. Returns an interleaved state; call
 * `flow.project()` after uploading it.
 *
 * @param {number} [bulk] - bulk velocity in friction units; 15.6 is the
 *   turbulent value at Re_tau = 180
 * @param {number} [amplitude] - disturbance size as a fraction of `bulk`
 */
export function perturbedChannel(flow, { bulk = 15.6, amplitude = 0.2, seed = 1 } = {}) {
  const { Nx, Ny, Nz, Lx, Lz, dx, dz, yFaces, yCenters, xOffsetU = 0, zOffsetW = 0 } = flow;
  const rand = mulberry32(seed);
  const ax = (2 * Math.PI) / Lx;
  const az = (2 * Math.PI) / Lz;
  const A = amplitude * bulk;

  const modes = [];
  for (let kx = 0; kx <= 2; kx++)
    for (let kz = 1; kz <= 2; kz++)
      modes.push({
        kx: kx * ax,
        kz: kz * az,
        // kx = 0 modes are the streamwise vortices and carry most of the energy.
        amp: (kx === 0 ? 1 : 0.5) / kz,
        phase: [0, 1, 2, 3].map(() => 2 * Math.PI * rand()),
      });

  const envelope = (y) => (1 - y * y) ** 2;
  const dEnvelope = (y) => -4 * y * (1 - y * y);

  const u = (x, y, z) => {
    let s = 1.5 * bulk * (1 - y * y);
    for (const m of modes) {
      if (m.kx === 0) continue;
      s += A * 0.5 * m.amp * envelope(y) * Math.sin(m.kx * x + m.phase[0]) * Math.sin(m.kz * z + m.phase[1]);
    }
    return s;
  };
  // v and w from a streamfunction in the y-z plane, modulated in x.
  const v = (x, y, z) => {
    let s = 0;
    for (const m of modes)
      s += A * m.amp * envelope(y) * Math.cos(m.kx * x + m.phase[2]) * Math.cos(m.kz * z + m.phase[3]);
    return s;
  };
  const w = (x, y, z) => {
    let s = 0;
    for (const m of modes)
      s -= ((A * m.amp) / m.kz) * dEnvelope(y) * Math.cos(m.kx * x + m.phase[2]) * Math.sin(m.kz * z + m.phase[3]);
    return s;
  };

  const data = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let k = 0; k < Nz; k++)
      for (let i = 0; i < Nx; i++) {
        const o = 4 * (i + Nx * (k + Nz * j));
        const xu = (i + xOffsetU) * dx, xc = (i + 0.5) * dx;
        const zw = (k + zOffsetW) * dz, zc = (k + 0.5) * dz;
        data[o] = u(xu, yCenters[j], zc);
        data[o + 1] = j > 0 ? v(xc, yFaces[j], zc) : 0;
        data[o + 2] = w(xc, yCenters[j], zw);
      }
  return data;
}

/**
 * Add a weak random disturbance to an interleaved state, in place, and
 * return it. The starting states above are exactly symmetric, some about
 * the mid-plane of the span and all in how they repeat along the channel,
 * and the equations preserve such symmetries. Only rounding error would
 * break them, which takes far longer than anything in a real flow would. A
 * disturbance without those symmetries does it at once.
 *
 * Each velocity component receives its own sum of `modes` waves with random
 * amplitudes and phases and a profile across the channel that vanishes at
 * the walls and is not symmetric about the centre. Their wavelengths along
 * x and z are spread evenly in the logarithm between `shortest`, in
 * half-heights, and the size of the domain, whatever that size is, and some
 * do not vary along one of the two directions. An instability can only
 * grow from a disturbance that contains its wavelength; long waves alone
 * would leave the short ones to be seeded by rounding and truncation
 * errors, which depend on the grid. The largest value is about `amplitude`.
 * The result is not divergence-free; the solver projects the state it is
 * given.
 *
 * @param {Object} flow
 * @param {Float32Array} state - as the functions above return
 * @param {Object} [opts]
 * @param {number} [opts.amplitude] - in the units of the velocity
 * @param {number} [opts.seed]
 * @param {number} [opts.modes] - waves per velocity component
 * @param {number} [opts.shortest] - shortest wavelength, in half-heights
 */
export function addBackgroundDisturbance(flow, state, { amplitude = 1e-4, seed = 7, modes: count = 24, shortest = 0.5 } = {}) {
  if (!(amplitude > 0)) return state;
  const { Nx, Ny, Nz, Lx, Lz, yFaces, yCenters } = flow;
  // Number of periods along a direction of length L holding N points: zero
  // one time in five, otherwise a wavelength between `shortest` and L, and
  // never more periods than a third of the points can carry.
  const periods = (L, N) => {
    if (rand() < 0.2) return 0;
    const wavelength = shortest * (Math.max(L / shortest, 1)) ** rand();
    return Math.max(1, Math.min(Math.round(L / wavelength), Math.floor((N - 1) / 3)));
  };
  const rand = mulberry32(seed);
  const y0 = yFaces[0];
  const height = yFaces[Ny] - y0;
  const TAU = 2 * Math.PI;
  for (let component = 0; component < 3; component++) {
    const modes = [];
    let scale = 0;
    while (modes.length < count) {
      const kx = periods(Lx, Nx);
      const kz = periods(Lz, Nz);
      if (kx === 0 && kz === 0) continue;
      const amp = 0.5 + rand();
      modes.push({ kx, kz, amp, px: TAU * rand(), pz: TAU * rand(), skew: 2 * rand() - 1 });
      scale += amp * amp;
    }
    // Random phases: the sum is a few times its root-mean-square at most.
    const norm = amplitude / (4 * Math.sqrt(scale / 4));
    // The waves separate into x and z factors, tabulated once per mode.
    const cx = modes.map((m) => Float64Array.from({ length: Nx }, (_, i) => Math.cos((TAU * m.kx * (i + 0.5)) / Nx + m.px)));
    const cz = modes.map((m) => Float64Array.from({ length: Nz }, (_, k) => Math.cos((TAU * m.kz * (k + 0.5)) / Nz + m.pz)));
    for (let j = 0; j < Ny; j++) {
      // v sits on the face below the cell; the wall face stays at zero.
      if (component === 1 && j === 0) continue;
      const t = ((component === 1 ? yFaces[j] : yCenters[j]) - y0) / height;
      const eta = 2 * t - 1;
      const envelope = (1 - eta * eta) ** 2;
      const profile = modes.map((m) => norm * m.amp * envelope * (1 + 0.5 * m.skew * eta));
      for (let k = 0; k < Nz; k++)
        for (let i = 0; i < Nx; i++) {
          let sum = 0;
          for (let n = 0; n < modes.length; n++) sum += profile[n] * cx[n][i] * cz[n][k];
          state[4 * (i + Nx * (k + Nz * j)) + component] += sum;
        }
    }
  }
  return state;
}

/**
 * Options for `createChannelFlow` for laminar-scaled runs: half-height 1 and
 * centreline velocity 1 for the parabolic profile, so nu = 1 / Re and the
 * force that holds the parabola steady is 2 / Re. Time is in half-heights
 * per centreline velocity.
 */
export function laminarOptions({ re = 3000, Nx, Ny, Nz, Lx = 4 * Math.PI, Lz = 2 * Math.PI, stretch = 1.5, openChannel = false }) {
  return {
    Nx, Ny, Nz, Lx, Lz,
    yFaces: tanhFaces(Ny, stretch),
    mapping: tanhMapping(stretch),
    nu: 1 / re,
    // With `openChannel` the upper boundary is free of shear, and the
    // laminar flow is the half parabola `openChannelProfile`, whose largest
    // velocity, one, is at the top. It is the lower half of a channel twice
    // as tall, so the force that holds it is four times smaller.
    forcing: openChannel ? 1 / (2 * re) : 2 / re,
    ...(openChannel ? { upperWall: 'free-slip' } : {}),
  };
}

/** Laminar profile between a wall at y = -1 and a free-slip boundary at y = 1. */
export const openChannelProfile = (y) => 1 - 0.25 * (1 - y) ** 2;

/**
 * Body force that steers the bulk velocity to `target`, for running at
 * fixed mass flux. The bulk velocity obeys dU/dt = force - mean wall shear,
 * so this cancels the measured shear and relaxes the remaining error over
 * the time `relax`. `stats` is the result of `flow.statistics()`.
 */
export function fluxForcing(stats, target, relax = 1) {
  const shear = 0.5 * (stats.wallShear[0] + stats.wallShear[1]);
  return shear + (target - stats.bulkVelocity) / relax;
}

/**
 * Laminar parabolic flow plus one localized pair of counter-rotating
 * streamwise vortices next to the lower wall:
 *
 *   psi = eps f(y) zt exp(-xt^2 - zt^2),   v = d psi / dz,   w = -d psi / dy,
 *
 * with xt = (x - x0) / lx, zt = (z - z0) / lz and f = (1 + y)^p (1 - y)^q.
 * Between the vortices fluid moves away from the wall, lifting slow fluid
 * into the faster stream; the kinked shear layer that results is what rolls
 * up into a hairpin. Larger q pushes the disturbance towards the lower wall.
 * After Henningson, Lundbladh & Johansson (1993), who used a pair of such
 * vortex pairs. Returns an interleaved state; call `flow.project()` after
 * uploading it.
 *
 * @param {number} [amplitude] - peak wall-normal velocity, in centreline velocities
 * @param {number} [lx], [lz] - streamwise and spanwise extent, in half-heights
 * @param {boolean} [openChannel] - start from the laminar flow under a
 *   free-slip upper boundary instead of the parabola
 */
export function localizedDisturbance(flow, opts = {}) {
  const { Nx, Ny, Nz, Lx, Lz, dx, dz, yFaces, yCenters, zOffsetW = 0 } = flow;
  const {
    amplitude = 0.15,
    lx = 0.8,
    lz = 0.35,
    x0 = 0.15 * Lx,
    z0 = 0.5 * Lz,
    p = 2,
    q = 5,
    openChannel = false,
  } = opts;
  const base = openChannel ? openChannelProfile : (y) => 1 - y * y;
  const f = (y) => (1 + y) ** p * (1 - y) ** q;
  const df = (y) => p * (1 + y) ** (p - 1) * (1 - y) ** q - q * (1 + y) ** p * (1 - y) ** (q - 1);
  const yPeak = (p - q) / (p + q);
  const eps = (amplitude * lz) / f(yPeak);
  // Nearest periodic image, so a disturbance near the edge of the box wraps.
  const wrap = (d, L) => d - L * Math.round(d / L);
  const envelope = (x, z) => {
    const xt = wrap(x - x0, Lx) / lx;
    const zt = wrap(z - z0, Lz) / lz;
    return { zt, e: Math.exp(-xt * xt - zt * zt) };
  };

  const data = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let k = 0; k < Nz; k++)
      for (let i = 0; i < Nx; i++) {
        const o = 4 * (i + Nx * (k + Nz * j));
        const xc = (i + 0.5) * dx;
        data[o] = base(yCenters[j]);
        if (j > 0) {
          const { zt, e } = envelope(xc, (k + 0.5) * dz);
          data[o + 1] = (eps / lz) * f(yFaces[j]) * (1 - 2 * zt * zt) * e;
        }
        const { zt, e } = envelope(xc, (k + zOffsetW) * dz);
        data[o + 2] = -eps * df(yCenters[j]) * zt * e;
      }
  return data;
}

/**
 * Laminar parabolic flow plus Orr-Sommerfeld eigenmodes, in laminar units.
 *
 * Each entry of `waves` is { mode, amplitude, phase, pair }:
 *
 *  - `mode` comes from `orrSommerfeldMode`. Its wavelengths must fit the box.
 *  - `amplitude` is the peak streamwise velocity of the wave, in centreline
 *    velocities.
 *  - `pair: true` adds the wave together with its mirror image in z, each at
 *    half the amplitude, which gives a standing pattern cos(beta z) in u and
 *    v and sin(beta z) in w with peak streamwise velocity `amplitude`.
 *  - `phase` shifts the wave in x, in radians.
 *
 * Returns an interleaved state; call `flow.project()` after uploading it.
 */
export function wavePerturbedPoiseuille(flow, waves) {
  const { Nx, Ny, Nz, Lx, Lz, dx, dz, yFaces, yCenters, xOffsetU = 0, zOffsetW = 0 } = flow;
  for (const { mode } of waves) {
    const nx = (mode.alpha * Lx) / (2 * Math.PI);
    const nz = (mode.beta * Lz) / (2 * Math.PI);
    if (Math.abs(nx - Math.round(nx)) > 1e-6 || Math.abs(nz - Math.round(nz)) > 1e-6) {
      throw new Error(`Wave (alpha, beta) = (${mode.alpha}, ${mode.beta}) does not fit the box`);
    }
  }
  // Mode shapes on the rows where each component lives.
  const rows = waves.map(({ mode }) => ({
    centre: Array.from(yCenters, (y) => mode.sample(y)),
    face: Array.from({ length: Ny }, (_, j) => mode.sample(yFaces[j])),
  }));

  const data = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let k = 0; k < Nz; k++)
      for (let i = 0; i < Nx; i++) {
        const o = 4 * (i + Nx * (k + Nz * j));
        const xf = (i + xOffsetU) * dx, xc = (i + 0.5) * dx;
        const zf = (k + zOffsetW) * dz, zc = (k + 0.5) * dz;
        let u = 1 - yCenters[j] ** 2, v = 0, w = 0;
        waves.forEach(({ mode, amplitude, phase = 0, pair = false }, n) => {
          const { alpha, beta } = mode;
          const c = rows[n].centre[j], f = rows[n].face[j];
          // Real part of q exp(i theta)
          const real = (q, theta) => q[0] * Math.cos(theta) - q[1] * Math.sin(theta);
          const imag = (q, theta) => q[0] * Math.sin(theta) + q[1] * Math.cos(theta);
          if (pair) {
            u += amplitude * Math.cos(beta * zc) * real(c.u, alpha * xf + phase);
            v += amplitude * Math.cos(beta * zc) * real(f.v, alpha * xc + phase);
            w -= amplitude * Math.sin(beta * zf) * imag(c.w, alpha * xc + phase);
          } else {
            u += amplitude * real(c.u, alpha * xf + beta * zc + phase);
            v += amplitude * real(f.v, alpha * xc + beta * zc + phase);
            w += amplitude * real(c.w, alpha * xc + beta * zf + phase);
          }
        });
        data[o] = u;
        data[o + 1] = j > 0 ? v : 0;
        data[o + 2] = w;
      }
  return data;
}

/**
 * Options for a K-type (Klebanoff) transition run: laminar units, with a box
 * exactly one wavelength of the waves long and wide. The defaults are those
 * of the classic channel simulations of this route (Gilbert & Kleiser 1990).
 */
export function kTypeOptions({ re = 5000, alpha = 1.12, beta = 2.1, Nx, Ny, Nz, stretch = 1.5 }) {
  return laminarOptions({
    re, Nx, Ny, Nz, stretch,
    Lx: (2 * Math.PI) / alpha,
    Lz: (2 * Math.PI) / beta,
  });
}

/**
 * Initial condition for K-type transition: the parabolic profile, a
 * two-dimensional Tollmien-Schlichting wave of finite amplitude, and a weak
 * pair of oblique waves with the same streamwise wavenumber. The plane wave
 * barely grows or decays on its own, but it makes the flow unstable to the
 * oblique pair, whose growth bends the spanwise vortex lines of the wave
 * into Lambda-shaped vortices at fixed spanwise positions.
 *
 * @param {number} [amplitude2d], [amplitude3d] - peak streamwise velocity of
 *   the plane wave and of the oblique pair, in centreline velocities
 * @param {number} [phase] - streamwise phase of the oblique pair relative to
 *   the plane wave, in radians
 * @returns {{ state: Float32Array, plane, oblique }} the interleaved state
 *   and the two eigenmodes
 */
export function kTypeDisturbance(flow, opts = {}) {
  const {
    re = 5000, alpha = 1.12, beta = 2.1,
    amplitude2d = 0.03, amplitude3d = 0.001, phase = 0, N = 96,
  } = opts;
  const plane = orrSommerfeldMode({ re, alpha, N });
  const oblique = orrSommerfeldMode({ re, alpha, beta, N });
  const state = wavePerturbedPoiseuille(flow, [
    { mode: plane, amplitude: amplitude2d },
    { mode: oblique, amplitude: amplitude3d, pair: true, phase },
  ]);
  return { state, plane, oblique };
}

// ---------------------------------------------------------------------------
// The same starting fields as sums of separable terms, for building on the
// GPU with `fillTerms` of initial-field.js, which describes a term. Each
// function below gives the field of the function above of the same name,
// which is kept as the direct statement of the formula and is what the
// validation compares these against.
// ---------------------------------------------------------------------------

// Tables over the rows and over the points along x and z, at the places
// where each component is stored. The wall-normal velocity sits on the
// face below each row, and on the wall itself it is zero.
function tabulate(flow) {
  const { Nx, Ny, Nz, dx, dz, yFaces, yCenters, xOffsetU = 0, zOffsetW = 0 } = flow;
  const over = (n, f) => Float64Array.from({ length: n }, (_, i) => f(i));
  return {
    centres: (f) => over(Ny, (j) => f(yCenters[j])),
    faces: (f) => over(Ny, (j) => (j > 0 ? f(yFaces[j]) : 0)),
    xCentre: (f) => over(Nx, (i) => f((i + 0.5) * dx)),
    xFace: (f) => over(Nx, (i) => f((i + xOffsetU) * dx)),
    zCentre: (f) => over(Nz, (k) => f((k + 0.5) * dz)),
    zFace: (f) => over(Nz, (k) => f((k + zOffsetW) * dz)),
  };
}

/** The field of `perturbedChannel`, as terms. */
export function perturbedChannelTerms(flow, { bulk = 15.6, amplitude = 0.2, seed = 1 } = {}) {
  const { Lx, Lz } = flow;
  const t = tabulate(flow);
  const rand = mulberry32(seed);
  const ax = (2 * Math.PI) / Lx;
  const az = (2 * Math.PI) / Lz;
  const A = amplitude * bulk;
  const envelope = (y) => (1 - y * y) ** 2;
  const dEnvelope = (y) => -4 * y * (1 - y * y);
  const terms = [{ component: 0, y: t.centres((y) => 1.5 * bulk * (1 - y * y)) }];
  for (let nx = 0; nx <= 2; nx++)
    for (let nz = 1; nz <= 2; nz++) {
      const kx = nx * ax, kz = nz * az;
      const amp = (nx === 0 ? 1 : 0.5) / nz;
      const phase = [0, 1, 2, 3].map(() => 2 * Math.PI * rand());
      if (kx !== 0) {
        terms.push({
          component: 0,
          y: t.centres((y) => A * 0.5 * amp * envelope(y)),
          x: t.xFace((x) => Math.sin(kx * x + phase[0])),
          z: t.zCentre((z) => Math.sin(kz * z + phase[1])),
        });
      }
      const along = t.xCentre((x) => Math.cos(kx * x + phase[2]));
      terms.push({
        component: 1,
        y: t.faces((y) => A * amp * envelope(y)),
        x: along,
        z: t.zCentre((z) => Math.cos(kz * z + phase[3])),
      });
      terms.push({
        component: 2,
        y: t.centres((y) => -((A * amp) / kz) * dEnvelope(y)),
        x: along,
        z: t.zFace((z) => Math.sin(kz * z + phase[3])),
      });
    }
  return terms;
}

/** What `addBackgroundDisturbance` adds, as terms. */
export function backgroundDisturbanceTerms(flow, { amplitude = 1e-4, seed = 7, modes: count = 24, shortest = 0.5 } = {}) {
  if (!(amplitude > 0)) return [];
  const { Nx, Ny, Nz, Lx, Lz, yFaces, yCenters } = flow;
  const rand = mulberry32(seed);
  const periods = (L, N) => {
    if (rand() < 0.2) return 0;
    const wavelength = shortest * (Math.max(L / shortest, 1)) ** rand();
    return Math.max(1, Math.min(Math.round(L / wavelength), Math.floor((N - 1) / 3)));
  };
  const y0 = yFaces[0];
  const height = yFaces[Ny] - y0;
  const TAU = 2 * Math.PI;
  const terms = [];
  for (let component = 0; component < 3; component++) {
    const modes = [];
    let scale = 0;
    while (modes.length < count) {
      const kx = periods(Lx, Nx);
      const kz = periods(Lz, Nz);
      if (kx === 0 && kz === 0) continue;
      const amp = 0.5 + rand();
      modes.push({ kx, kz, amp, px: TAU * rand(), pz: TAU * rand(), skew: 2 * rand() - 1 });
      scale += amp * amp;
    }
    const norm = amplitude / (4 * Math.sqrt(scale / 4));
    for (const m of modes) {
      terms.push({
        component,
        y: Float64Array.from({ length: Ny }, (_, j) => {
          if (component === 1 && j === 0) return 0;
          const eta = (2 * ((component === 1 ? yFaces[j] : yCenters[j]) - y0)) / height - 1;
          return norm * m.amp * (1 - eta * eta) ** 2 * (1 + 0.5 * m.skew * eta);
        }),
        x: Float64Array.from({ length: Nx }, (_, i) => Math.cos((TAU * m.kx * (i + 0.5)) / Nx + m.px)),
        z: Float64Array.from({ length: Nz }, (_, k) => Math.cos((TAU * m.kz * (k + 0.5)) / Nz + m.pz)),
      });
    }
  }
  return terms;
}

/** The field of `localizedDisturbance`, as terms. */
export function localizedDisturbanceTerms(flow, opts = {}) {
  const { Lx, Lz } = flow;
  const {
    amplitude = 0.15, lx = 0.8, lz = 0.35, x0 = 0.15 * Lx, z0 = 0.5 * Lz, p = 2, q = 5, openChannel = false,
  } = opts;
  const t = tabulate(flow);
  const base = openChannel ? openChannelProfile : (y) => 1 - y * y;
  const f = (y) => (1 + y) ** p * (1 - y) ** q;
  const df = (y) => p * (1 + y) ** (p - 1) * (1 - y) ** q - q * (1 + y) ** p * (1 - y) ** (q - 1);
  const yPeak = (p - q) / (p + q);
  const eps = (amplitude * lz) / f(yPeak);
  const wrap = (d, L) => d - L * Math.round(d / L);
  // The Gaussian envelope is the product of one factor in x and one in z.
  const along = t.xCentre((x) => Math.exp(-((wrap(x - x0, Lx) / lx) ** 2)));
  const zt = (z) => wrap(z - z0, Lz) / lz;
  return [
    { component: 0, y: t.centres(base) },
    {
      component: 1,
      y: t.faces((y) => (eps / lz) * f(y)),
      x: along,
      z: t.zCentre((z) => (1 - 2 * zt(z) ** 2) * Math.exp(-(zt(z) ** 2))),
    },
    {
      component: 2,
      y: t.centres((y) => -eps * df(y)),
      x: along,
      z: t.zFace((z) => zt(z) * Math.exp(-(zt(z) ** 2))),
    },
  ];
}

/** The field of `wavePerturbedPoiseuille`, as terms. */
export function wavePerturbedPoiseuilleTerms(flow, waves) {
  const { Lx, Lz } = flow;
  const t = tabulate(flow);
  const terms = [{ component: 0, y: t.centres((y) => 1 - y * y) }];
  for (const { mode, amplitude, phase = 0, pair = false } of waves) {
    const { alpha, beta } = mode;
    const nx = (alpha * Lx) / (2 * Math.PI);
    const nz = (beta * Lz) / (2 * Math.PI);
    if (Math.abs(nx - Math.round(nx)) > 1e-6 || Math.abs(nz - Math.round(nz)) > 1e-6) {
      throw new Error(`Wave (alpha, beta) = (${alpha}, ${beta}) does not fit the box`);
    }
    // Real and imaginary parts of a component of the mode over the rows,
    // times a factor.
    const profile = (rows, name, part, factor) => rows((y) => factor * mode.sample(y)[name][part]);
    const cosX = (xs) => xs((x) => Math.cos(alpha * x + phase));
    const sinX = (xs) => xs((x) => Math.sin(alpha * x + phase));
    const cosZ = (zs) => zs((z) => Math.cos(beta * z));
    const sinZ = (zs) => zs((z) => Math.sin(beta * z));
    const A = amplitude;
    if (pair) {
      // cos(beta z) Re[q e^(i a)] for u and v, -sin(beta z) Im[q e^(i a)]
      // for w, with a = alpha x + phase.
      for (const [component, name, rows, xs] of [[0, 'u', t.centres, t.xFace], [1, 'v', t.faces, t.xCentre]]) {
        terms.push({ component, y: profile(rows, name, 0, A), x: cosX(xs), z: cosZ(t.zCentre) });
        terms.push({ component, y: profile(rows, name, 1, -A), x: sinX(xs), z: cosZ(t.zCentre) });
      }
      terms.push({ component: 2, y: profile(t.centres, 'w', 0, -A), x: sinX(t.xCentre), z: sinZ(t.zFace) });
      terms.push({ component: 2, y: profile(t.centres, 'w', 1, -A), x: cosX(t.xCentre), z: sinZ(t.zFace) });
    } else {
      // Re[q e^(i (a + b))] with b = beta z, expanded in products of
      // functions of a and of b.
      for (const [component, name, rows, xs, zs] of [
        [0, 'u', t.centres, t.xFace, t.zCentre],
        [1, 'v', t.faces, t.xCentre, t.zCentre],
        [2, 'w', t.centres, t.xCentre, t.zFace],
      ]) {
        terms.push({ component, y: profile(rows, name, 0, A), x: cosX(xs), z: cosZ(zs) });
        terms.push({ component, y: profile(rows, name, 0, -A), x: sinX(xs), z: sinZ(zs) });
        terms.push({ component, y: profile(rows, name, 1, -A), x: sinX(xs), z: cosZ(zs) });
        terms.push({ component, y: profile(rows, name, 1, -A), x: cosX(xs), z: sinZ(zs) });
      }
    }
  }
  return terms;
}

/**
 * The field of `kTypeDisturbance`, as terms: { terms, plane, oblique }.
 */
export function kTypeDisturbanceTerms(flow, opts = {}) {
  const {
    re = 5000, alpha = 1.12, beta = 2.1,
    amplitude2d = 0.03, amplitude3d = 0.001, phase = 0, N = 96,
  } = opts;
  const plane = orrSommerfeldMode({ re, alpha, N });
  const oblique = orrSommerfeldMode({ re, alpha, beta, N });
  const terms = wavePerturbedPoiseuilleTerms(flow, [
    { mode: plane, amplitude: amplitude2d },
    { mode: oblique, amplitude: amplitude3d, pair: true, phase },
  ]);
  return { terms, plane, oblique };
}

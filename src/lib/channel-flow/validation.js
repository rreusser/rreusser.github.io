/**
 * Validation of the channel flow solver against exact solutions and
 * conservation properties. Reference values are double precision.
 */

import { createChannelFlow } from './channel-flow.js';
import { createSpectralChannelFlow } from './spectral-channel-flow.js';
import { createQCriterion, VERTEX_BYTES } from './q-criterion.js';
import { uniformGrid, tanhGrid } from '../webgpu-poisson/channel-poisson.js';
import {
  laminarOptions, channelOptions, kTypeOptions, wavePerturbedPoiseuille,
  perturbedChannel, localizedDisturbance, kTypeDisturbance, addBackgroundDisturbance,
  perturbedChannelTerms, localizedDisturbanceTerms, kTypeDisturbanceTerms, backgroundDisturbanceTerms,
} from './channel-setup.js';
import { evaluateTerms, fillTerms } from './initial-field.js';
import { orrSommerfeldSpectrum, orrSommerfeldMode } from './orr-sommerfeld.js';

/** Build an interleaved state from functions of position for u, v and w. */
export function fillState(flow, { u, v, w }) {
  const { Nx, Ny, Nz, dx, dz, yFaces, yCenters, xOffsetU = 0, zOffsetW = 0 } = flow;
  const data = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let k = 0; k < Nz; k++)
      for (let i = 0; i < Nx; i++) {
        const o = 4 * (i + Nx * (k + Nz * j));
        const xf = (i + xOffsetU) * dx, xc = (i + 0.5) * dx;
        const zf = (k + zOffsetW) * dz, zc = (k + 0.5) * dz;
        data[o] = u ? u(xf, yCenters[j], zc) : 0;
        data[o + 1] = v && j > 0 ? v(xc, yFaces[j], zc) : 0;
        data[o + 2] = w ? w(xc, yCenters[j], zf) : 0;
      }
  return data;
}

/** Discrete kinetic energy per unit volume, in the norm the scheme conserves. */
export function kineticEnergy(flow, state) {
  const { Nx, Ny, Nz, heights, faceSpacings, yFaces } = flow;
  let e = 0;
  for (let j = 0; j < Ny; j++) {
    let su = 0, sv = 0;
    for (let c = 0; c < Nx * Nz; c++) {
      const o = 4 * (c + Nx * Nz * j);
      su += state[o] * state[o] + state[o + 2] * state[o + 2];
      sv += state[o + 1] * state[o + 1];
    }
    e += 0.5 * (su * heights[j] + sv * faceSpacings[j]);
  }
  return e / (Nx * Nz * (yFaces[Ny] - yFaces[0]));
}

function bulkVelocity(flow, state) {
  const { Nx, Ny, Nz, heights, yFaces } = flow;
  let s = 0;
  for (let j = 0; j < Ny; j++)
    for (let c = 0; c < Nx * Nz; c++) s += state[4 * (c + Nx * Nz * j)] * heights[j];
  return s / (Nx * Nz * (yFaces[Ny] - yFaces[0]));
}

function maxSpeed(state) {
  let m = 0;
  for (let o = 0; o < state.length; o += 4)
    m = Math.max(m, Math.abs(state[o]), Math.abs(state[o + 1]), Math.abs(state[o + 2]));
  return m;
}

const TAU = 2 * Math.PI;

/**
 * The solvers, by name. Every test passes both the cell faces and the
 * smooth mapping they come from; each solver takes the one it uses.
 *
 *   fourier            Fourier in x and z, fourth order across the channel
 *   fourier-implicit   the same, with the viscous term implicit
 *   fourier-second     Fourier in x and z, second order across the channel
 *   finite-difference  second order in all three directions
 */
const FACTORIES = {
  fourier: (device, opts) => createSpectralChannelFlow(device, { ...opts, wallNormalOrder: 4 }),
  'fourier-implicit': (device, opts) => createSpectralChannelFlow(device, { ...opts, wallNormalOrder: 4, implicitViscosity: true }),
  'fourier-second': (device, opts) => createSpectralChannelFlow(device, { ...opts, wallNormalOrder: 2 }),
  'finite-difference': createChannelFlow,
};
export const FLOW_METHODS = Object.keys(FACTORIES);

const smoothField = {
  u: (x, y, z) => Math.cos(x) * Math.sin(2 * z + 1) * (1 - y * y) + 0.5 * Math.sin(2 * x) * Math.cos(z),
  v: (x, y, z) => Math.sin(x + 0.5) * Math.cos(z) * (1 - y * y),
  w: (x, y, z) => Math.sin(2 * x) * Math.sin(z + 0.3) * y + 0.3 * Math.cos(x),
};

/** An arbitrary field is divergence-free after projection, and stays so. */
async function testDivergence(device, results, create) {
  const Nx = 32, Ny = 24, Nz = 16;
  const flow = create(device, {
    Nx, Ny, Nz, Lx: TAU, Lz: TAU, ...tanhGrid(Ny, 1.5), nu: 0.01,
  });
  flow.setState(fillState(flow, smoothField));
  const before = await flow.statistics();
  flow.project();
  const after = await flow.statistics();
  flow.advance(0.01, 10);
  const stepped = await flow.statistics();
  const grid = `${Nx}x${Ny}x${Nz} tanh`;
  if (flow.method === 'fourier') {
    // Loading a state already projects it, so there is no "before".
    results.push({ test: 'projection: |div| / max velocity gradient scale', grid, value: after.maxDivergence / after.maxCfl, limit: 1e-5 });
  } else {
    results.push({ test: 'projection: |div after| / |div before|', grid, value: after.maxDivergence / before.maxDivergence, limit: 1e-5 });
  }
  results.push({ test: 'after 10 steps: |div| / max velocity gradient scale', grid, value: stepped.maxDivergence / stepped.maxCfl, limit: 1e-5 });
  flow.destroy();
}

/**
 * Decaying Taylor-Green vortex in the periodic x-z plane between free-slip
 * walls: an exact solution, u = sin x cos z F, w = -cos x sin z F,
 * F = exp(-2 nu t). Checks the periodic convective and viscous terms and the
 * spatial order.
 */
async function testTaylorGreen(device, results, create) {
  const nu = 0.1, T = 2, dt = 0.01;
  const errors = [];
  const sizes = [16, 32, 64];
  for (const N of sizes) {
    const flow = create(device, {
      Nx: N, Ny: 8, Nz: N, Lx: TAU, Lz: TAU, ...uniformGrid(8, 0, 1), nu, wall: 'free-slip',
    });
    flow.setState(fillState(flow, {
      u: (x, y, z) => Math.sin(x) * Math.cos(z),
      w: (x, y, z) => -Math.cos(x) * Math.sin(z),
    }));
    flow.advance(dt, Math.round(T / dt));
    const got = await flow.readState();
    const F = Math.exp(-2 * nu * T);
    const exact = fillState(flow, {
      u: (x, y, z) => Math.sin(x) * Math.cos(z) * F,
      w: (x, y, z) => -Math.cos(x) * Math.sin(z) * F,
    });
    let err = 0;
    for (let o = 0; o < got.length; o += 4)
      err = Math.max(err, Math.abs(got[o] - exact[o]), Math.abs(got[o + 1]), Math.abs(got[o + 2] - exact[o + 2]));
    errors.push(err / F);
    flow.destroy();
  }
  if (create !== createChannelFlow) {
    // Exact derivatives: the error is rounding error on every grid, so
    // there is no order of convergence to measure.
    sizes.forEach((N, s) =>
      results.push({ test: 'Taylor-Green: relative error at t = 2', grid: `${N}x8x${N}`, value: errors[s], limit: 2e-5 })
    );
    return;
  }
  sizes.forEach((N, s) =>
    results.push({ test: 'Taylor-Green: relative error at t = 2', grid: `${N}x8x${N}`, value: errors[s], limit: 0.02 })
  );
  results.push({
    test: 'Taylor-Green: observed spatial order',
    grid: '32 -> 64',
    value: Math.log2(errors[1] / errors[2]),
    limit: 1.9,
    atLeast: true,
  });
}

/**
 * Inviscid flow between walls on a stretched grid. The scheme conserves
 * kinetic energy in space, so the drift is purely the time integrator's and
 * must fall as dt^3. Any indexing or weighting mistake in the convective
 * terms breaks the skew-symmetry and shows up here.
 */
async function testEnergy(device, results, create) {
  const Nx = 32, Ny = 24, Nz = 16, T = 1.6;
  const grid = `${Nx}x${Ny}x${Nz} tanh`;
  const drifts = [];
  let momentum = 0;
  let fourth = false;
  // Large steps on purpose: at small ones the drift sinks into round-off.
  for (const dt of [0.08, 0.04]) {
    const flow = create(device, {
      Nx, Ny, Nz, Lx: TAU, Lz: TAU, ...tanhGrid(Ny, 1.5), nu: 0,
    });
    flow.setState(fillState(flow, smoothField));
    flow.project();
    fourth = flow.wallNormalOrder === 4;
    const s0 = await flow.readState();
    flow.advance(dt, Math.round(T / dt));
    const s1 = await flow.readState();
    drifts.push(Math.abs(kineticEnergy(flow, s1) - kineticEnergy(flow, s0)) / kineticEnergy(flow, s0));
    momentum = Math.abs(bulkVelocity(flow, s1) - bulkVelocity(flow, s0)) / maxSpeed(s0);
    flow.destroy();
  }
  if (fourth) {
    // The fourth-order scheme extrapolates beyond the walls in the pressure
    // and viscous terms but mirrors in the convective fluxes, and the
    // mismatch leaves a small drift that does not vanish with the time
    // step. This flow slips along the walls, which is the worst case for it.
    results.push({ test: 'inviscid: relative energy drift, dt = 0.08', grid, value: drifts[0], limit: 2e-4 });
    results.push({ test: 'inviscid: relative energy drift, dt = 0.04', grid, value: drifts[1], limit: 1e-4 });
  } else {
    results.push({ test: 'inviscid: relative energy drift, dt = 0.08', grid, value: drifts[0], limit: 1e-4 });
    results.push({ test: 'inviscid: relative energy drift, dt = 0.04', grid, value: drifts[1], limit: 1e-5 });
    results.push({ test: 'inviscid: order of energy drift in dt', grid, value: Math.log2(drifts[0] / drifts[1]), limit: 2.7, atLeast: true });
  }
  // The same mismatch at the walls lets a little momentum through.
  results.push({ test: 'inviscid: drift of streamwise momentum', grid, value: momentum, limit: fourth ? 1e-4 : 1e-5 });
}

/** Steady solution of the discrete wall-normal momentum balance. */
function discretePoiseuille(flow, G, nu) {
  const { Ny, heights: h, faceSpacings: hf } = flow;
  // nu / h_j * ((u_{j+1} - u_j) / hf_{j+1} - (u_j - u_{j-1}) / hf_j) = -G,
  // with ghost values u_{-1} = -u_0 and u_{Ny} = -u_{Ny-1}.
  const a = new Float64Array(Ny), b = new Float64Array(Ny), c = new Float64Array(Ny), d = new Float64Array(Ny);
  for (let j = 0; j < Ny; j++) {
    const lo = nu / (h[j] * hf[j]);
    const up = nu / (h[j] * hf[j + 1]);
    a[j] = j > 0 ? lo : 0;
    c[j] = j < Ny - 1 ? up : 0;
    b[j] = -(lo + up) - (j === 0 ? lo : 0) - (j === Ny - 1 ? up : 0);
    d[j] = -G;
  }
  for (let j = 1; j < Ny; j++) {
    const m = a[j] / b[j - 1];
    b[j] -= m * c[j - 1];
    d[j] -= m * d[j - 1];
  }
  const u = new Float64Array(Ny);
  u[Ny - 1] = d[Ny - 1] / b[Ny - 1];
  for (let j = Ny - 2; j >= 0; j--) u[j] = (d[j] - c[j] * u[j + 1]) / b[j];
  return u;
}

/**
 * With a free-slip upper boundary the steady forced flow is half a parabola,
 * u = (G / 2 nu) (4 - (1 - y)^2), with no shear at the top. Started from it,
 * the flow should stay put.
 */
async function testOpenChannel(device, results, create) {
  const Nx = 8, Ny = 32, Nz = 8, nu = 0.05, G = 0.025;
  const flow = create(device, {
    Nx, Ny, Nz, Lx: 2, Lz: 2, ...tanhGrid(Ny, 1.5), nu, forcing: G, upperWall: 'free-slip',
  });
  const profile = (y) => (G / (2 * nu)) * (4 - (1 - y) ** 2);
  const umax = profile(1);
  const state = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let c = 0; c < Nx * Nz; c++) state[4 * (c + Nx * Nz * j)] = profile(flow.yCenters[j]);
  flow.setState(state);
  flow.project();
  flow.advance(0.002, 100);
  const got = await flow.readState();
  const stats = await flow.statistics();
  let moved = 0;
  for (let j = 0; j < Ny; j++)
    for (let c = 0; c < Nx * Nz; c++) {
      const o = 4 * (c + Nx * Nz * j);
      moved = Math.max(moved, Math.abs(got[o] - profile(flow.yCenters[j])), Math.abs(got[o + 1]), Math.abs(got[o + 2]));
    }
  const grid = `${Nx}x${Ny}x${Nz} tanh`;
  // The second-order schemes hold their own discrete steady state, which
  // differs from the exact profile at the level of their truncation error.
  results.push({ test: 'Open channel: departure from the half parabola at t = 0.2', grid, value: moved / umax, limit: flow.wallNormalOrder === 4 ? 1e-4 : 5e-3 });
  // All the driving force is taken by the lower wall: shear = G times the height.
  results.push({ test: 'Open channel: lower wall shear over the driving force', grid, value: Math.abs(stats.wallShear[0] / (2 * G) - 1), limit: flow.wallNormalOrder === 4 ? 1e-3 : 2e-2 });
  results.push({ test: 'Open channel: upper wall shear', grid, value: Math.abs(stats.wallShear[1]) / (2 * G), limit: 1e-6 });
  flow.destroy();
}

/** Forced laminar flow on a stretched grid stays put, and is near the parabola. */
async function testPoiseuille(device, results, create) {
  const Nx = 8, Ny = 32, Nz = 8, nu = 0.05, G = 0.1;
  const flow = create(device, {
    Nx, Ny, Nz, Lx: 2, Lz: 2, ...tanhGrid(Ny, 1.5), nu, forcing: G,
  });
  const umax0 = G / (2 * nu);
  if (flow.wallNormalOrder === 4) {
    // The fourth-order scheme has no simple closed form for its own steady
    // state, but that state is close enough to the parabola to start from
    // it and see how far the solution moves.
    const state = new Float32Array(4 * Nx * Ny * Nz);
    for (let j = 0; j < Ny; j++)
      for (let c = 0; c < Nx * Nz; c++) state[4 * (c + Nx * Nz * j)] = umax0 * (1 - flow.yCenters[j] ** 2);
    flow.setState(state);
    flow.advance(0.002, 100);
    const got = await flow.readState();
    let moved = 0;
    for (let j = 0; j < Ny; j++)
      for (let c = 0; c < Nx * Nz; c++) {
        const o = 4 * (c + Nx * Nz * j);
        moved = Math.max(moved, Math.abs(got[o] - umax0 * (1 - flow.yCenters[j] ** 2)), Math.abs(got[o + 1]), Math.abs(got[o + 2]));
      }
    results.push({ test: 'Poiseuille: departure from the parabola at t = 0.2', grid: `${Nx}x${Ny}x${Nz} tanh`, value: moved / umax0, limit: 1e-4 });
    flow.destroy();
    return;
  }
  const steady = discretePoiseuille(flow, G, nu);
  const state = new Float32Array(4 * Nx * Ny * Nz);
  for (let j = 0; j < Ny; j++)
    for (let c = 0; c < Nx * Nz; c++) state[4 * (c + Nx * Nz * j)] = steady[j];
  flow.setState(state);
  flow.advance(0.002, 100);
  const got = await flow.readState();
  let drift = 0, parabola = 0;
  const umax = G / (2 * nu);
  for (let j = 0; j < Ny; j++) {
    const y = flow.yCenters[j];
    parabola = Math.max(parabola, Math.abs(steady[j] - umax * (1 - y * y)));
    for (let c = 0; c < Nx * Nz; c++) {
      const o = 4 * (c + Nx * Nz * j);
      drift = Math.max(drift, Math.abs(got[o] - steady[j]), Math.abs(got[o + 1]), Math.abs(got[o + 2]));
    }
  }
  const grid = `${Nx}x${Ny}x${Nz} tanh`;
  results.push({ test: 'Poiseuille: drift from discrete steady state', grid, value: drift / umax, limit: 1e-5 });
  results.push({ test: 'Poiseuille: discrete steady state vs parabola', grid, value: parabola / umax, limit: 5e-3 });
  flow.destroy();
}

/**
 * Flow started from rest by a constant pressure gradient: the classical
 * series solution. Checks the time-accurate wall-normal diffusion, the
 * no-slip walls and the forcing.
 */
async function testStartup(device, results, create) {
  const nu = 0.5, G = 1, T = 0.5, dt = 0.002;
  const exact = (y) => {
    let u = (G / (2 * nu)) * (1 - y * y);
    for (let n = 0; n < 60; n++) {
      const m = 2 * n + 1;
      u -=
        ((16 * G * (n % 2 ? -1 : 1)) / (nu * Math.PI ** 3 * m ** 3)) *
        Math.cos((m * Math.PI * y) / 2) *
        Math.exp((-m * m * Math.PI * Math.PI * nu * T) / 4);
    }
    return u;
  };
  const errors = [];
  const sizes = [16, 32];
  for (const Ny of sizes) {
    const flow = create(device, {
      Nx: 4, Ny, Nz: 4, Lx: 4, Lz: 4, ...uniformGrid(Ny), nu, forcing: G,
    });
    flow.setState(new Float32Array(4 * 16 * Ny));
    flow.advance(dt, Math.round(T / dt));
    const got = await flow.readState();
    let err = 0;
    for (let j = 0; j < Ny; j++) err = Math.max(err, Math.abs(got[4 * 16 * j] - exact(flow.yCenters[j])));
    errors.push(err / exact(0));
    flow.destroy();
  }
  sizes.forEach((Ny, s) =>
    results.push({ test: 'start-up from rest: relative error at t = 0.5', grid: `4x${Ny}x4`, value: errors[s], limit: 1e-2 })
  );
  results.push({
    test: 'start-up from rest: observed order in y',
    grid: '16 -> 32',
    value: Math.log2(errors[0] / errors[1]),
    limit: 1.8,
    atLeast: true,
  });
}


/**
 * A small Tollmien-Schlichting wave at Re = 7500, alpha = 1 must grow at the
 * rate linear theory gives. This is a demanding test of a Navier-Stokes
 * code: the growth is a small difference between production at the critical
 * layer and viscous dissipation at the wall, and any numerical dissipation
 * turns it into decay.
 */
async function testTollmienSchlichting(device, results, create) {
  // The eigenvalue itself, against Orszag (1971).
  const c = orrSommerfeldSpectrum({ re: 10000, alpha: 1 })[0];
  results.push({
    test: 'Orr-Sommerfeld eigenvalue vs Orszag (Re = 10000)',
    grid: 'Chebyshev 96',
    value: Math.hypot(c.re - 0.23752649, c.im - 0.00373967),
    limit: 2e-8,
  });

  const re = 7500, alpha = 1;
  const mode = orrSommerfeldMode({ re, alpha });
  const theory = 2 * mode.growthRate;
  const errors = [];
  const grids = [[32, 64], [64, 128]];
  let fourth = false;
  for (const [Nx, Ny] of grids) {
    const flow = create(device, laminarOptions({
      re, Nx, Ny, Nz: 4, Lx: TAU / alpha, Lz: 1, stretch: 1.5,
    }));
    flow.setState(wavePerturbedPoiseuille(flow, [{ mode, amplitude: 1e-3 }]));
    flow.project();
    fourth = flow.wallNormalOrder === 4;
    // Energy of the departure from the streamwise mean, in double precision.
    const logEnergy = async () => {
      const s = await flow.readState();
      const plane = Nx * 4;
      let e = 0;
      for (let j = 0; j < Ny; j++) {
        let mean = 0;
        for (let q = 0; q < plane; q++) mean += s[4 * (q + plane * j)];
        mean /= plane;
        for (let q = 0; q < plane; q++) {
          const o = 4 * (q + plane * j);
          e += (s[o] - mean) ** 2 * flow.heights[j] + s[o + 1] ** 2 * flow.faceSpacings[j] + s[o + 2] ** 2 * flow.heights[j];
        }
      }
      return Math.log(e);
    };
    // Sample every two time units to t = 40 and fit the slope after t = 10.
    // The step is 0.05 unless the scheme needs a smaller one.
    const per = Math.max(40, Math.ceil(2 / flow.stableTimeStep(await flow.statistics(), 0.5)));
    let sx = 0, sy = 0, sxx = 0, sxy = 0, m = 0;
    for (let n = 0; n <= 20; n++) {
      if (flow.time >= 10 - 1e-9) {
        const t = flow.time, y = await logEnergy();
        sx += t; sy += y; sxx += t * t; sxy += t * y; m++;
      }
      flow.advance(2 / per, per);
    }
    errors.push(Math.abs((m * sxy - sx * sy) / (m * sxx - sx * sx) - theory) / theory);
    flow.destroy();
  }
  grids.forEach(([Nx, Ny], s) =>
    results.push({
      test: 'Tollmien-Schlichting wave: relative error in growth rate',
      grid: `${Nx}x${Ny}x4 tanh`,
      value: errors[s],
      // Second order across the channel leaves errors of tens of percent on
      // these grids; fourth order should be well under one percent.
      limit: fourth ? (s === 0 ? 0.01 : 0.003) : s === 0 ? 0.4 : 0.1,
    })
  );
  results.push({
    test: 'Tollmien-Schlichting wave: observed order',
    grid: '32x64 -> 64x128',
    value: Math.log2(errors[0] / errors[1]),
    limit: fourth ? 2.5 : 1.7,
    atLeast: true,
  });
}

/**
 * The Fourier solvers can work in a frame of reference that moves along the
 * channel. A run in which the grid travels a whole number of cells must
 * reproduce the run on a grid at rest, moved by that many cells. Nothing in
 * the discretisation in space differs between the two, so they agree to
 * rounding and to the small difference in how the time integrator treats
 * the extra term.
 */
async function testMovingFrame(device, results, create) {
  const Nx = 32, Ny = 24, Nz = 16, steps = 40, dt = 0.01, cells = 3;
  const run = async (travel) => {
    const flow = create(device, {
      Nx, Ny, Nz, Lx: TAU, Lz: TAU, ...tanhGrid(Ny, 1.5), nu: 0.01,
    });
    if (!flow.bestFrameSpeed) { flow.destroy(); return null; }
    // A mean flow along the channel, for the frame to keep up with.
    flow.setState(fillState(flow, { ...smoothField, u: (x, y, z) => smoothField.u(x, y, z) + 1.5 * (1 - y * y) }));
    flow.sim.frameSpeed = (travel * flow.dx) / (steps * dt);
    flow.advance(dt, steps);
    const state = await flow.readState();
    const offset = flow.sim.frameOffset;
    flow.destroy();
    return { state, offset };
  };
  const rest = await run(0);
  if (!rest) return;
  const moving = await run(cells);
  let difference = 0;
  for (let j = 0; j < Ny; j++)
    for (let k = 0; k < Nz; k++)
      for (let i = 0; i < Nx; i++) {
        const here = 4 * (i + Nx * (k + Nz * j));
        const there = 4 * (((i + cells) % Nx) + Nx * (k + Nz * j));
        for (let c = 0; c < 3; c++) difference = Math.max(difference, Math.abs(moving.state[here + c] - rest.state[there + c]));
      }
  const grid = `${Nx}x${Ny}x${Nz} tanh`;
  results.push({ test: 'moving frame: difference from the frame at rest / max speed', grid, value: difference / maxSpeed(rest.state), limit: 1e-5 });
  results.push({ test: 'moving frame: error in the distance travelled, in cells', grid, value: Math.abs(moving.offset / (TAU / Nx) - cells), limit: 1e-9 });
}

/**
 * Run the whole suite. Returns rows of { test, grid, value, limit, pass }.
 *
 * @param {'fourier'|'fourier-second'|'finite-difference'} [method] - which
 *   solver to test; see `FLOW_METHODS`
 * @param {Object} [opts]
 * @param {string[]} [opts.only] - names of the tests to run; all by default
 */
/**
 * The starting fields of the scenarios are built on the GPU as sums of
 * separable terms. Each is compared here with the direct statement of its
 * formula, first summed on the CPU, which checks the terms, and then as the
 * GPU builds it, which checks the shader. Both differences are relative to
 * the largest velocity and should be at the rounding error of single
 * precision. Every case includes the weak background disturbance, at a ten
 * thousandth of the mean flow, so an error of that size would show.
 */
async function testInitialFields(device, results, create) {
  const Nx = 32, Ny = 24, Nz = 16;
  const grid = { Nx, Ny, Nz };
  const kType = { re: 5000, alpha: 1.12, beta: 2.1, amplitude2d: 0.03, amplitude3d: 0.001, phase: 0.4, N: 48 };
  const local = { amplitude: 0.15, lx: 0.8, lz: 0.35, p: 2, q: 5 };
  const cases = [
    {
      options: channelOptions({ reTau: 180, ...grid, Lx: Math.PI, Lz: Math.PI / 2 }), noise: 2.3e-3,
      direct: (flow) => perturbedChannel(flow, { amplitude: 0.2 }),
      terms: (flow) => perturbedChannelTerms(flow, { amplitude: 0.2 }),
    },
    {
      options: laminarOptions({ re: 3000, ...grid, Lx: 4 * Math.PI, Lz: Math.PI }), noise: 1e-4,
      direct: (flow) => localizedDisturbance(flow, local),
      terms: (flow) => localizedDisturbanceTerms(flow, local),
    },
    {
      options: kTypeOptions({ ...kType, ...grid }), noise: 1e-4,
      direct: (flow) => kTypeDisturbance(flow, kType).state,
      terms: (flow) => kTypeDisturbanceTerms(flow, kType).terms,
    },
  ];
  let fromFormula = 0, onGpu = 0;
  for (const { options, noise, direct, terms } of cases) {
    const flow = create(device, options);
    const expected = addBackgroundDisturbance(flow, direct(flow), { amplitude: noise });
    const all = [...terms(flow), ...backgroundDisturbanceTerms(flow, { amplitude: noise })];
    const summed = evaluateTerms(flow, all);
    fillTerms(device, flow, all);
    const built = await flow.readState();
    let scale = 0, a = 0, b = 0;
    for (let n = 0; n < expected.length; n++) {
      scale = Math.max(scale, Math.abs(expected[n]));
      a = Math.max(a, Math.abs(summed[n] - expected[n]));
      b = Math.max(b, Math.abs(built[n] - expected[n]));
    }
    fromFormula = Math.max(fromFormula, a / scale);
    onGpu = Math.max(onGpu, b / scale);
    flow.destroy();
  }
  const label = `${Nx}x${Ny}x${Nz}, three scenarios`;
  results.push({ test: 'starting fields as separable terms: max difference from the formulas / max velocity', grid: label, value: fromFormula, limit: 5e-7 });
  results.push({ test: 'starting fields built on the GPU: max difference from the formulas / max velocity', grid: label, value: onGpu, limit: 2e-6 });
}

export async function validateChannelFlow(device, method = 'fourier', { only = null } = {}) {
  // A factory may be passed in place of a name, to test a variant.
  const create = typeof method === 'function' ? method : FACTORIES[method];
  const results = [];
  const tests = {
    divergence: testDivergence,
    taylorGreen: testTaylorGreen,
    energy: testEnergy,
    poiseuille: testPoiseuille,
    openChannel: testOpenChannel,
    startup: testStartup,
    tollmienSchlichting: testTollmienSchlichting,
    movingFrame: testMovingFrame,
    initialFields: testInitialFields,
  };
  // `only` restricts the run to the named tests, for a quick check of one.
  for (const [name, test] of Object.entries(tests)) {
    if (!only || only.includes(name)) await test(device, results, create);
  }
  for (const r of results) {
    r.pass = Number.isFinite(r.value) && (r.atLeast ? r.value >= r.limit : r.value <= r.limit);
  }
  return results;
}

async function readFloats(device, buffer, byteLength) {
  const staging = device.createBuffer({
    size: byteLength,
    usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
  });
  const encoder = device.createCommandEncoder();
  encoder.copyBufferToBuffer(buffer, 0, staging, 0, byteLength);
  device.queue.submit([encoder.finish()]);
  await staging.mapAsync(GPUMapMode.READ);
  const out = new Float32Array(staging.getMappedRange().slice(0));
  staging.unmap();
  staging.destroy();
  return out;
}

/** Q from an analytic velocity field, away from the walls. */
async function testQField(device, results, create) {
  const { sin, cos } = Math;
  const errors = [];
  const sizes = [32, 64];
  for (const N of sizes) {
    const flow = create(device, {
      Nx: N, Ny: N, Nz: N, Lx: TAU, Lz: TAU, ...uniformGrid(N), nu: 0,
    });
    // Written straight into the physical state: the field is not free of
    // divergence, and only the Q computation is under test.
    device.queue.writeBuffer(flow.state, 0, fillState(flow, {
      u: (x, y, z) => cos(x) * sin(2 * y),
      v: (x, y, z) => sin(x) * (1 - y * y),
      w: (x, y, z) => cos(z + y) * sin(x),
    }));
    const surface = createQCriterion(device, flow);
    const encoder = device.createCommandEncoder();
    surface.extract(encoder, 0);
    device.queue.submit([encoder.finish()]);
    const q = await readFloats(device, surface.q, flow.cells * 8);
    let err = 0, scale = 0;
    for (let j = 2; j < N - 2; j++)
      for (let k = 0; k < N; k++)
        for (let i = 0; i < N; i++) {
          const x = (i + 0.5) * flow.dx, y = flow.yCenters[j], z = (k + 0.5) * flow.dz;
          const ux = -sin(x) * sin(2 * y), uy = 2 * cos(x) * cos(2 * y);
          const vx = cos(x) * (1 - y * y), vy = -2 * y * sin(x);
          const wz = -sin(z + y) * sin(x);
          // uz and vz vanish, so the terms with wx and wy drop out.
          const exact = -0.5 * (ux * ux + vy * vy + wz * wz) - uy * vx;
          err = Math.max(err, Math.abs(q[2 * (i + N * (k + N * j))] - exact));
          scale = Math.max(scale, Math.abs(exact));
        }
    errors.push(err / scale);
    surface.destroy();
    flow.destroy();
  }
  sizes.forEach((N, s) =>
    results.push({ test: 'Q of an analytic field: relative error', grid: `${N}^3`, value: errors[s], limit: 0.05 })
  );
  results.push({
    test: 'Q of an analytic field: observed order',
    grid: '32 -> 64',
    value: Math.log2(errors[0] / errors[1]),
    limit: 1.8,
    atLeast: true,
  });
}

/**
 * Marching cubes on a sphere: the mesh must be closed (every edge shared by
 * exactly two triangles), have the right area, and carry outward normals.
 */
async function testSphere(device, results) {
  const N = 32, R = 0.6, centre = [1, 0, 1];
  const flow = createChannelFlow(device, {
    Nx: N, Ny: N, Nz: N, Lx: 2, Lz: 2, ...uniformGrid(N), nu: 0,
  });
  const surface = createQCriterion(device, flow);
  const field = new Float32Array(2 * flow.cells);
  for (let j = 0; j < N; j++)
    for (let k = 0; k < N; k++)
      for (let i = 0; i < N; i++) {
        const x = (i + 0.5) * flow.dx - centre[0];
        const y = flow.yCenters[j] - centre[1];
        const z = (k + 0.5) * flow.dz - centre[2];
        field[2 * (i + N * (k + N * j))] = R * R - (x * x + y * y + z * z);
      }
  device.queue.writeBuffer(surface.q, 0, field);
  const encoder = device.createCommandEncoder();
  surface.extract(encoder, 0, { computeQ: false });
  device.queue.submit([encoder.finish()]);
  const count = await surface.vertexCount();
  const v = await readFloats(device, surface.vertices, count * VERTEX_BYTES);

  const key = (n) => [0, 1, 2].map((c) => Math.round(v[8 * n + c] * 1e4)).join(',');
  const edges = new Map();
  let area = 0, inward = 0;
  for (let t = 0; t < count; t += 3) {
    const p = [0, 1, 2].map((n) => [v[8 * (t + n)], v[8 * (t + n) + 1], v[8 * (t + n) + 2]]);
    const a = p[1].map((c, d) => c - p[0][d]);
    const b = p[2].map((c, d) => c - p[0][d]);
    area += 0.5 * Math.hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]);
    for (let n = 0; n < 3; n++) {
      const e = [key(t + n), key(t + ((n + 1) % 3))].sort().join('|');
      edges.set(e, (edges.get(e) ?? 0) + 1);
      // The stored gradient points inward; it must oppose the radius.
      const o = 8 * (t + n);
      const dot = v[o + 4] * (v[o] - centre[0]) + v[o + 5] * (v[o + 1] - centre[1]) + v[o + 6] * (v[o + 2] - centre[2]);
      if (dot >= 0) inward++;
    }
  }
  let open = 0;
  for (const n of edges.values()) if (n !== 2) open++;
  const grid = `${N}^3`;
  results.push({ test: 'marching cubes sphere: triangles', grid, value: count / 3, limit: 100, atLeast: true });
  results.push({ test: 'marching cubes sphere: edges not shared by two triangles', grid, value: open, limit: 0 });
  results.push({ test: 'marching cubes sphere: relative area error', grid, value: Math.abs(area / (4 * Math.PI * R * R) - 1), limit: 0.02 });
  results.push({ test: 'marching cubes sphere: wrongly oriented normals', grid, value: inward, limit: 0 });
  surface.destroy();
  flow.destroy();
}

/**
 * Validation of the Q-criterion field and the isosurface extraction.
 *
 * @param {'fourier'|'finite-difference'} [method] - whose velocity layout
 *   the Q field is computed from
 */
export async function validateQCriterion(device, method = 'fourier') {
  const create = FACTORIES[method];
  const results = [];
  await testQField(device, results, create);
  await testSphere(device, results);
  for (const r of results) {
    r.pass = Number.isFinite(r.value) && (r.atLeast ? r.value >= r.limit : r.value <= r.limit);
  }
  return results;
}

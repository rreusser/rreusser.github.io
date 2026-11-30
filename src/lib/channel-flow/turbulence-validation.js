/**
 * Comparison of a turbulent channel's statistics, averaged over time, with
 * the reference simulation of Moser, Kim & Mansour (1999) at Re_tau = 178.
 *
 * Unlike the tests in `validation.js`, this has no exact answer: the flow
 * is chaotic, an average over a finite time and a finite box has a
 * sampling error, and the limits below allow for it.
 */

import { CHANNEL_180 } from './reference-channel-180.js';

/**
 * The run the limits were chosen for: the box in multiples of pi, the
 * grid, the time left for the flow to settle and the least time to
 * average over, both in half-heights per friction velocity.
 */
export const VALIDATION_RUN = {
  reTau: 180,
  box: { x: 2, z: 1 },
  points: { Nx: 128, Ny: 128, Nz: 128 },
  settle: 8,
  duration: 12,
};

function interpolate(xs, ys, x) {
  const n = xs.length;
  if (x <= xs[0]) return ys[0];
  if (x >= xs[n - 1]) return ys[n - 1];
  let i = 1;
  while (xs[i] < x) i++;
  const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
  return ys[i - 1] + t * (ys[i] - ys[i - 1]);
}

const largest = (values) => values.reduce((a, b) => Math.max(a, b), -Infinity);

/** Relative limits on each compared quantity; see `compareWithReference`. */
export const TURBULENCE_LIMITS = {
  wallShear: 0.02,
  bulkVelocity: 0.02,
  centreline: 0.02,
  meanProfile: 0.03,
  uRms: 0.06,
  vRms: 0.05,
  wRms: 0.05,
  shearStress: 0.04,
  // The slowest to converge: 2.7% after 10 time units and 2.0% after 12 in
  // the run the limits were set from.
  stressBalance: 0.04,
};

/**
 * Compare averaged profiles (from `createTimeAverage().profiles`) with the
 * reference. Returns rows { pass, test, grid, computed, reference, value,
 * limit }, where `value` is the relative difference that `limit` bounds.
 */
export function compareWithReference(profiles, { grid = '', reference = CHANNEL_180, limits = TURBULENCE_LIMITS } = {}) {
  const { centres, faces } = profiles;
  const rows = [];
  const row = (test, computed, known, value, limit) =>
    rows.push({ pass: value <= limit, test, grid, computed, reference: known, value, limit });
  const relative = (test, computed, known, limit) =>
    row(test, computed, known, Math.abs(computed - known) / Math.abs(known), limit);

  const shear = 0.5 * (profiles.wallShear[0] + profiles.wallShear[1]);
  relative('wall shear stress against the driving force', shear, 1, limits.wallShear);
  relative('bulk velocity', profiles.bulkVelocity, reference.bulkVelocity, limits.bulkVelocity);
  relative('centreline velocity', profiles.centreline, reference.centreline, limits.centreline);

  // The mean profile everywhere, against the centreline velocity.
  let worst = 0;
  for (const d of centres) {
    worst = Math.max(worst, Math.abs(d.u - interpolate(reference.yPlus, reference.u, d.yPlus)));
  }
  row('mean velocity profile, largest difference', worst, 0, worst / reference.centreline, limits.meanProfile);

  const rms = (values) => Math.sqrt(largest(values));
  relative('peak rms of u', rms(centres.map((d) => d.uu)), rms(reference.uu), limits.uRms);
  relative('peak rms of v', rms(faces.map((d) => d.vv)), rms(reference.vv), limits.vRms);
  relative('peak rms of w', rms(centres.map((d) => d.ww)), rms(reference.ww), limits.wRms);
  relative(
    'peak Reynolds shear stress',
    largest(centres.map((d) => -d.uv)),
    largest(reference.uv.map((v) => -v)),
    limits.shearStress
  );

  // In a settled flow the viscous and Reynolds shear stresses add up to a
  // straight line from one wall to the other.
  const balance = largest(profiles.total.map((d) => Math.abs(d.stress + d.y)));
  row('total shear stress, departure from a straight line', balance, 0, balance, limits.stressBalance);
  return rows;
}

/**
 * Average over time of the plane-averaged statistics that the solvers'
 * `statistics()` returns, for a channel between two walls.
 *
 * Each sample is weighted by the time since the one before it, so that the
 * average does not depend on how often the flow happens to be sampled or
 * on a time step that changes. The first sample after a reset only marks
 * the start of the interval.
 */

const FIELDS = ['u', 'w', 'uu', 'vv', 'ww', 'uv'];

/**
 * @param {number} Ny - number of cells across the channel
 */
export function createTimeAverage(Ny) {
  const sums = Object.fromEntries(FIELDS.map((name) => [name, new Float64Array(Ny)]));
  const state = { start: null, end: null, samples: 0, weight: 0, shear: [0, 0], bulk: 0 };

  return {
    /** Time of the first sample, or null before there is one. */
    get start() { return state.start; },
    /** Time of the latest sample. */
    get end() { return state.end; },
    get samples() { return state.samples; },
    /** Length of time averaged over. */
    get duration() { return state.weight; },

    reset() {
      for (const name of FIELDS) sums[name].fill(0);
      Object.assign(state, { start: null, end: null, samples: 0, weight: 0, shear: [0, 0], bulk: 0 });
    },

    /** Add the result of a solver's `statistics()`. */
    add(stats) {
      if (state.start === null) {
        state.start = state.end = stats.time;
        return;
      }
      const weight = stats.time - state.end;
      if (!(weight > 0)) return;
      for (const name of FIELDS) {
        const sum = sums[name];
        const values = stats[name];
        for (let j = 0; j < Ny; j++) sum[j] += weight * values[j];
      }
      state.shear[0] += weight * stats.wallShear[0];
      state.shear[1] += weight * stats.wallShear[1];
      state.bulk += weight * stats.bulkVelocity;
      state.weight += weight;
      state.end = stats.time;
      state.samples++;
    },

    /**
     * The averaged profiles in wall units, with the two halves of the
     * channel averaged together, or null before there is anything to
     * average. The friction velocity is that of the averaged wall shear.
     *
     * `centres` holds { yPlus, u, uu, ww, uv } at the cell centres of the
     * lower half, where uu and ww are variances and uv is the Reynolds
     * shear stress <u v>, negative in the lower half. `faces` holds
     * { yPlus, vv } at the cell faces from the wall to the centre.
     * `total` holds { y, stress }, the viscous plus the Reynolds shear
     * stress across the whole channel, over the wall shear; in a settled
     * flow it falls linearly from 1 on the lower wall to -1 on the upper.
     *
     * @param {Object} grid - { yCenters, yFaces } of the flow
     * @param {number} nu - kinematic viscosity
     */
    profiles({ yCenters, yFaces }, nu) {
      if (!(state.weight > 0)) return null;
      const mean = (name) => Float64Array.from(sums[name], (sum) => sum / state.weight);
      const u = mean('u'), w = mean('w'), uu = mean('uu'), vv = mean('vv'), ww = mean('ww'), uv = mean('uv');
      const wallShear = state.shear.map((sum) => sum / state.weight);
      const shear = 0.5 * (wallShear[0] + wallShear[1]);
      const uTau = Math.sqrt(Math.max(shear, 1e-12));
      const scale = uTau / nu;
      const half = Ny >> 1;
      const mirror = (j) => Ny - 1 - j;
      const centres = Array.from({ length: half }, (_, j) => {
        const m = mirror(j);
        return {
          yPlus: (yCenters[j] - yFaces[0]) * scale,
          u: (0.5 * (u[j] + u[m])) / uTau,
          uu: (0.5 * (uu[j] - u[j] * u[j] + uu[m] - u[m] * u[m])) / shear,
          ww: (0.5 * (ww[j] - w[j] * w[j] + ww[m] - w[m] * w[m])) / shear,
          // Odd about the centre of the channel.
          uv: (0.5 * (uv[j] - uv[m])) / shear,
        };
      });
      // v^2 of cell j belongs to the face below it; the wall carries none.
      const faces = Array.from({ length: half + 1 }, (_, j) => ({
        yPlus: (yFaces[j] - yFaces[0]) * scale,
        vv: j === 0 ? 0 : (0.5 * (vv[j] + vv[Ny - j])) / shear,
      }));
      const total = [];
      for (let j = 1; j < Ny - 1; j++) {
        const a = yCenters[j - 1], b = yCenters[j], c = yCenters[j + 1];
        const slope =
          (u[j - 1] * (b - c)) / ((a - b) * (a - c)) +
          (u[j] * (2 * b - a - c)) / ((b - a) * (b - c)) +
          (u[j + 1] * (b - a)) / ((c - a) * (c - b));
        total.push({ y: b, stress: (nu * slope - uv[j]) / shear });
      }
      return {
        start: state.start,
        end: state.end,
        samples: state.samples,
        wallShear,
        frictionVelocity: uTau,
        reTau: scale * 0.5 * (yFaces[Ny] - yFaces[0]),
        bulkVelocity: state.bulk / state.weight / uTau,
        centreline: (0.5 * (u[half - 1] + u[half])) / uTau,
        centres,
        faces,
        total,
      };
    },
  };
}

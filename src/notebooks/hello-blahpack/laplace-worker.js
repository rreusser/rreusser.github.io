// Runs the AAA-Laplace solve off the main thread so dragging a corner
// never blocks the page. laplace-bundle.js is built by bundles/build.mjs.
import { laplace } from './laplace-bundle.js';

self.onmessage = (e) => {
  const { id, boundary, values, vertices, options, check } = e.data;
  try {
    const t0 = performance.now();
    const r = laplace(boundary, values, vertices, options);
    const ms = performance.now() - t0;
    // Error on an independent sample of the boundary, not the fitted points.
    let checkError = 0;
    if (check) {
      for (let j = 0; j < check.points.length; j++) {
        checkError = Math.max(checkError, Math.abs(r.evaluate(check.points[j]) - check.values[j]));
      }
    }
    self.postMessage({
      id,
      ms,
      result: {
        smoothCoeffs: r.smoothCoeffs,
        singularCoeffs: r.singularCoeffs,
        poles: r.poles,
        allPoles: r.allPoles,
        b0: r.b0,
        center: r.center,
        imCorr: r.imCorr,
        maxError: r.maxError,
        M: boundary.length,
        checkError,
        checkPoints: check ? check.points.length : 0,
        N: r.N,
        exterior: !!r.exterior,
      },
    });
  } catch (err) {
    self.postMessage({ id, error: String(err && err.stack || err) });
  }
};

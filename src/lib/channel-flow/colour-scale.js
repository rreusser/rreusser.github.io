/**
 * Colour scales for the views of the structures. A scale is handed to a
 * shader as a few evenly spaced colours, between which it interpolates, so
 * that any scale can be used without the shader knowing its formula.
 */

/** Colours per scale. */
export const COLOUR_STOPS = 16;

/**
 * The stops of a scale as the shaders take them: COLOUR_STOPS colours of
 * four floats each, RGB in [0, 1] and one unused.
 *
 * @param {(t: number) => number[]} colour - RGB in [0, 1] at t in [0, 1]
 */
export function colourStops(colour) {
  const stops = new Float32Array(4 * COLOUR_STOPS);
  for (let i = 0; i < COLOUR_STOPS; i++) {
    const [r, g, b] = colour(i / (COLOUR_STOPS - 1));
    stops.set([r, g, b, 1], 4 * i);
  }
  return stops;
}

// Polynomial fit to viridis, the default scale.
const VIRIDIS = [
  [0.2777273272234177, 0.005407344544966578, 0.3340998053353061],
  [0.1050930431085774, 1.404613529898575, 1.384590162594685],
  [-0.3308618287255563, 0.214847559468213, 0.09509516302823659],
  [-4.634230498983486, -5.799100973351585, -19.33244095627987],
  [6.228269936347081, 14.17993336680509, 56.69055260068105],
  [4.776384997670288, -13.74514537774601, -65.35303263337234],
  [-5.435455855934631, 4.645852612178535, 26.3124352495832],
];

export const VIRIDIS_STOPS = colourStops((t) =>
  [0, 1, 2].map((c) => {
    let value = 0;
    for (let n = VIRIDIS.length - 1; n >= 0; n--) value = value * t + VIRIDIS[n][c];
    return Math.min(1, Math.max(0, value));
  })
);

/**
 * WGSL for `colourScale(t)`, which raises t in [0, 1] to a power and looks
 * the result up in the scale. A power above one spreads out the colours of
 * values near one; a power below one, those near zero.
 *
 * @param {string} ramp - expression for the array<vec4f, COLOUR_STOPS>
 * @param {string} power - expression for the exponent
 */
export const colourScaleWGSL = (ramp, power) => /* wgsl */ `
fn colourScale(t: f32) -> vec3f {
  let x = pow(clamp(t, 0.0, 1.0), max(${power}, 1e-3)) * ${(COLOUR_STOPS - 1).toFixed(1)};
  let i = min(u32(x), ${COLOUR_STOPS - 2}u);
  return mix(${ramp}[i].rgb, ${ramp}[i + 1u].rgb, x - f32(i));
}
`;

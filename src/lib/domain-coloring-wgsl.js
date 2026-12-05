export function createPolarDomainColoringShaderWGSL({
  magnitudeOctaves = 8,
  phaseOctaves = 8,
  phaseMultiplier = 1,
  bias1 = 0.0,
  bias2 = 0.0
} = {}) {

  // prettier-ignore
  var shader = `
const PI: f32 = 3.141592653589793238;
const HALF_PI_INV: f32 = 0.15915494309;

fn hypot(z: vec2f) -> f32 {
  var x: f32 = abs(z.x);
  let y: f32 = abs(z.y);
  let t: f32 = min(x, y);
  x = max(x, y);
  let t2: f32 = t / x;
  return x * sqrt(1.0 + t2 * t2);
}

fn rainbow(p: vec2f) -> vec4f {
  // A rainbow colorscale with p in [0, 1] x [0, 1]
  let theta: f32 = p.x * (2.0 * ${Math.PI});
  let c: f32 = cos(theta);
  let s: f32 = sin(theta);
  return vec4f(
    mat3x3f(vec3f( 0.5230851 ,  0.56637411,  0.46725319),
            vec3f( 0.12769652,  0.14082407,  0.13691271),
            vec3f(-0.25934743, -0.12121582,  0.2348705 )) *
    vec3f(1.0, p.y * 2.0 - 1.0, s) +
    mat3x3f(vec3f( 0.3555664 , -0.11472876, -0.01250831),
            vec3f( 0.15243126, -0.03668075,  0.0765231 ),
            vec3f(-0.00192128, -0.01350681, -0.0036526 )) *
    vec3f(c, s * c, c * c - s * s),
    1.0
  );
}

fn complexContouringGridFunction(x: f32) -> f32 {
  return 4.0 * abs(fract(x - 0.5) - 0.5);
}

fn domainColoringContrastFunction(x_in: f32, power: f32) -> f32 {
  let x: f32 = 2.0 * x_in - 1.0;
  return 0.5 + 0.5 * pow(abs(x), power) * sign(x);
}

fn domainColoring(f_df: vec4f,
                  steps: vec2f,
                  scale: vec2f,
                  gridOpacity: vec2f,
                  shadingOpacity: vec2f,
                  lineWidth: f32,
                  lineFeather: f32,
                  gridColor: vec3f,
                  contrastPower: f32,
                  shadingAmount: f32
) -> vec4f {
  var invlog2base: f32;
  var logspacing: f32;
  var logtier: f32;
  var n: f32;
  var invSteps: f32;

  let res: vec2f = scale * vec2f(1.0, 1.0 / 6.28) * 20.0 * steps;

  // Complex argument, scaled to the range [0, 4]
  let carg: f32 = atan2(f_df.y, f_df.x) * HALF_PI_INV * ${phaseMultiplier.toFixed(1)};

  // Reciprocal of the complex magnitude
  let cmagRecip: f32 = 1.0 / hypot(f_df.xy);

  // Normalize z before using it to compute the magnitudes. Without this we lose half
  // of the floating point range due to overflow.
  let znorm: vec2f = f_df.xy * cmagRecip;

  // Computed as d|f| / dz, evaluated in the +real direction (though any direction works)
  // This is really just the following (thanks, @neozhaoliang!)
  let cmagGradientMag: f32 = hypot(f_df.zw);

  let cargGradientMag: f32 = cmagGradientMag * cmagRecip;

  // Shade at logarithmically spaced magnitudes
  let mappedCmag: f32 = -log2(cmagRecip);
  let mappedCmagGradientMag: f32 = cmagGradientMag * cmagRecip;

  // Magnitude steps
  invlog2base = 1.0 / log2(steps.x);
  logspacing = log2(mappedCmagGradientMag * res.x) * invlog2base;
  logspacing = clamp(logspacing, -50.0, 50.0);
  logtier = floor(logspacing);
  n = log2(abs(mappedCmag)) * invlog2base - logtier;

  invSteps = 1.0 / steps.x;
  var magOctave0: f32 = pow(steps.x, n) * sign(mappedCmag);

  ${[...Array(magnitudeOctaves - 1).keys()]
    .map(i => `var magOctave${i + 1}: f32 = magOctave${i} * invSteps;`)
    .join('\n  ')}

  ${[...Array(magnitudeOctaves + 1).keys()]
    .map(
      i =>
        `let magWeight${i}: f32 = ${
          i === 0 || i === magnitudeOctaves
            ? '1e-4'
            : (1 + i * bias1 + bias2 * Math.pow(i, 2)).toFixed(2)
        };`
    )
    .join('\n  ')}

  let width1: f32 = max(0.0, lineWidth - lineFeather);
  let width2: f32 = lineWidth + lineFeather;

  var w: f32;
  var scaleFactor: f32;
  var value: f32;
  var gridValue: f32;
  var totalWeight: f32 = 0.0;
  var magnitudeGrid: f32 = 0.0;
  var magnitudeShading: f32 = 0.0;
  scaleFactor = pow(steps.x, logtier) / cargGradientMag * 0.25;

  ${[...Array(magnitudeOctaves).keys()]
    .map(
      i =>
        `w = mix(magWeight${i}, magWeight${i + 1}, 1.0 - logspacing + logtier);
  totalWeight += w;
  gridValue = complexContouringGridFunction(magOctave${i}) * scaleFactor;
  magnitudeGrid += w * smoothstep(width1, width2, gridValue);
  value = fract(-magOctave${i});
  magnitudeShading += w * (0.5 + (domainColoringContrastFunction(value, contrastPower) - 0.5) * min(1.0, gridValue * 1.5));
  scaleFactor *= steps.x;
  `
    )
    .join('\n  ')}

  magnitudeGrid /= totalWeight;
  magnitudeShading /= totalWeight;

  // Phase steps
  invlog2base = 1.0 / log2(steps.y);
  logspacing = log2(cargGradientMag * ${phaseMultiplier.toFixed(1)} * res.y) * invlog2base;
  logspacing = clamp(logspacing, -50.0, 50.0);
  logtier = floor(logspacing);
  n = log2(abs(carg) + 1.0) * invlog2base - logtier;

  invSteps = 1.0 / steps.y;
  var phaseOctave0: f32 = pow(steps.y, n) * sign(carg);

  ${[...Array(phaseOctaves - 1).keys()]
    .map(i => `var phaseOctave${i + 1}: f32 = phaseOctave${i} * invSteps;`)
    .join('\n  ')}

  ${[...Array(phaseOctaves + 1).keys()]
    .map(
      i =>
        `let phaseWeight${i}: f32 = ${
          i === 0 || i === phaseOctaves
            ? '1e-4'
            : (1 + i * bias1 + bias2 * Math.pow(i, 2)).toFixed(4)
        };`
    )
    .join('\n  ')}

  totalWeight = 0.0;

  var phaseShading: f32 = 0.0;
  var phaseGrid: f32 = 0.0;
  scaleFactor = pow(steps.y, logtier) / (cargGradientMag * ${phaseMultiplier.toFixed(1)}) * 2.0;

  ${[...Array(phaseOctaves).keys()]
    .map(
      i =>
        `w = mix(phaseWeight${i}, phaseWeight${i + 1}, 1.0 - logspacing + logtier);
  totalWeight += w;
  gridValue = complexContouringGridFunction(phaseOctave${i}) * scaleFactor;
  phaseGrid += w * smoothstep(width1, width2, gridValue);
  value = fract(phaseOctave${i});
  phaseShading += w * (0.5 + (domainColoringContrastFunction(value, contrastPower) - 0.5) * min(1.0, gridValue * 1.5));
  scaleFactor *= steps.y;
  `
    )
    .join('\n  ')}

  phaseGrid /= totalWeight;
  phaseShading /= totalWeight;

  var grid: f32 = 1.0;
  grid = min(grid, 1.0 - (1.0 - magnitudeGrid) * gridOpacity.x);
  grid = min(grid, 1.0 - (1.0 - phaseGrid) * gridOpacity.y);

  let shading: f32 = 0.5 + (shadingOpacity.y * (0.5 - phaseShading)) + shadingOpacity.x * (magnitudeShading - 0.5);

  var result: vec3f = mix(
    vec3f(1.0),
    rainbow(vec2f(carg / ${phaseMultiplier.toFixed(1)} - 0.25, shading)).rgb,
    shadingAmount
  );

  result = mix(gridColor, result, grid);

  return vec4f(result, 1.0);
}`;
  return shader;
}

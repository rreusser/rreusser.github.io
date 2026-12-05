// Rectangular domain coloring for WGSL.
//
// A WGSL port of Ricky Reusser's 2019 Shadertoy "Rectangular domain coloring"
// (MIT License), the rectangular counterpart of the polar shader in
// domain-coloring-wgsl.js. Where the polar version contours |f| and arg f, this
// contours Re f and Im f, so for an analytic f the two families cross at right
// angles and tile the plane with curvilinear squares.
//
// The cubehelix rainbow is ported from the Shadertoy's Common tab and is
// derived from d3-color (license notice below, with the functions).
//
// Changes from the original:
//   - `baseColor`: the color used where phaseColoring = 0 (the original used white).
//   - `gridColor` is split into `gridColorRe` and `gridColorIm`, so the
//     contours of Re f and Im f can be told apart (e.g. light and dark). Pass the
//     same color twice for the original behaviour. Im contours are drawn first and
//     Re contours over them.
//   - shadingOpacity = 0 turns the checkerboard off entirely.
//   - Contours fall at multiples of exact powers of `steps` (the original put
//     them at multiples of baseScale times a power of steps, which is rarely a
//     round number). baseScale still sets their on-screen density.
//
// Call as
//
//   let fz = f(z);
//   let fdf = vec4f(fz, vec2f(rdcHypot(dpdx(fz)), rdcHypot(dpdy(fz))) * pixelRatio);
//   rectangularDomainColoring(fdf, steps, baseScale, gridOpacity, shadingOpacity,
//                             lineWidth, lineFeather, gridColorRe, gridColorIm,
//                             phaseColoring, baseColor)
//
// Computing the derivative magnitude per direction with rdcHypot, rather than
// fwidth, avoids anisotropic line widths near zeros and poles, and hypot rather
// than length avoids losing range to overflow. Multiplying by pixelRatio makes
// lineWidth and lineFeather CSS pixels.

export function createRectangularDomainColoringShaderWGSL({ octaves = 4 } = {}) {
  // prettier-ignore
  return `
const RDC_HALF_PI_INV: f32 = 0.15915494309;

fn rdcHypot(z: vec2f) -> f32 {
  var x: f32 = abs(z.x);
  let y: f32 = abs(z.y);
  let t: f32 = min(x, y);
  x = max(x, y);
  let t2: f32 = t / x;
  return x * sqrt(1.0 + t2 * t2);
}

// cubehelix and rainbow from https://github.com/d3/d3-color
// Copyright 2010-2016 Mike Bostock. All rights reserved.
//
// Redistribution and use in source and binary forms, with or without modification,
// are permitted provided that the following conditions are met:
//
// * Redistributions of source code must retain the above copyright notice, this
//   list of conditions and the following disclaimer.
//
// * Redistributions in binary form must reproduce the above copyright notice,
//   this list of conditions and the following disclaimer in the documentation
//   and/or other materials provided with the distribution.
//
// * Neither the name of the author nor the names of contributors may be used to
//   endorse or promote products derived from this software without specific prior
//   written permission.
//
// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
// ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
// WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
// DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR
// ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
// (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
// LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
// ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
// SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
fn rdcCubehelix(c: vec3f) -> vec3f {
  let sc: vec2f = vec2f(sin(c.x), cos(c.x));
  return c.z * (1.0 + c.y * (1.0 - c.z) * (
    sc.x * vec3f(0.14861, 0.29227, -1.97294) +
    sc.y * vec3f(1.78277, -0.90649, 0.0)
  ));
}

fn rdcRainbow(t: f32) -> vec3f {
  let TWO_PI: f32 = 6.28318530718;
  return rdcCubehelix(vec3f(
    TWO_PI * t - 1.74533,
    (0.25 * cos(TWO_PI * t) + 0.25) * vec2f(-1.5, -0.9) + vec2f(1.5, 0.8)
  ));
}

fn rdcColorscale(phase: f32) -> vec3f {
  return rdcRainbow(phase / 2.0 - 0.25);
}

fn rdcGridFunction(x: vec2f) -> vec2f {
  return 2.0 * abs(fract(x - 0.5) - 0.5);
}

fn rdcCheckerboard(xy: vec2f) -> f32 {
  let f: vec2f = fract(xy * 0.5) * 2.0 - 1.0;
  return select(0.0, 1.0, f.x * f.y > 0.0);
}

fn rectangularDomainColoring(f_df: vec4f,
                             steps: vec2f,
                             baseScale_in: vec2f,
                             gridOpacity: vec2f,
                             shadingOpacity: f32,
                             lineWidth: f32,
                             lineFeather: f32,
                             gridColorRe: vec3f,
                             gridColorIm: vec3f,
                             phaseColoring: f32,
                             baseColor: vec3f
) -> vec4f {
  let cmagRecip: f32 = 1.0 / rdcHypot(f_df.xy);
  let baseScale: vec2f = baseScale_in * 10.0;

  let znorm: vec2f = f_df.xy * cmagRecip;
  let cmagGradientMag: f32 = rdcHypot(vec2f(dot(znorm, f_df.zw), dot(vec2f(znorm.y, -znorm.x), f_df.zw)));

  // The octave is chosen from the gradient measured against baseScale, and the
  // contour spacing is then an exact power of steps, so contours fall on round
  // values (with steps = 4: multiples of 1/4, 1/16, ...).
  let xContinuousScale: f32 = log2(cmagGradientMag * baseScale.x) / log2(steps.x);
  let xDiscreteScale: f32 = floor(xContinuousScale);
  let xScalePosition: f32 = 1.0 - (xContinuousScale - xDiscreteScale);

  let yContinuousScale: f32 = log2(cmagGradientMag * baseScale.y) / log2(steps.y);
  let yDiscreteScale: f32 = floor(yContinuousScale);
  let yScalePosition: f32 = 1.0 - (yContinuousScale - yDiscreteScale);

  let scaleBase: vec2f = vec2f(pow(steps.x, -xDiscreteScale), pow(steps.y, -yDiscreteScale));

  let width1: f32 = max(0.0, lineWidth - lineFeather);
  let width2: f32 = lineWidth + lineFeather;

  var totalWeight: f32 = 0.0;
  var shading: f32 = 0.0;
  let invSteps: vec2f = 1.0 / steps;
  var octaveScale: vec2f = vec2f(1.0);
  var grid: vec2f = vec2f(0.0);
  let gridScaleBase: vec2f = vec2f(pow(steps.x, xScalePosition), pow(steps.y, yScalePosition));

  for (var i: i32 = 0; i < ${octaves}; i++) {
    let w0: f32 = select(1.0 + f32(i), 1e-4, i == 0);
    let w1: f32 = select(1.0 + f32(i + 1), 1e-4, i == ${octaves - 1});
    let w: f32 = mix(w0, w1, xScalePosition);
    totalWeight += w;
    let value: vec2f = f_df.xy * scaleBase * octaveScale;

    let gridSlope: vec2f = baseScale * gridScaleBase / octaveScale / steps;
    let xygrid: vec2f = rdcGridFunction(value) * gridSlope;

    grid += w * vec2f(smoothstep(width2, width1, xygrid.x), smoothstep(width2, width1, xygrid.y));

    shading += w * rdcCheckerboard(value);

    octaveScale *= invSteps;
  }

  shading = shading / totalWeight;
  grid /= totalWeight;
  // gridOpacity above 1 strengthens the fainter octaves while the strongest
  // lines saturate at full opacity.
  grid = min(grid * gridOpacity, vec2f(1.0));

  let carg: f32 = atan2(f_df.y, f_df.x) * RDC_HALF_PI_INV * 2.0;
  var color: vec3f = mix(baseColor, clamp(rdcColorscale(carg), vec3f(0.0), vec3f(1.0)), phaseColoring);

  let gamma: f32 = 0.454;
  color = pow(color, vec3f(gamma));
  color = mix(vec3f(1.0), color, 0.97);

  let shade: f32 = mix(1.0, shading, shadingOpacity);
  var result: vec3f = mix(color * shade, gridColorIm, grid.y);
  result = clamp(mix(result, gridColorRe, grid.x), vec3f(0.0), vec3f(1.0));

  result = pow(result, vec3f(1.0 / gamma));

  return vec4f(result, 1.0);
}`;
}

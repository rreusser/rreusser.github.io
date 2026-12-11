// Terrain lighting: the reference implementation both the WGSL composite
// shader and the gates are checked against.
//
// Two models live here on purpose.
//
//   CURRENT  transcribes the overlay branch of fs_main in
//            tile-viewer.js as it stands, so the gates in
//            verify-lighting-model.mjs can be shown to FAIL on it.
//   PROPOSED implements LIGHTING-DESIGN.md.
//
// Nothing in the shader has been changed yet. When the port happens, the
// WGSL becomes a transliteration of PROPOSED and is verified against it
// the way the bake's GPU path is verified against its CPU path. CURRENT
// is then deleted along with the shader code it mirrors.
//
// No npm imports: lib files take injected dependencies, and this one
// needs none.

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------
// Shared: the sun direction in the notebook's frame, 0 = east, +z = up.
// ---------------------------------------------------------------------

export function sunDirOf(altDeg, azDeg = 0) {
  const al = (altDeg * Math.PI) / 180;
  const az = (azDeg * Math.PI) / 180;
  return [Math.cos(al) * Math.cos(az), Math.cos(al) * Math.sin(az), Math.sin(al)];
}

// A unit normal at a given slope, with its downhill azimuth measured
// from the sun's azimuth: 0 points into the sun, 180 away from it.
export function normalOf(slopeDeg, relAzDeg = 0, sunAzDeg = 0) {
  const s = Math.sin((slopeDeg * Math.PI) / 180);
  const a = ((sunAzDeg + relAzDeg) * Math.PI) / 180;
  return [s * Math.cos(a), s * Math.sin(a), Math.cos((slopeDeg * Math.PI) / 180)];
}

// =====================================================================
// PROPOSED  (LIGHTING-DESIGN.md)
// =====================================================================

export const DEFAULTS = {
  // irradiance budget
  skyFrac: 0.22,          // kSky / (kSun + kSky) at a high sun
  beta: 0.45,             // circumsolar share of sky radiance
  leak: 0.25,             // share of the circumsolar glow that survives
                          // an occluder: the knob for shadowed relief
  // geometry. The shading normal is used as measured: an exaggeration
  // control was offered and removed as unnecessary, and leaving it at 1
  // also keeps sun-facing slopes from being driven further above flat
  // ground than the terrain warrants.
  reliefExag: 1,
  // How much the shading normal's orientation counts, 0 to 1. Each
  // cosine the normal enters is blended toward its flat-ground value,
  // so 1 is the model as measured, 0 lights every slope like the flats,
  // and flat ground is untouched at any setting. Shadow and occlusion
  // come from the sweeps rather than the normal and are not affected.
  reliefShading: 1,
  sunRadiusDeg: 0.46,     // one radius for the Lambert penumbra AND the
                          // shadow penumbra in the bake
  // visibility strengths
  shadowStrength: 1,
  aoStrength: 1,
  // exposure and tone
  eta: 0.7,               // 1 = flat ground holds constant brightness at
                          // every sun altitude, 0 = absolute
  contrast: 1,            // gain in stops on relative irradiance
  // The soft clip's reach, in stops, now separate above and below.
  // A symmetric 1.6 was wrong at both ends. Below, it floored the
  // composite at 2^-1.6 = 0.330 of flat lit ground, while the physics
  // puts an open shadow at R = 0.036 under a high sun with ambient at
  // its minimum -- the curve was lifting shadows tenfold and no control
  // could get past it. Above, 1.6 stops of headroom was never used:
  // measured on real terrain R tops out at 1.55, so the ceiling of 3.03
  // did nothing while bright ramp albedo multiplied by R > 1 ran into
  // the shoulder instead.
  highlightStops: 0.6,
  shadowStops: 3.5,
  // The sky's residual level once the sun is down, as a fraction of its
  // daytime level, and the only thing that lights the night side.
  // Frankly aesthetic: real twilight is 1e-3 to 1e-4 of noon, and at
  // that level this chain lands on 1/255. It enters the irradiance, so
  // the tone curve still acts on it. The sky falls to it across
  // twilight from its horizon level (0.32), reaching it at
  // TWILIGHT_END_DEG, and the exposure follows only half of that fall,
  // so the night is darker than the horizon by half what the light
  // lost. At the default it puts flat open mid-grey ground at 11/255.
  // Gates 16 and 22.
  nightSky: 0.2,

  // How strongly the light is coloured, 0 to 1. The direction is fixed
  // and only the amount is a control, because which way round it goes
  // is not a matter of taste: the sky is blue and the disc reddens as
  // it sets. It acts per pixel on each light's share of that pixel's
  // own irradiance, white-balanced to open flat ground under a high
  // sun, so midday ground is neutral, a cast shadow and the night side
  // cool, and a face turned to a low sun warms. See tintAB.
  sunWarmth: 0.35,
  // White balance on the finished picture, -1 cool to +1 warm. Every
  // pixel, equally. This is the camera, not the scene, which is why it
  // is in the grade with brightness and contrast and why saturation
  // does not scale it: a monochrome frame with a warm cast is a
  // legitimate thing to ask for.
  temperature: 0,
  // output shoulder
  kneeMin: 0.8,
  // Packed-normal bias correction; 0 here, the shader's AO_SLOPE_EPS in
  // the parity harness. See relOpenness.
  slopeEps: 0,
  // grade, applied to the finished lightness and nowhere else
  brightness: 0,
  contrastPost: 1,
  pivot: 0.5,
  saturation: 1,
};

// Compactly supported C1 smooth max, scale s.
//
//   g(u) = 0            u <= -1
//        = (1+u)^2 / 4  -1 < u < 1
//        = u            u >=  1
//
// Value and slope match at both joins. The compactness is the point: a
// softplus is smooth everywhere but has infinite support, so at a wide
// sun it lights a surface whose own horizon the disc is entirely below,
// where the answer must be exactly zero.
export function smax(x, s) {
  if (!(s > 0)) return Math.max(x, 0);
  const u = x / s;
  if (u <= -1) return 0;
  if (u >= 1) return x;
  return (s * (1 + u) * (1 + u)) / 4;
}

// Renormalise the bake's stored AO so both falloffs span [0, 1]. The
// bake stores rawAo^aoGamma with aoGamma = 2; raw runs over
// [floorRaw, 1], and floorRaw differs between the two falloffs, which
// is why switching the radio currently recalibrates the shading.
export function opennessOf(storedAo, falloff = "exp") {
  const floorRaw = falloff === "exp" ? Math.exp(-1) : 0;
  const raw = Math.sqrt(Math.max(storedAo, 0));
  return clamp((raw - floorRaw) / (1 - floorRaw), 0, 1);
}

// Openness of an INFINITE PLANE with this normal, under the same
// 8-azimuth sweep and the same falloff. Transcribed from
// planeEnclosure() in tile-viewer.js, where it already serves the
// openness tint; the polynomial for the exp falloff is the fit that
// lives there.
//
// This is load bearing, and the reason is not obvious. The sweep starts
// level and counts blockers strictly above the ray, so a UNIFORM
// HILLSIDE is not open: its uphill directions block it. Measured
// through the real sweep, a 26.6 degree slope reads openness 0.817
// under the exp falloff and 0.947 under cos squared. The sky term's own
// (1 + nz)/2 already accounts for the tilt, so feeding the raw
// measurement in as well counts the slope twice -- and the two falloffs
// disagree about by how much, which is also what makes switching the
// falloff radio change the shading.
//
// Dividing the measurement by this baseline leaves only the part of the
// occlusion the terrain actually causes: 1 on any uniform plane, below
// 1 where the ground is more enclosed than its own slope predicts.
const AO_PLANE = [0.404038, 0.499984, -1.285729, 0.859];

export function planeOpenness(nz, falloff = "exp") {
  const z = clamp(nz, 0, 1);
  const sinT = Math.sqrt(Math.max(0, 1 - z * z));
  if (falloff !== "exp") return 1 - 0.5 * (1 - z);
  const [a, b, c, d] = AO_PLANE;
  const enc = sinT * (a + sinT * (b + sinT * (c + sinT * d)));
  return 1 - clamp(enc, 0, 1);
}

// Measured openness relative to what this surface's own plane predicts.
//
// Capped just above 1. The sweep starts level and counts only blockers
// strictly above the ray, so nothing can read as more open than level
// and convexity is not recoverable from it -- the headroom above 1 is
// the exp baseline's polynomial drift, which reaches 1.07 on a measured
// 59.5 degree hillside, and not a real signal. 1.1 covers the fit
// without inventing a convexity term the measurement cannot support.
// The warm/cool axis in Oklab a/b, as a unit vector: mostly +b with a
// little +a. Measured as the direction between a warm sunlight white
// and a cool skylight white, which is stable at 77 degrees in the a/b
// plane over any sensible pair -- 3000K against blue sky gives
// [0.227, 0.974], a deliberately extreme pair [0.262, 0.965].
export const WARM_AB = [0.2272, 0.9738];

// Chroma per unit lightness at full knob. 0.18 puts the night side and
// a cast shadow at C/L = 0.18, a firmly blue night without being ink,
// and a face turned to a 6 degree sun at about C/L = 0.11. 0.12 for the white balance, which
// applies to everything at once and so needs less reach.
export const WARM_SCALE = 0.18;
export const WHITE_BALANCE_SCALE = 0.12;

// How the disc reddens toward the horizon. Its warmth over the white
// point grows as 1 - exp(-SUN_REDDENING * (m - 1)) in the Kasten-Young
// air mass m: nothing at the zenith, 0.1 at 30 degrees, a half at 8
// degrees, nearly all of it on the horizon. Shaped like the blue end
// of the beam being scattered out along a longer path, without
// claiming to be a spectral model. HORIZON_WARMTH is how much warmer
// than the white point the horizon sun is, in the same units in which
// pure sky light is -1.
export const SUN_REDDENING = 0.08;
export const HORIZON_WARMTH = 1.6;

// Kasten-Young, divided by its own zenith value (0.9997) so that the
// zenith is exactly one air mass: the beam is then exactly full
// strength overhead and `skyFrac` exactly the sky's share there.
const kastenYoung = (h) =>
  1 / (Math.sin((h * Math.PI) / 180) + 0.50572 * Math.pow(h + 6.07995, -1.6364));
const KY_ZENITH = kastenYoung(90);

export function airMass(sunZ) {
  const h = (Math.asin(clamp(sunZ, 0, 1)) * 180) / Math.PI;
  return kastenYoung(h) / KY_ZENITH;
}

// The direct beam's transmittance through the atmosphere, Beer-Lambert
// in the same air mass the reddening uses: exp(-tau (m - 1)), so 1 at
// the zenith by construction and `kSun` keeps its meaning there. With
// tau = BEAM_TAU it is 0.64 at 10 degrees, 0.38 at 5, 0.15 at 2 and
// 0.03 on the horizon. Without it the beam arrived at full strength
// until the disc touched the horizon, and all of sunset happened in
// the last degree or two of sun. Gate 22.
export const BEAM_TAU = 0.1;

export function beamTransmittance(sunZ) {
  return Math.exp(-BEAM_TAU * (airMass(sunZ) - 1));
}

export function sunReddening(sunZ) {
  return 1 - Math.exp(-SUN_REDDENING * (airMass(sunZ) - 1));
}

// The signed warm/cool weight for a pixel whose light is a share `f`
// from the disc, given `sunReddening` at the current sun. See tintAB.
export function lightWarmth(f, red, p = DEFAULTS) {
  return f / Math.max(1 - p.skyFrac, 1e-6) - 1 + HORIZON_WARMTH * f * red;
}

export const REL_OPENNESS_MAX = 1.1;

// No hidden gain. `aoStrength` is the multiplier, and the control
// exposes it directly: 1 applies the occlusion the bake measured, and
// above 1 is deliberate exaggeration, the same idiom terrain
// exaggeration uses. An earlier version hid a 2.22x factor here,
// justified by an analysis that had double-applied the bake's gamma.

// `slopeEps` exists only for parity with the shader. There the normal
// arrives packed into bytes, so flat ground encodes as |nxy| = 0.0055
// rather than 0, and the shader subtracts that bias before reading the
// plane baseline (the same AO_SLOPE_EPS the openness tint uses). This
// reference has no packing, so it defaults to 0; the parity harness
// passes the shader's value so the two are literally the same function.
export function relOpenness(openness, nz, falloff = "exp", slopeEps = 0) {
  const sinT = Math.sqrt(Math.max(0, 1 - clamp(nz, 0, 1) ** 2));
  const s = Math.max(0, sinT - slopeEps);
  const nzEff = Math.sqrt(Math.max(0, 1 - s * s));
  return clamp(openness / Math.max(planeOpenness(nzEff, falloff), 1e-6), 0, REL_OPENNESS_MAX);
}

function exaggerate(N, e) {
  if (e === 1) return N;
  const v = [N[0] * e, N[1] * e, N[2]];
  const L = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / L, v[1] / L, v[2] / L];
}

// Gate on the SUN, not the pixel: below the geometric horizon there is
// no disc anywhere, whatever a steep slope's orientation says.
const horizonGate = (sunZ) => smoothstep(-0.0045, 0.0045, sunZ);

// The two terms separately. `irradiance` is their sum; the split is
// what the warm/cool tint weighs itself by, since "how much of this
// pixel's light came from the disc" is exactly the question a colour
// temperature answers.
export function irradianceParts({ N, sunDir, shadow = 0, openness = 1,
                                  falloff = "exp", p = DEFAULTS }) {
  const kSky = p.skyFrac;
  const kSun = 1 - p.skyFrac;
  const Ns = exaggerate(N, p.reliefExag);
  const s = Math.sin((p.sunRadiusDeg * Math.PI) / 180);

  const H = horizonGate(sunDir[2]);
  const V = (1 - p.shadowStrength * shadow) * H;       // sun-disc visibility
  // Relative to the surface's own plane, so the tilt is counted once,
  // by the sky term's geometry, and not again by the measurement.
  //
  // One-sided. Measured over 37k pixels of real baked terrain the ratio
  // runs p01 0.642, p50 0.894, p90 0.974, and 80% of the map is more
  // occluded than its own tangent plane -- so there is real signal here
  // and the term earns its place.
  //
  // Only the darkening side is used. The part above 1 is not signal:
  // the sweep starts level and counts only blockers strictly above the
  // ray, so nothing can read as more open than level and convexity is
  // not recoverable; the headroom is the exp baseline's polynomial
  // drift. Ignoring it also makes a uniform plane of any steepness
  // exactly neutral rather than nearly so.
  //
  // The physical ceiling is what bounds this, not the slider: Om floors
  // at 0 and multiplies only the sky term, so even a strength above 1
  // can never remove more light than the sky supplies. Gate 4.
  const OmRel = relOpenness(openness, N[2], falloff, p.slopeEps ?? 0);
  const occluded = Math.max(0, 1 - OmRel);
  const Om = clamp(1 - p.aoStrength * occluded, 0, 1);   // sky visibility
  const rs = p.reliefShading ?? 1;
  const cosS = smax(sunDir[2] + rs * (dot3(Ns, sunDir) - sunDir[2]), s);
  const dome = 1 + rs * (0.5 * (1 + Ns[2]) - 1);

  // The occluder that hides the sun hides most of the circumsolar sky
  // with it, less a leak for the glow's angular width. Without this the
  // sky term alone can make a shadowed slope out-read sunlit flats at a
  // grazing sun by a wide margin.
  const csV = p.leak + (1 - p.leak) * V;
  const skyA = (1 - p.beta) * dome + p.beta * csV * cosS;
  const T = twilightLevel(sunDir[2], p);

  const Tb = beamTransmittance(sunDir[2]);
  return { sun: kSun * Tb * V * cosS, sky: kSky * T * skyA * Om };
}

// Absolute irradiance, in units where kSun + kSky = 1.
export function irradiance(args) {
  const { sun, sky } = irradianceParts(args);
  return sun + sky;
}

// The disc's share of this pixel's light, 0 to 1. 0 in a cast shadow
// and everywhere at night, since V gates the direct term; about 0.78 on
// sunlit flats at a high sun, where kSun is the whole budget less the
// sky's share.
export function sunShare(args) {
  const { sun, sky } = irradianceParts(args);
  const tot = sun + sky;
  return tot > 1e-12 ? sun / tot : 0;
}

// Irradiance of flat, open, unshadowed ground under the same sun. Every
// term mirrors `irradiance` with N = up, shadow = 0, openness = 1, so
// the ratio of the two is exactly 1 there at every sun altitude.
export function irradianceRef(sunDir, p = DEFAULTS) {
  const kSky = p.skyFrac;
  const kSun = 1 - p.skyFrac;
  const s = Math.sin((p.sunRadiusDeg * Math.PI) / 180);
  const H = horizonGate(sunDir[2]);
  const Lz = smax(sunDir[2], s);
  const T = twilightLevel(sunDir[2], p);
  // T is in this and in `irradiance` alike, so it does not cancel out of
  // their ratio unless eta = 1: night survives as T^(1 - eta).
  return kSun * beamTransmittance(sunDir[2]) * H * Lz +
         kSky * T * ((1 - p.beta) + p.beta * (p.leak + (1 - p.leak) * H) * Lz);
}

// Relative irradiance. eta = 1 divides by the reference at the current
// sun, so flat open sunlit ground is exactly 1 whatever the altitude;
// eta = 0 divides by a fixed high-sun reference, so the map darkens as
// the sun sets. See LIGHTING-DESIGN.md section 5.
// The exposure's reach, in stops below a high sun. Without a limit,
// eta = 1 held flat open ground at one brightness however little light
// reached it, so at a grazing sun -- flat ground down to a few percent
// of noon, nearly all of it sky -- every pixel was scaled up by that
// whole factor, shadows and occlusion included. That is what made sky
// light and sky occlusion swell as the sun sank, and as the disc's last
// sliver left the reference it lifted every sky-lit pixel in a jump,
// 27/255 in a single 0.1 degree step at little sky.
//
// So the exposure follows flat ground's light fully down to a knee at
// a sun EXPOSURE_HOLD_DEG up, and below it only EXPOSURE_NIGHT_ADAPT of
// the way. Through the day nothing changes. Through the last degrees
// and twilight the scene darkens at half the light's own rate: neither
// scaled back up, which lifted every sky-lit pixel in a jump as the
// disc left, nor frozen, which put all of sunset at the horizon and
// none of it in twilight. The knee is soft over about
// EXPOSURE_SOFT_STOPS so there is no corner in it. Gates 8, 21 and 22.
export const EXPOSURE_HOLD_DEG = 1.5;
export const EXPOSURE_SOFT_STOPS = 0.15;

// The reference the exposure divides by, at the current sun: flat open
// ground's irradiance, held above its value at the hold altitude.
export const EXPOSURE_NIGHT_ADAPT = 0.5;

export function exposureRef(sunDir, p = DEFAULTS) {
  const x = Math.max(irradianceRef(sunDir, p), 1e-9);
  const knee = Math.max(irradianceRef(sunDirOf(EXPOSURE_HOLD_DEG), p), 1e-9);
  const w = EXPOSURE_SOFT_STOPS * Math.LN2;
  // In log space: slope 1 above the knee, EXPOSURE_NIGHT_ADAPT below
  // it, joined by a softplus. Below the knee the exposure follows the
  // light only part of the way, so the scene keeps dimming as twilight
  // deepens, at (1 - a) of the light's own rate, rather than either
  // freezing (a = 0, which put all of the fall at the horizon) or
  // holding the night at daylight brightness (a = 1).
  const t = Math.log(x / knee) / w;
  const sp = t > 30 ? t : Math.log1p(Math.exp(t));
  return knee * Math.exp(w * (sp + EXPOSURE_NIGHT_ADAPT * (t - sp)));
}

// The whole denominator: eta of the way from a fixed high-sun reference
// to the current sun's.
export function exposureDen(sunDir, p = DEFAULTS) {
  const here = exposureRef(sunDir, p);
  const high = Math.max(irradianceRef([0, 0, 1], p), 1e-6);
  return Math.max(Math.pow(here, p.eta) * Math.pow(high, 1 - p.eta), 1e-9);
}

export function relIrradiance(args) {
  // `falloff` rides along in args and reaches irradiance(); the
  // reference is flat ground, where every falloff's plane openness is 1,
  // so it does not appear in irradianceRef.
  return irradiance(args) / exposureDen(args.sunDir, args.p ?? DEFAULTS);
}

// Soft clip in stops: odd in log R, so R = 1 maps to exactly 1 and the
// flat-ground identity survives the curve. Strictly increasing, bounded
// on each side by its own stop count, so every term upstream is free
// to overshoot.
export function tone(R, p = DEFAULTS) {
  const x = Math.log(Math.max(R, 1e-12));
  // Separate reach on each side of neutral. Both branches have value 1
  // and slope `contrast` at x = 0, so the curve is still C1 there, and
  // R = 1 still maps to exactly 1.
  const k = (x >= 0 ? p.highlightStops : p.shadowStops) * Math.LN2;
  return Math.exp(k * Math.tanh((p.contrast * x) / k));
}

// The one monotone carrier of day into night: the sky's own level,
// dimming with the sun through the day, falling across twilight to
// `nightSky` at TWILIGHT_END_DEG and staying there.
//
// The daytime part is the clear sky getting darker as the sun sinks.
// It does, just far more slowly than the direct beam on level ground,
// which goes as sin(altitude). Held constant, the sky went from 13% of
// the light on open flat ground at noon to 50% at 5 degrees and 88% at
// 0.6, so a low sun was nearly all sky light and sky occlusion, which
// only removes sky light, swung from barely visible to dominant.
//
// The fade is (u(z) / u(1))^p in z = sin(altitude), with
// u(z) = z + z0 exp(-z / z0): exactly 1 at the zenith, so `skyFrac`
// still means the sky's share there; 0.44 at 10 degrees and 0.32 at
// the horizon, the shape of measured clear-sky diffuse irradiance
// without claiming to be a model of it. u has zero slope at z = 0, and
// that matters: the exposure divides by flat ground's irradiance, so a
// reference that dropped steeply at the horizon lifted every
// sun-facing slope as the disc set (1.7/255 with a plain z + z0,
// against gate 8's 1/255). Flat there, the horizon crossing is the
// twilight smoothstep's alone, as it was. Gate 20.
//
// This multiplies the SKY TERM INSIDE the irradiance, and it used to
// multiply the finished lightness after the tone curve instead. That was
// the bug: downstream of the curve nothing compresses it, so a floor of
// 0.06 was a flat four-stop cut that took albedo, occlusion and relief
// to 0/255 together. Inside the irradiance the same fall is a change in
// the light, the curve gives it the shadow end's 3.5 stops of reach, and
// what survives is dim ambient-lit relief. Gate 16.
export const SKY_FADE_Z0 = 0.1;
export const SKY_FADE_POW = 0.5;

const skyFadeU = (z) => z + SKY_FADE_Z0 * Math.exp(-z / SKY_FADE_Z0);

export function daySkyLevel(sunZ) {
  return Math.pow(skyFadeU(Math.max(sunZ, 0)) / skyFadeU(1), SKY_FADE_POW);
}

// Below the horizon the sky keeps darkening, by a constant fraction per
// degree in the middle of twilight, from its horizon level down to
// `nightSky` at TWILIGHT_END_DEG. The fall is in log space because that
// is how it reads, and smoothstep-shaped so it leaves the horizon with
// zero slope, matching the day fade's own zero slope there: no corner
// at sunset. Gate 22.
export const TWILIGHT_END_DEG = -10;

export function twilightLevel(sunZ, p = DEFAULTS) {
  if (sunZ >= 0) return daySkyLevel(sunZ);
  const horizon = daySkyLevel(0);
  const night = Math.min(p.nightSky, horizon);
  const zEnd = Math.sin((TWILIGHT_END_DEG * Math.PI) / 180);
  const t = smoothstep(zEnd, 0, sunZ);
  return horizon * Math.pow(night / horizon, 1 - t);
}

// Lighting alone. Takes NO grade parameters, which is the structural
// statement that brightness, contrast and saturation are a post-process:
// see gate 9.
export function shadeLighting(args) {
  const p = args.p ?? DEFAULTS;
  // No day/night factor out here any more: it is in the irradiance,
  // where the tone curve can compress it.
  return tone(relIrradiance(args), p);
}

// Brightness and contrast on the finished lightness. Monotone and
// unbounded above; the shoulder below is what guarantees no clipping,
// so this does not need to clamp and must not, or it would be the clip.
export function gradeL(L, p = DEFAULTS) {
  const e = Math.pow(2, -p.brightness);
  const b = Math.pow(Math.max(L, 0), e);
  return p.pivot * Math.pow(Math.max(b, 1e-12) / p.pivot, p.contrastPost);
}

// Highlight shoulder. Identity below the knee, slope 1 on both sides of
// it, strictly increasing, asymptotic to 1 and never reaching it. The
// knee rides the albedo so that R' = 1 is the identity for every albedo,
// including one brighter than kneeMin.
//
// The exponential form rather than tanh, and the 0.9 cap on the knee,
// are both forced by floating point. An asymptote of exactly 1 is
// reached in float as soon as the argument saturates, and then the
// shoulder IS a clip: with tanh and a knee of 0.995 every lightness
// above 1.085 returned exactly 1.0, which is the failure the shoulder
// exists to prevent. exp decays instead of saturating, and capping the
// knee at 0.9 keeps the argument under 22 over the whole reachable
// range (albedo 1 times the tone ceiling 2^highlightStops), where exp is
// still comfortably representable.
//
// The cost of the cap is that an albedo above 0.9 is compressed a
// little even on neutral ground: a pure white one renders at 0.963,
// and the brightest entry of a typical hypsometric ramp (L ~ 0.93) at
// 0.926, which is one 8-bit step. Gate 2 measures this.
export const KNEE_MAX = 0.9;

export function shoulder(L, knee) {
  const k = Math.min(Math.max(knee, 0), KNEE_MAX);
  if (L <= k) return L;
  return 1 - (1 - k) * Math.exp(-(L - k) / (1 - k));
}

// The whole pipeline, for an Oklab albedo lightness.
//   lighting -> albedo multiply -> grade -> shoulder
//
// `chroma` is the factor to scale the albedo's a and b by. It is
// L / albedoL, NOT L / lit: what reads as a colour's saturation is the
// ratio C/L, so scaling C by the same factor L moved by is what holds
// saturation fixed through shade. Dividing by the lit value instead
// leaves C/L proportional to 1/lit, which makes a shadow MORE saturated
// than the ground it falls on -- the error this had until the WGSL port
// put the two side by side. Gate 15.
// The colour the light adds, as an offset in Oklab a/b. Both parts
// scale with the finished L, which is what holds CHROMATICITY fixed
// rather than chroma: a surface lit only by blue sky is just as blue
// when it is dim, it is not more so, and tinting by a constant a/b
// would make every shadow more saturated the darker it got.
//
//   warm/cool   the two lights' colours weighted by their shares of
//               this pixel's own light, white-balanced to flat open
//               ground under a high sun, and scaled by `saturation`
//               because it is the scene's colour.
//   white bal.  the same for every pixel, and NOT scaled by
//               `saturation`, because it is the camera's.
export function tintAB(args, L) {
  const p = args.p ?? DEFAULTS;
  // Two coloured lights. The sky is -1. The disc is whatever makes flat
  // open ground under a high sun the white point -- its share there is
  // exactly kSun = 1 - skyFrac -- plus a reddening that grows with air
  // mass. Weighted by each light's share f of this pixel's light:
  //
  //   f * (s0 + HORIZON_WARMTH * red) - (1 - f),  s0 = skyFrac / kSun
  //     = f / kSun - 1 + HORIZON_WARMTH * f * red
  //
  // This used to be 2f - 1, neutral at an even split. That made the
  // white point move with the sun: a high sun supplies 87% of the light
  // on flat ground and turned the whole map orange, while a grazing sun
  // supplies little of it and turned the same ground blue -- the
  // reverse of a sunset. Gate 19.
  const signed = lightWarmth(sunShare(args), sunReddening(args.sunDir[2]), p);
  const k = p.saturation * p.sunWarmth * WARM_SCALE * signed +
            p.temperature * WHITE_BALANCE_SCALE;
  return [k * L * WARM_AB[0], k * L * WARM_AB[1]];
}

export function composite(args) {
  const p = args.p ?? DEFAULTS;
  const albedoL = args.albedoL ?? 0.5;
  const lit = albedoL * shadeLighting(args);
  const knee = Math.max(p.kneeMin, gradeL(albedoL, p));
  const L = shoulder(gradeL(lit, p), knee);
  const chroma = albedoL > 0 ? p.saturation * (L / albedoL) : 0;
  // `chroma` multiplies the albedo's own a/b; `tint` is added on top.
  // Separate because one is the surface and the other is the light.
  return { L, chroma, tint: tintAB(args, L),
           lighting: shadeLighting(args), R: relIrradiance(args) };
}

// =====================================================================
// CURRENT  (transcribed from the overlay branch of fs_main)
// =====================================================================

export const CURRENT_DEFAULTS = {
  reliefStrength: 0.38,
  shadowStrength: 0.47,
  aoContrast: 0.3,
  brightness: 0,
  saturation: 1,
  useTime: 0,
};

const SHADE_TO_VALUE = 0.57;
const DESAT_AT_NEUTRAL = 1.3060193;

function blendOverlay(base, blend) {
  return base < 0.5 ? 2 * base * blend : 1 - 2 * (1 - base) * (1 - blend);
}

export function currentAoFactor(storedAo, aoContrast) {
  const aoC = clamp(aoContrast, 0, 0.999999);
  const aoS = aoC / (1 - aoC);
  return 1 - (2 / Math.PI) * Math.atan(aoS * clamp(1 - storedAo, 0, 1));
}

// The `value` accumulator, including the brightness term that sits
// inside it.
export function currentValue({ N, sunDir, shadow = 0, storedAo = 1, p = CURRENT_DEFAULTS }) {
  const twilight = smoothstep(-0.105, 0.035, sunDir[2]);
  const nightShadow = p.useTime ? 1 - twilight : 0;
  const reliefFade = p.useTime ? twilight : 1;
  const gain = p.reliefStrength / Math.max(1 - p.reliefStrength, 0.01);

  let v = 0.5;
  v += 0.5 * (dot3(N, sunDir) - sunDir[2]) * reliefFade * gain;
  v += SHADE_TO_VALUE * (currentAoFactor(storedAo, p.aoContrast) - 1);
  v += SHADE_TO_VALUE * (1 - p.shadowStrength * shadow - 1);
  v -= Math.max(SHADE_TO_VALUE * p.shadowStrength, 0.5 * gain) * nightShadow;
  v += p.brightness;
  return 0.5 + 0.5 * Math.tanh(v - 0.5);
}

export function currentComposite(args) {
  const p = args.p ?? CURRENT_DEFAULTS;
  const albedoL = args.albedoL ?? 0.5;
  const value = currentValue(args);
  const base = clamp(albedoL + value - 0.5, 0, 1);
  // The hard clip: overlayComposite hands this to oklabToSrgbClipped,
  // which clamps lightness to [0, 1].
  const L = clamp(blendOverlay(base, value), 0, 1);
  const chroma = p.saturation * (0.2 + 0.8 * Math.sqrt(Math.max(value, 0))) * DESAT_AT_NEUTRAL;
  return { L, chroma, lighting: value, R: value };
}

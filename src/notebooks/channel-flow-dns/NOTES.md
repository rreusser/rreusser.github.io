# Channel flow DNS: working notes

Notes for continuing work on this notebook and its solver. They record what
exists, how it is put together, what has been verified and how, what has
not, and what was planned next. Everything described here is on the branch
`slop/ecstatic-volta-la1tpk`.

All of the development so far was done in a cloud container with a software
GPU (SwiftShader). That made anything beyond small grids very slow, so the
record below distinguishes carefully between what was measured there and
what has never been run. Nothing has been timed on a real GPU.

## 1. What this is

A direct numerical simulation of incompressible flow in a plane channel,
running in WebGPU compute shaders, with a notebook that drives it and
explains it. The aim throughout has been accuracy first: no semi-Lagrangian
advection, no upwinding, no numerical dissipation. Stability comes from the
time step and from discretisations that conserve energy.

- Walls at y = ±1, periodic in x (streamwise) and z (spanwise).
- A temporal simulation: a periodic box driven by a uniform body force.
- Three scenarios: a localized disturbance in laminar flow (the default),
  K-type transition seeded with Orr–Sommerfeld eigenmodes, and a turbulent
  channel at a chosen friction Reynolds number.
- Three solvers, selectable in the notebook as "Method".

## 2. Files

Solver and views, in `src/lib/channel-flow/`:

| File | Contents |
|---|---|
| `spectral-channel-flow.js` | The Fourier solver, `createSpectralChannelFlow`. Also the second-order wall-normal scheme. |
| `wall-normal-fourth.js` | The fourth-order wall-normal scheme used by the default method. |
| `channel-flow.js` | The all-finite-difference solver, `createChannelFlow`. Exports the RK3 stability limits. |
| `wgsl-common.js` | Grid constants, the stage parameter struct, and the physical-state accessor `at(i, j, k)` with ghost cells. |
| `flow-statistics.js` | Plane-averaged statistics reduced on the GPU. |
| `channel-setup.js` | Options builders and initial conditions for the scenarios. |
| `orr-sommerfeld.js` | Chebyshev collocation solver for the Orr–Sommerfeld and Squire equations. |
| `q-criterion.js` | Q field, row statistics, relative thresholds, GPU marching cubes. |
| `marching-cubes-table.js` | The triangle table. |
| `isosurface-view.js` | Renders the marching-cubes surfaces, the channel outline and the lower wall. |
| `volume-view.js` | Ray-marched volume rendering of the same fields. |
| `slice-view.js` | The side and plan views. |
| `validation.js` | The validation suites. |

Shared pieces elsewhere in `src/lib/`:

| File | Contents |
|---|---|
| `webgpu-poisson/line-fft.js` | Generators for batched line FFTs (r2c, c2c, c2r). |
| `webgpu-poisson/channel-poisson.js` | Direct Poisson solver for the finite-difference method, grid helpers (`tanhGrid`, `tanhMapping`, …), `buildPivots`. |
| `webgpu-poisson/validation.js` | Poisson validation (18 checks) and benchmark. |
| `url-params.js` | Codecs and `createUrlSettings` for keeping controls in the query string. |
| `webgpu-video-capture.js` | Reads frames back from a WebGPU texture and feeds an mp4 stream. |
| `mp4-recorder.js` | `createMp4Stream` was added here for open-ended recordings. |

The notebook, in `src/notebooks/channel-flow-dns/`:

| File | Contents |
|---|---|
| `index.html` | The notebook. |
| `animation-panel.js` | The recording settings panel. |
| `figures.js` | SVG diagrams and the RK stability boundary. |
| `metadata.yml` | Hidden from the index and from search for now. |

## 3. The numerical method

### 3.1 Common to all three solvers

- Staggered in y: v on the faces between rows, u, w and p at row centres.
  Row j occupies `yFaces[j] .. yFaces[j + 1]`; v index j is the face below
  row j, so `v[0]` is the lower wall and is always zero.
- Wray's low-storage third-order Runge–Kutta, fully explicit:
  γ = 8/15, 5/12, 3/4 and ζ = 0, −17/60, −5/12. Stability limits used for
  the time step: 1.73 on the imaginary axis (`RK3_IMAGINARY_LIMIT`) and 2.51
  on the real axis (`RK3_REAL_LIMIT`).
- An exact projection after every stage, so there is no splitting error.
  Pressure is solved directly: Fourier in x and z, a banded solve in y per
  wavenumber pair. The zero mode is pinned.
- Convective term in divergence form with averages chosen so that kinetic
  energy is conserved without viscosity (Harlow–Welch, Morinishi,
  Verstappen–Veldman).
- Physical state layout everywhere: `vec4f(u, v, w, p)` per cell at index
  `i + Nx * (k + Nz * j)`. Note the order: x fastest, then z, then y.
- Single precision throughout.

### 3.2 The three methods

| Notebook name | Factory | x and z | y |
|---|---|---|---|
| Fourier, fourth-order across the channel (default) | `createSpectralChannelFlow` with `mapping` | Fourier, 2/3 dealiased | fourth order, staggered, mapped grid |
| Fourier, second-order across the channel | `createSpectralChannelFlow`, `wallNormalOrder: 2` | Fourier, 2/3 dealiased | second order, staggered |
| Second-order differences throughout | `createChannelFlow` | second order, staggered | second order, staggered |

In `validation.js` these are `FLOW_METHODS` / `FACTORIES` keys `fourier`,
`fourier-second` and `finite-difference`.

The finite-difference solver staggers u in x and w in z as well
(`xOffsetU = 0`, `zOffsetW = 0`). The Fourier solvers hold all components at
the same x and z (`xOffsetU = zOffsetW = 0.5`, `config.collocated = true`).
Initial-condition builders and the Q shader honour these.

### 3.3 The Fourier solver in detail

The unknowns are Fourier coefficients in x and z, one set per row. Products
are formed in physical space and transformed (pseudo-spectral). The 2/3 rule
keeps kx indices `0 .. keptX − 1` with `keptX = floor((Nx − 1) / 3) + 1`, and
kz indices with `|n| ≤ keptZ`, `keptZ = floor((Nz − 1) / 3)`.

**Packed spectral storage.** Every spectral buffer holds only the retained
modes: site `m + keptX * (c + NzC * j)` with `NzC = 2 * keptZ + 1`, where c
runs over kz indices `0 .. keptZ` and then `−keptZ .. −1`. This is four
ninths of the half spectrum a real transform produces. In WGSL the constants
are `KXN`, `KZN`, `NZC` and `PLANE = KXN * NZC`; `waveZ(n)` takes the packed
index. This was a pure storage change: results were identical digit for
digit before and after.

**Transforms.** A forward transform of one field is two passes:

1. `r2c` along x for every (z, row) line, reading the physical state and
   forming the product as it loads, writing only the retained kx into a
   scratch buffer `work` at `m + keptX * (k + Nz * row)`.
2. `c2c` along z for each retained kx, reading `work` and writing the packed
   result into one field of the target buffer.

The inverse is the mirror image: `c2c` unpacks z into `work`, `c2r` writes
one component of the physical state. `line-fft.js` gained `outModes`
(r2c), `inModes` (c2r), and `truncate`, `dstStride`, `dstLineStrideY` (c2c)
for this.

Each FFT runs in workgroup memory: radix-2, two ping-pong arrays, one
barrier per stage, twiddles precomputed in double precision, all sizes baked
into the WGSL. Workgroup storage is `2 * n * 8` bytes for a length-n
transform; the default device limit is 16 KB.

**One stage** of the default method:

- 11 products × (r2c x + c2c z) = 22 transform passes
- 1 predictor pass (right-hand side and provisional velocity)
- 1 projection pass (one thread per wavenumber pair, marching up and down
  the column)
- 3 components × (c2c z + c2r x) = 6 transform passes

So 84 transform passes per time step, plus the pressure transformed back
once per `advance` call. The second-order wall-normal scheme has 8 products.

**Buffers** (default method): `state` (physical, always current), `spec`,
`star`, `rprev` (4 complex fields per packed site), `prod` (11 complex
fields per packed site, over `Ny + 4` rows), `phi`, `work`, and the pressure
factorisation `lu` (9 floats per packed site).

Memory of the solver alone, in MB, after packing:

| Grid | MB |
|---|---|
| 256 × 64 × 128 | 142 |
| 256 × 96 × 256 | 425 |
| 256 × 160 × 256 | 704 |
| 512 × 96 × 256 | 846 |
| 512 × 128 × 256 | 1,124 |

The views add `cells * 8` bytes for the Q buffer and the same for the volume
texture. The marching-cubes vertex buffers (up to 192 + 96 MB) and the
volume texture are each allocated on first use only.

### 3.4 The fourth-order wall-normal scheme

On a mapped grid y(ξ) with J = dy/dξ:

- Differences: `D = [9/8 (Δ1) − 1/24 (Δ3)] / Δξ`; interpolation
  `9/16, −1/16`.
- Convective term in the Morinishi/Vasilyev conservative form: 9/8 of the
  one-cell fluxes minus 1/8 of the three-cell fluxes. This is what needs 11
  products.
- The pressure operator couples each row to four on either side. Its banded
  LU factors (no pivoting) are computed on the CPU in double precision for
  every retained wavenumber pair.

**Wall treatment.** This took several attempts; the final rules are:

- Viscous term, divergence and pressure gradient: ghost values by cubic
  extrapolation through the wall zero (three interior points).
- Convective fluxes: ghost values by odd mirror. With extrapolated values in
  the fluxes the scheme blew up without viscosity at t ≈ 1.
- φ (pressure correction) is mirrored even.
- The metric is continued smoothly beyond the walls, not mirrored. Mirroring
  it made the wall rows first-order accurate.
- Free slip: tangential components mirrored even, v mirrored odd.

Walls are configured independently: `opts.wall` and `opts.upperWall`, giving
`cfg.wallSign` and `cfg.wallSignTop` (−1 no slip, +1 free slip), and WGSL
`WALL` and `WALL_TOP`. `wallRules(cfg)` returns `{ lo, hi }` ghost rules.

A generated-code pitfall found the hard way: row indices in generated WGSL
must be parenthesised, `PLANE * (${r})`.

### 3.5 Time step

`flow.stableTimeStep(stats, safety)` takes the smaller of the convective
limit (`1.73 / maxCfl`) and the viscous limit. `maxCfl` comes from the
statistics pass and already includes the factors for spectral derivatives
(`cfg.cflX`, `cflZ`) and the fourth-order scheme (`cflY = 1.25`,
`viscousY = 5.5`). The notebook calls it with safety 0.5.

## 4. Validation

`validateChannelFlow(device, method, { only })` in `validation.js`. Test
names for `only`: `divergence`, `taylorGreen`, `energy`, `poiseuille`,
`openChannel`, `startup`, `tollmienSchlichting`. Also `validateQCriterion`
and, for the pressure solver, `validateChannelPoisson`. The notebook has
"Run flow validation" and "Run pressure solver validation" buttons.

Measured results for the default method (fourth order in y):

| Test | Result |
|---|---|
| Projection, divergence / velocity gradient scale | 1.7e-6; 7e-9 after 10 steps |
| Taylor–Green, relative error at t = 2 | about 1e-6 on 16, 32 and 64 grids |
| Inviscid energy drift over T = 1.6 | 2.2e-5 (dt 0.08), 6.9e-6 (dt 0.04) |
| Inviscid momentum drift | 1e-5 |
| Poiseuille, departure from the parabola at t = 0.2 | 9e-7 |
| Open channel, departure from the half parabola | 2.3e-5 |
| Start-up from rest | order 4.4 in y |
| Tollmien–Schlichting growth rate error | 0.32% (32 × 64), 0.013% (64 × 128), order 4.6 |

For comparison, second order in y gives 27% and 6.6% on the growth-rate
test at 64 and 128 rows. That error is entirely wall-normal: Fourier in x
and z alone did not change it.

Reference values used: Orszag's eigenvalue c = 0.23752649 + 0.00373967i at
Re = 10000, α = 1; critical Re 5772.22 at α = 1.02056.

**Known limitation.** Energy is not conserved exactly by the fourth-order
scheme. In an inviscid flow slipping along the walls it drifts up by about
0.5% over eight time units. The second-order schemes hold it to 5e-7. This
has not been measured in a viscous no-slip run.

**What has been re-run since the last large changes** (per-wall boundary
conditions, packed spectral storage): for both Fourier methods, divergence,
Taylor–Green, Poiseuille and open channel; for the default method, energy;
the Poisson suite (18 of 18). All matched the earlier numbers exactly.

**Not re-run since those changes:** start-up and Tollmien–Schlichting for
any method, and the finite-difference method beyond divergence, Poiseuille
and open channel. These are the slow ones on a software GPU and take seconds
on a real one. Run them first.

A single-precision effect worth knowing: with the state held in physical
space, small increments against an O(1) base flow were lost, giving a −15%
growth-rate error at 256 rows that depended on the wave's amplitude. Holding
the state as Fourier coefficients cured it.

## 5. Scenarios and initial conditions

In `channel-setup.js`:

- `laminarOptions({ re, openChannel, … })`: ν = 1/Re, forcing 2/Re, or
  1/(2 Re) and `upperWall: 'free-slip'` for the open channel.
- `kTypeOptions`, `channelOptions({ reTau, … })` (ν = 1/Re_τ, forcing 1).
- `localizedDisturbance(flow, { amplitude, lx, lz, p, q, openChannel })`: a
  pair of counter-rotating streamwise vortices from a stream function with
  profile `(1 + y)^p (1 − y)^q`, peaking `2p / (p + q)` above the lower
  wall. `amplitude` is the peak wall-normal velocity.
- `kTypeDisturbance`: a plane Tollmien–Schlichting wave plus an oblique pair
  from `orr-sommerfeld.js`.
- `perturbedChannel`: a strongly disturbed parabola for the turbulent case.
- `addBackgroundDisturbance(flow, state, { amplitude, seed, modes,
  shortest })`: 24 random waves per component with wavelengths from 0.5
  half-heights up to the domain size, vanishing at the walls, not symmetric
  in z or about the centre. Fixed seed, so runs repeat.
- `fluxForcing(stats, target, relax)`: holds the bulk velocity in the
  laminar scenarios.
- `openChannelProfile(y) = 1 − (1 − y)² / 4`.

The laminar scenarios run at fixed mass flux; the turbulent one at fixed
pressure gradient.

## 6. The notebook

### 6.1 Cell structure

Order on the page: intro, the 3D figure, the two slices and the status line,
then the controls, then the resolution table, then explanatory text, then
statistics plots, then the long explanatory sections.

Cells that matter for the simulation, and what they depend on:

| Cell | Role |
|---|---|
| `url-settings` | `urlSettings = createUrlSettings()`. Stable. |
| `figure-state` | `figureUi` (expanded state, camera, per-scenario set-up memory, section open states), `controlSection`, `runInput` / `setRunning`, `animationPanel`. Stable. |
| `simulation-figure` | Canvases, camera, video capture, play and record buttons, the expandable. Does **not** depend on the flow, so a restart keeps the camera. Owns `figureState` (dirty flag, video, shift). |
| `scenario-input` | Scenario and method radios. |
| `simulation-inputs` | The set-up form, built from `setupSpec` per scenario; `setup` (emitted by the Restart button) and `reynolds` (live). |
| `simulation-controls` | Run-time controls in collapsible sections. Does not depend on the scenario. |
| `simulation-state` | Creates the flow and the views; `live`, `scales`. Re-runs on Restart, scenario or method change. |
| `apply-reynolds` | Sets `flow.sim.nu` from the live Reynolds slider. |
| `figure-fit` | Sizes the slice canvases and re-centres the camera when the domain size changes. |
| `simulation-loop` | The frame loop. Re-runs when any control changes. |

Conventions from `CLAUDE.md` that shaped this: shared mutable state lives in
objects; everything is cleaned up in `invalidation.then`; `./lib/` imports
only; no npm imports inside lib files.

### 6.2 The frame loop

- Draws only when `figureState.dirty` is set: the flow advanced, the camera
  moved, a canvas came on screen, or a control changed.
- Sends a batch of steps only when the previous batch has finished
  (`device.queue.onSubmittedWorkDone`). Without this the GPU queue grew
  without bound on slow machines.
- A batch is `stepsPerFrame` steps at the stable size, or, with "fixed flow
  time per frame" on, as many equal steps as add up to that time (capped at
  400).
- Statistics are read every fifth frame and lag the state slightly.

### 6.3 Controls and the URL

Every control is registered with `urlSettings.persist(key, codec, default,
input)`. Values at their defaults are not written. Set-up values are
restored from the URL only when the URL names the same scenario.

Keys: `scenario`, `method`, `domain`, `grid` (positions in the per-scenario
lists), `re`, `amp`, `alpha`, `beta`, `a2d`, `a3d`, `lx`, `lz`, `height`,
`open`, `noise`, `run`, `steps`, `frame`, `render`, `quality`, `vortices`,
`q`, `density`, `colour`, `streaks`, `deficit`, `sdensity`, `outline`,
`show`, `plan`, `fps`, `qp`, `limit`, `fixedtime`, `frametime`.

The Reynolds number applies to the running flow at once. Everything else in
the set-up form takes effect on Restart.

### 6.4 Visualisation

- **Thresholds are relative.** The Q threshold and the streak deficit are
  multiples of the current root-mean-square over the channel, computed on
  the GPU at each extraction (`rowShader`, `levelShader` in
  `q-criterion.js`). The status line reports the absolute values in use.
- **Volume (default).** Q, the velocity deficit and u are copied, divided
  by their thresholds, into an `rgba16float` 3D texture. A fragment shader
  marches each ray with `quality` samples per cell, opacity rising steeply
  from 0.8 of the threshold with a faint haze from 0.25, gradient lighting,
  and a bisection to the surface on entry (which removed a dither pattern).
  Separate densities for vortices and streaks. The channel outline is
  composited inside the ray march at its own depth.
- **Surfaces.** GPU marching cubes with an atomic counter and indirect
  draw; outline blended last without depth writes.
- **Slices.** Cubic interpolation along x and z, linear in y.
- **Travelling view.** `frame` moves all views downstream at a fraction of
  the peak mean velocity, wrapping around. A grid on the lower wall shows
  the wall sliding back.

### 6.5 Recording

Record and play/pause are buttons on the 3D figure. Starting a recording
starts the flow; stopping it, or pausing, ends the recording and pauses.
While running, one video frame is exactly one batch of steps. Frames are
read back with `copyTextureToBuffer` from the canvas texture (the context is
configured with `COPY_SRC`) and encoded in order by the `h264-mp4-encoder`
wasm bundle, loaded from unpkg on first use. The flow waits while two frames
are pending.

## 7. What has not been verified

Treat all of this as untested until seen on a real GPU:

- **Anything live in the notebook.** Rendering was checked on still frames
  produced from the library; page behaviour was checked with a harness that
  stubs canvas presentation. Never watched running: recording synced with
  play/pause, the travelling view over time, a restart keeping the camera,
  the grid-spacing table's layout, volume quality on fine grids.
- **Large grids.** Nothing above 64³ was run for more than a few steps.
  512 × 96 × 256 failed to start on the user's machine before the memory
  work (lazy view buffers, packed spectra); whether it starts now is
  unknown. A failed allocation at set-up now reports itself as such.
- **Long runs.** No scenario has been run to a settled state with the
  default method. The earliest finite-difference turbulent run (32 × 48 × 32
  at Re_τ = 180) did sustain turbulence with plausible bulk and centreline
  velocities.
- **Performance.** No timings exist.
- **References and quoted figures** in the notebook's text were written from
  memory and should be checked before publication.

## 8. The physics question that is open

The localized disturbance produces a clean hairpin train on coarse grids,
and the user found it harder to obtain as the resolution rises. The working
explanation, not yet confirmed by a controlled comparison:

- The roll-up of the lifted streak is an instability and needs a seed at its
  own wavelength. On a coarse grid, unresolved energy piling up at the grid
  scale supplies one. On a fine grid it does not, and at Re = 3000 the
  streak decays while it waits.
- The background disturbance originally held only long waves (up to four
  periods of the domain) and could not seed the roll-up. It now spans
  wavelengths down to half a half-height.
- The starting vortex pair is exactly symmetric in z, which admits only the
  symmetric (varicose) streak breakdown. The literature finds the sinuous
  mode the more dangerous and gives the varicose mode a critical streak
  amplitude of about 37% (Andersson, Brandt, Bottaro & Henningson 2001).
- The default pair peaks 0.57 above the lower wall and is still about half
  strength at the centreline, so the upper wall is disturbed from the start.
  The user saw turbulence begin at the upper wall. The `height` control and
  the free-slip upper boundary both address this.

Literature expectations: thresholds in amplitude; below, streaks that decay;
above, hairpins that multiply into a turbulent spot (Henningson, Lundbladh &
Johansson 1993; Zhou, Adrian, Balachandar & Kendall 1999). A steady, clean
train is what continuously forced experiments show, not a decaying initial
disturbance. The exact parameters of the 1993 study were not retrieved.

A configuration proposed as most likely to succeed on the largest grid,
untested:

```
?scenario=localized&domain=4&grid=6&re=4000&amp=0.25&lx=1.2&lz=0.5&height=0.35&noise=1e-3
```

That is 8π × 2 × 2π at 512 × 128 × 256, about 8 and 4 wall units in x and z
once turbulent. If it decays, raise `amp` to 0.3 and 0.35, then `re` to
5000. A steady localized forcing was offered as the faithful way to get a
sustained train and has not been built.

## 9. Performance: analysis and plan

The step is almost certainly limited by memory traffic: 84 transform passes,
each reading or writing the whole grid once. The plan, in order:

1. **Profile.** The device requests `timestamp-query`. Add a "profile one
   step" readout: milliseconds per kind of pass (product transforms,
   predictor, projection, inverse transforms, views). Do this first; the
   ordering of everything below is a guess without it.
2. **Larger time step.** Raise the safety factor from 0.5 towards 0.8. The
   margin exists because the statistics lag by a few frames. About 1.6
   times faster with no change to the spatial scheme. Re-run the energy and
   Tollmien–Schlichting tests.
3. **Keep the GPU fed.** A batch is sent only on the animation frame after
   the previous one finishes. Send the next on completion, and size batches
   to a time budget.
4. **Implicit wall-normal viscosity.** The explicit viscous limit scales
   with the smallest wall cell squared. Solving that term implicitly is the
   standard choice in channel codes and no less rigorous. It helps only when
   the viscous limit binds; needs one banded solve per component per stage.
5. **Memory layout of the transforms.** Two questionable choices to test:
   the spectral buffers interleave fields per site, so a transform writing
   one field strides widely through memory; and each of the 11 products
   re-reads the velocity field in its own pass. Batching products per pass
   is limited by workgroup storage at the largest grids.

Not on the table: reducing the 11 products. A rotational form needs 3 but
gives up the energy conservation the scheme was chosen for.

After every change, run `validateChannelFlow(device, method)` for all three
methods. The packed-storage change showed the standard to hold: identical
digits.

## 10. Things that went wrong, so they are not repeated

- Rebuilding the simulation on every slider event exhausted GPU buffers. The
  set-up is applied by a button.
- A fixed number of volume samples per ray skipped cells on fine grids. The
  count follows the grid.
- A uniform written at the wrong float offset (the scene struct was 144
  bytes, not 160) made the volume vanish silently. Check struct layouts
  against the indices written.
- `fwidth` after an early `return` is a WGSL error; take derivatives before
  branching.
- `smooth` is a reserved word in WGSL.
- Derived variables used before their `const` definition in a notebook cell
  fail the whole cell quietly.

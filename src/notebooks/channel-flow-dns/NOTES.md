# Channel flow DNS: working notes

Notes for continuing work on this notebook and its solver. They record what
exists, how it is put together, what has been verified and how, what has
not, and what was planned next. Everything described here is on the branch
`slop/ecstatic-volta-la1tpk`.

Most of the development was done in a cloud container with a software GPU
(SwiftShader). That made anything beyond small grids very slow, so the
record below distinguishes carefully between what was measured there and
what has never been run. The performance work in section 9 was done and
measured on a real GPU (Apple, Metal), where the validation suites were
also re-run in full.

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
| `initial-field.js` | Builds a starting field on the GPU from separable terms; CPU evaluator for checking. |
| `orr-sommerfeld.js` | Chebyshev collocation solver for the Orr–Sommerfeld and Squire equations. |
| `q-criterion.js` | Q field, row statistics, relative thresholds, GPU marching cubes. |
| `marching-cubes-table.js` | The triangle table. |
| `isosurface-view.js` | Renders the marching-cubes surfaces, the channel outline and the lower wall. |
| `volume-view.js` | Ray-marched volume rendering of the same fields. |
| `slice-view.js` | The side and plan views. Not used by the notebook at present; see 6.4. |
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

**Transforms.** All the fields of a transform go through together, in two
passes:

1. `r2c` along x for every (z, row) line, reading the physical state once
   and forming every product as it loads, writing only the retained kx into
   a scratch buffer `work`, fields interleaved per site.
2. `c2c` along z for each retained kx, reading `work` and writing the packed
   result into the target buffer.

The inverse is the mirror image: `c2c` unpacks z into `work`, `c2r` writes
the components of the physical state together. These are the batched
generators at the end of `line-fft.js` (`generateBatchedR2C`,
`generateBatchedC2C`, `generateBatchedC2R`); the single-field generators
above them are still what the finite-difference Poisson solver uses.

Each line's FFTs run in workgroup memory: radix-2 in place, one array per
field, two stages fused between barriers (`FUSED_STAGES`), twiddles
precomputed in double precision, all sizes baked into the WGSL. Workgroup
storage is `fields * n * 8` bytes for transforms of complex length n; the
default device limit is 16 KB, which holds the eight fields of the default
method up to Nx = 512, Nz = 256. If it did not, `fieldGroups` splits the
fields over several passes (tested with `opts.maxWorkgroupStorage`).

Both passes go through `work` a few rows at a time (`opts.scratchBytes`,
16 MB by default), so that buffer stays small however many fields there
are. The first row of each group reaches the shaders in a 16-byte uniform.

**One stage** of the default method:

- forward: `r2c` x and `c2c` z of 8 fields at once
- 1 predictor pass (right-hand side and provisional velocity), one thread
  per wavenumber pair marching up the column
- 1 projection pass (one thread per wavenumber pair, marching up and down
  the column)
- inverse: `c2c` z and `c2r` x of u, v, w at once (and p on the last stage
  of an `advance` call)

`flow.profile(dt)` takes one step with every pass timed by
`timestamp-query` and returns milliseconds per kind of pass.

**Buffers** (default method): `state` (physical, always current), `spec`,
`star`, `rprev` (4 complex fields per packed site), `prod` (8 complex
fields per packed site), `phi`, `work`, and the pressure factorisation `lu`
(9 floats per packed site).

Memory of the solver alone, in MB, after packing. These figures predate
the performance work, which made `prod` smaller and `work` a fixed 16 MB;
256 × 64 × 128 now takes 140 MB with its statistics.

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
  one-cell fluxes minus 1/8 of the three-cell fluxes. That is 11 products,
  of which six are wall-normal fluxes that are only ever differenced
  across the channel. Differencing commutes with the transforms and the
  truncation, so it is done on the grid first and 8 fields are transformed:
  uu, uw, ww, the two flux differences for u and w, v ũ, v w̃, and the flux
  difference for v. The scheme is unchanged; results agree with the
  11-product form to rounding (nine digits of kinetic energy after ten
  steps).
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

`flow.stableTimeStep(stats, safety)` combines the convective rate `maxCfl`
and the viscous rate through `rk3TimeStep` in `channel-flow.js`:

    (convective dt / 1.73)^2 + (viscous dt / 2.51)^2 <= safety^2

The half ellipse through the two axis limits lies inside the RK3 stability
region (checked numerically: |R| <= 1 on it, with equality only on the
axes), so this is stable for any safety up to one whichever rate dominates.
The earlier rule, the smaller of the two limits, is not: with both rates at
0.8 of their limits |R| = 1.13. `maxCfl` comes from the statistics pass and
already includes the factors for spectral derivatives (`cfg.cflX`, `cflZ`)
and the fourth-order scheme (`cflY = 1.25`, `viscousY = 5.5`). The notebook
calls it with safety 0.8 (`STEP_SAFETY`) and refreshes the statistics with
every batch. For the Fourier solvers the convective rate is the one in the
moving frame of section 9.5.

## 4. Validation

`validateChannelFlow(device, method, { only })` in `validation.js`. Test
names for `only`: `divergence`, `taylorGreen`, `energy`, `poiseuille`,
`openChannel`, `startup`, `tollmienSchlichting`, `movingFrame`. Also `validateQCriterion`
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
- Each of the four has a `…Terms` twin (`localizedDisturbanceTerms`,
  `kTypeDisturbanceTerms`, `perturbedChannelTerms`,
  `backgroundDisturbanceTerms`) that returns the same field as a list of
  separable terms `{ component, y, x, z }`. The notebook uses these:
  `fillTerms(device, flow, terms)` in `initial-field.js` sums them into
  `flow.state` on the GPU, then `flow.stateWritten()` (the Fourier solver
  transforms and projects there) and `flow.project()`. No full-size array
  is built on the CPU. Terms are summed smallest first, so the weak
  background is not lost against the mean flow. The direct functions are
  kept as the reference: the `initialFields` validation test compares the
  terms, summed on the CPU and built on the GPU, against them (difference
  7.7e-8 of the largest velocity on both solver families).
- `fluxForcing(stats, target, relax)`: holds the bulk velocity in the
  laminar scenarios.
- `openChannelProfile(y) = 1 − (1 − y)² / 4`.

The laminar scenarios run at fixed mass flux; the turbulent one at fixed
pressure gradient.

## 6. The notebook

### 6.1 Cell structure

Order on the page: intro, the 3D figure (with two lines of status in its
lower left corner: time, steps per second, grid, bulk velocity and wall
shear; the rest is in a closed `diagnostics` section of the controls),
then the controls, then the resolution table, then explanatory text, then
statistics plots, then the long explanatory sections.

The control sections, in order: `simulation` (scenario, method, and the
box and grid table, which the set-up cell places there through
`gridSlot`), `set-up` (the scenario's sliders), `rendering` (what is
drawn and how, the view's translation and offset, steps per frame; a
structure's settings are disabled while it is not shown), `animation`,
`statistics` (small copies of the plots), and `diagnostics` (closed by
default: a table of grid, run, flow, resolution and rendering values that
the loop rewrites in place).

Cells that matter for the simulation, and what they depend on:

| Cell | Role |
|---|---|
| `url-settings` | `urlSettings = createUrlSettings()`. Stable. |
| `figure-state` | `figureUi` (expanded state, camera, per-scenario set-up memory, section open states), `controlSection`, `runInput` / `setRunning`, `animationPanel`. Stable. |
| `simulation-figure` | Canvases, camera, video capture, play and record buttons, the expandable. Does **not** depend on the flow, so a restart keeps the camera. Owns `figureState` (dirty flag, video, shift). |
| `scenario-input` | Scenario and method radios. |
| `simulation-inputs` | The set-up form, built from `setupSpec` per scenario; `setup` (every set-up value except the Reynolds number, emitted 300 ms after the form was last touched) and `reynolds` (live). |
| `simulation-controls` | Run-time controls in collapsible sections. Does not depend on the scenario. |
| `simulation-state` | Creates the flow and the views; `live`, `scales`. Re-runs when `setup`, the scenario or the method changes, or the start-over button is pressed (`startOverCount`). |
| `apply-reynolds` | Sets `flow.sim.nu` from the live Reynolds slider. |
| `figure-fit` | Re-centres the camera when the domain size changes. |
| `simulation-loop` | The frame loop. Re-runs when any control changes. |

Conventions from `CLAUDE.md` that shaped this: shared mutable state lives in
objects; everything is cleaned up in `invalidation.then`; `./lib/` imports
only; no npm imports inside lib files.

### 6.2 The frame loop

- Draws only when `figureState.dirty` is set: the flow advanced, the camera
  moved, a canvas came on screen, or a control changed.
- Sends a batch of steps only when the previous batch has finished
  (`device.queue.onSubmittedWorkDone`). Without this the GPU queue grew
  without bound on slow machines. If the batch outlasted a frame, the next
  one is sent from that callback instead of waiting for the next frame,
  except during a recording, which keeps one batch to each frame.
- A batch is `stepsPerFrame` steps at the stable size, or, with "fixed flow
  time per frame" on, as many equal steps as add up to that time (capped at
  400).
- Statistics are requested with every batch and lag the state by a batch
  or two.

### 6.3 Controls and the URL

Every control is registered with `urlSettings.persist(key, codec, default,
input)`. Values at their defaults are not written. Set-up values are
restored from the URL only when the URL names the same scenario.

Keys: `scenario`, `method`, `sx`, `sz` (box lengths in multiples of π; the
K-type box follows `alpha` and `beta`), `nx`, `ny`, `nz`, `re`, `amp`, `alpha`, `beta`, `a2d`, `a3d`, `lx`, `lz`, `height`,
`open`, `noise`, `run`, `steps`, `frame`, `render`, `quality`, `vortices`,
`q`, `colour`, `streaks`, `deficit`, `sdensity`, `repeat`, `outline`,
`show`, `plan`, `fps`, `qp`, `limit`, `fixedtime`, `frametime`.

The Reynolds number applies to the running flow at once. Changing anything
else in the set-up form starts the run again, once the control has been
still for 300 ms. There is no restart button; the start-over button on the
figure reruns the same set-up.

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
- **Slices.** Removed from the notebook: between the 3D view and its
  controls they pushed the controls away from the view, and they have no
  other home yet. `slice-view.js` is kept (cubic interpolation along x and
  z, linear in y, optional grid overlay); the notebook's canvases, its
  `slices` controls and the `show`, `plan` and `cells` URL keys are gone.
- **Travelling view.** `frame` moves all views downstream at a fraction of
  the peak mean velocity, wrapping around. A grid on the lower wall shows
  the wall sliding back.

### 6.4a Spectra

`flow.spectra()` (Fourier solvers) reduces the Fourier coefficients on the
GPU to the fluctuation energy at each streamwise and each spanwise
wavenumber on every plane, the mean flow left out. Each plane's spectrum
sums to that plane's fluctuation energy; checked against the statistics
pass to five or six digits. The `spectra-plots` cell draws E(k) and
k² E(k), each relative to its peak, for the whole channel and for the
plane holding the most fluctuation energy, and reports what is left of
each at the largest retained wavenumber. That is the measure of whether a
run is resolved: the dissipation spectrum should be well past its peak
there. Rounding noise puts a floor about ten decades below the peak of
k² E. Refreshed once a second while on screen. Not yet looked at in a
settled turbulent flow.

### 6.4b Averages over time

`lib/channel-flow/time-average.js` accumulates the plane statistics,
weighted by the time between samples, and returns profiles in wall units
with the two halves of the channel folded together. The loop feeds it
every statistics read from `live.averageFrom` on, in the turbulent
scenario only. `apply-reynolds` resets it and sets the start to 8 time
units ahead, both at the start of a run and when the Reynolds number
changes; a button under the plots restarts it at once.

The `averaged-plots` cell draws the mean profile and the three rms
velocities and the Reynolds shear stress, with the Moser, Kim & Mansour
values (`lib/channel-flow/reference-channel-180.js`, all 65 rows of their
two profile files) as circles when the nominal Re_τ is within 5 of 180.
Below them: the averaging interval, the wall shear on each wall, bulk and
centreline velocity against the reference, and how far the total shear
stress is from a straight line, which is the measure of convergence.

Checked live at the default 64 × 96 × 64 in π × π/2 over 5 time units:
bulk 15.79, centreline 18.29, peak u'u' 8.4 against the reference 7.08.
That excess is the small box and coarse grid, not the averaging: the same
solver at 128³ in 2π × π gives 7.35 (section 9.7).

### 6.4c The turbulence validation

The comparison is part of the interactive view, not a separate run. A
button in the Validation section reloads the page with the query string
of `VALIDATION_RUN` (`lib/channel-flow/turbulence-validation.js`):
turbulent scenario, Re_τ = 180, box 2π × 2 × π, 128³, and jumps to the 3D
view. `compareWithReference` in the same file turns the averaged profiles
into nine checks with limits (`TURBULENCE_LIMITS`). The `averaged-plots`
cell shows them as a table under Statistics and, with small copies of the
two plots, in the statistics section of the controls beside the flow
(`miniAveraged`). Rows are marked ✓ or ✗ only once 12 time units have been
averaged; before that they show the running values. Any turbulent run
near Re_τ = 180 gets the comparison, with a caveat if its box or grid is
smaller than the validation run's.

Run once through the notebook on this machine: t = 20 reached in about
290 s (45 steps per second, 12,900 steps). Differences from the reference
after 12.3 time units of averaging, with the limit in brackets: wall shear
0.07% (2), bulk 0.09% (2), centreline 0.8% (2), mean profile 0.8% (3),
peak rms of u 2.2% (6), v 0.0% (5), w 1.5% (5), peak Reynolds shear stress
0.2% (4), total stress off a straight line 2.0% (4). The last is the only
one that was outside its limit early on: 6.3% after 2 time units, 3.8%
after 6, 2.5% after 8. Its limit was 3% during that run and was widened to
4% afterwards for margin. One run, one seed, one machine.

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
  the sizing table's layout, volume quality on fine grids.
- **Large grids.** Nothing above 64³ was run for more than a few steps.
  512 × 96 × 256 failed to start on the user's machine before the memory
  work (lazy view buffers, packed spectra); whether it starts now is
  unknown. A failed allocation at set-up now reports itself as such.
- **Long runs.** The turbulent scenario has been run to a settled state
  and averaged with the default method, and agrees with the reference data
  (section 9.7). That run was made with a separate solver in the page, at
  one grid and one box only. The notebook's own time average (section
  6.4b) has been watched for 5 time units at the default grid. The
  laminar and K-type scenarios have not been run long.
- **Performance.** Measured on one machine only (Apple GPU, Metal); see
  section 9.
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
?scenario=localized&sx=8&sz=2&nx=512&ny=128&nz=256&re=4000&amp=0.25&lx=1.2&lz=0.5&height=0.35&noise=1e-3
```

That is 8π × 2 × 2π at 512 × 128 × 256, about 8 and 4 wall units in x and z
once turbulent. If it decays, raise `amp` to 0.3 and 0.35, then `re` to
5000. A steady localized forcing was offered as the faithful way to get a
sustained train and has not been built.

## 9. Performance: what was measured and what was done

All figures are from one Apple GPU (Metal 3) in Chrome, with
`flow.profile` and wall-clock timing of `advance` around
`onSubmittedWorkDone`. The test flow is the default localized disturbance.

### 9.1 What the profile showed

At 256 × 64 × 128 the original step took 73 ms on the GPU: 22.5 in the
product `r2c` passes, 21 in the product `c2c` passes, 9.5 predictor, 4.2
projection, 4.1 inverse z, 11.5 inverse x.

Isolated passes showed where that went. A single-field `r2c` took 0.66 ms
reading the physical state and 0.16 ms reading nothing: the butterflies
were a quarter of the pass. Reading six rows of the state instead of one
added 8%. Writing one field of the 11-field product buffer took 0.62 ms
against 0.21 ms into a buffer of its own, and `c2r` into one component of
the `vec4` state took 1.37 ms against 0.20 ms. Changing the number of
invocations per workgroup from 256 to 8 changed nothing.

So a pass costs roughly one sweep of every buffer it touches, at about
70 GB/s, whatever fraction of each cache line it uses, and the arithmetic
is minor. The original design swept the physical state 11 times per stage
to read it and 3 times to write it, and the product buffer 11 times.

### 9.2 Changes, with the step time after each

Wall-clock ms per step at 256 × 64 × 128, default method:

| Change | ms/step |
|---|---|
| Original | 75.9 |
| All products in one forward transform, all components in one inverse (batched in-place FFTs, row groups through a small scratch buffer) | 29.4 |
| Two butterfly stages per barrier | 28.3 |
| Wall-normal flux differences taken before the transforms: 8 fields, no ghost rows, no stencil on the products | 25.0 |
| Interior fast path in the product sample (seven row reads) | 21.3 |

Things tried that did not help: three or four fused stages (slower when
they reduced the invocations loading the line, no better otherwise);
scratch budgets from 0.5 to 64 MB (flat above 8 MB); the column-marching
predictor on its own (same time as before, since the pass was bound by the
product buffer, but it is kept because it fetches each value once).

Across grids, ms per step before and after, default method:

| Grid | Before | After | Ratio |
|---|---|---|---|
| 128 × 64 × 128 | 38.9 | 10.1 | 3.9 |
| 256 × 64 × 128 | 75.9 | 21.3 | 3.6 |
| 256 × 96 × 256 | 258 | 66 | 3.9 |
| 512 × 96 × 256 | 522 | 136 | 3.8 |
| 512 × 128 × 256 | not measured | 180 | |

The cost is now close to 10 ns per grid point per step at every size. The
second-order Fourier method takes 18.7 ms at 256 × 64 × 128 (not measured
before).

Per pass after the changes, ms per step at 256 × 64 × 128: forward x 4.4,
forward z 2.9, predictor 4.5, projection 3.5, inverse z 1.5, inverse x 1.9.

### 9.3 Time step and pacing

- Safety factor 0.5 to 0.8 with the combined bound of section 3.5, and
  statistics refreshed every batch. Run with statistics every four steps,
  the turbulent scenario (64 × 96 × 64, Re_τ = 180, 2400 steps) and the
  localized disturbance at amplitude 0.3 and Re = 4000 (128 × 64 × 128,
  800 steps) stayed stable at 0.8 and at 0.95; the second also at 1.1.
- The next batch is sent when the last one finishes if it outlasted a
  frame.

In the notebook at its defaults (256 × 64 × 128, 4 steps per frame, volume
view drawing), measured over several seconds:

| | Before | After | Ratio |
|---|---|---|---|
| Steps per second | 14.0 | 41.6 | 3.0 |
| Flow time per second | 0.263 | 1.164 | 4.4 |

### 9.4 Validation after the changes

All suites pass: `validateChannelFlow` with `validateQCriterion` 26 of 26
(fourier), 28 of 28 (fourier-second), 29 of 29 (finite-difference), and the
Poisson suite 18 of 18. The batched transforms alone reproduced Taylor–Green,
Poiseuille and open-channel results digit for digit, and the remaining
tests to rounding; multi-chunk and split-field configurations are bitwise
identical to the single-pass one. With 8 fields the values move in the last
digits, as expected of a reordering of sums: Tollmien–Schlichting growth
rate error 0.33% and 0.013% with order 4.7, inviscid energy drift 2.16e-5
and 6.87e-6, start-up order 3.9.

### 9.5 Moving frame of reference

The Fourier solvers can be solved on a grid that slides downstream at a
speed c (`sim.frameSpeed`). The velocities remain those seen from the
walls and the walls stay at rest; only the grid's position moves. So the
one change to the equations is that d/dt gains c d/dx, which is `i kx c`
times each component, added in the predictor. The wall rules, the products
and everything else in space are untouched, and with c = 0 nothing changes.
`sim.frameOffset` is how far the grid has travelled, modulo the length;
grid point i is at `(i + 1/2) dx + frameOffset` in the frame of the walls.
c may be changed between calls to `advance`.

The convective rate then depends on u - c. The statistics pass returns the
largest of `A u + B` and of `-A u + B` (`cflForward`, `cflBackward`, with
`A = cflStreamwise` and B the spanwise and wall-normal parts), from which
the rate in any frame is `max(cflForward - A c, cflBackward + A c)`.
`flow.bestFrameSpeed(stats)` is the c that minimises it, about half the
centreline speed, and halves the streamwise part. The notebook sets it
before every batch, and passes the views the travelling view's shift minus
`frameOffset` for the fields and the shift itself for the wall grid.

Checks: a run in which the grid travels three cells reproduces the run on
a grid at rest, moved three cells, to 1e-6 of the largest speed (the
`movingFrame` validation test, both Fourier methods; 3e-7 on the localized
disturbance at 128 × 64 × 64). In the plan view the low-speed spots appear
where the state places them in the frame of the walls.

What it buys depends on how much of the limit is streamwise convection.
Rates over their limits, grid at rest and moving, and the viscous rate:

| Case | Convective, at rest | Convective, moving | Viscous | Step gain |
|---|---|---|---|---|
| Localized, 256 × 64 × 128, Re 3000 | 26.6 | 13.3 | 8.8 | 1.76 |
| Localized, 512 × 96 × 256, Re 3000 | 27.1 | 13.5 | 18.9 | 1.42 |
| Turbulent, 64 × 96 × 64, Re_τ 180 | 748 | 382 | 1223 | 1.12 |

In the notebook at its defaults the step went from about 0.028 to about
0.05, and flow time per second from 1.16 to 2.35 (0.263 originally),
measured over t = 8 to 20 at 47 steps per second. The turbulent scenario
ran 1600 steps stably with the moving frame at safety 0.8, with a mean step
11% longer than on the grid at rest.

### 9.6 Implicit viscosity

`opts.implicitViscosity` (fourth-order Fourier solver only; the notebook
turns it on for the default method, and `fourier-implicit` names it in the
validation suite). The whole viscous term, wall-normal and in-plane, is
advanced by Crank–Nicolson within each Runge–Kutta stage, with weights
(γ + ζ) / 2 on the old and new values (Le & Moin 1991); the convective term
is explicit as before. So the viscous term is second order in time and
places no limit on the step.

How it is put together:

- The predictor already marches up each column. It now also solves, for
  the change x in each component over the stage,
  `(1 - θ (L - k²)) x = right-hand side`, with θ = (γ + ζ) dt ν / 2 and L
  the wall-normal operator as a matrix with three entries either side of
  the diagonal. That matrix depends on the wavenumber and on the step, which
  changes every batch, so it is reduced in the shader as the thread climbs
  and solved on the way back down. Only the banded rows of L are tabulated
  (`tables.bands`, 14 floats per row, built on the CPU by applying the
  shader's stencils and ghost rules to unit vectors).
- **Solve for the change, not the velocity.** Solving for the new velocity
  itself lost a digit or two to rounding at every stage: Taylor–Green went
  from 8e-7 to 2.5e-5 and the error grew with the number of steps. In the
  increment form it is 3e-7.
- **The pressure is carried from stage to stage** (field 3 of `spec`). Its
  gradient goes into the predictor, and the projection finds only the
  change (`params.carry`). Without that, the projection after an implicit
  step is first-order accurate at the walls. Loading a state sets the
  pressure to zero.
- `rprev` holds the explicit terms only.

Validation: all 21 tests pass with the values of the explicit scheme
(Tollmien–Schlichting growth rate error 0.33% and 0.014%, order 4.5;
Taylor–Green 3e-7; start-up order 3.5). On the localized disturbance at
128 × 64 × 64 to t = 2, the implicit scheme at dt = 0.08 and the explicit
one at dt = 0.04 both differ from a reference at dt = 0.0025 by 1.1e-5 of
a velocity scale of one, which is the rounding floor of the comparison.

Cost and gain:

- 22.6 ms per step against 20.4 at 256 × 64 × 128 (predictor 6.9 ms
  against 4.8), and 10 MB more.
- Turbulent, 64 × 96 × 64, Re_τ = 180, moving frame, safety 0.8: mean step
  1.68e-3 against 5.66e-4, a factor of 3.0, stable over 1600 steps. In
  the notebook it ran 4760 steps to t = 10 with wall shear near the
  driving force.
- Default scenario in the notebook: step about 0.061 against 0.05, flow
  time per second 2.47 against 2.35.

### 9.7 Long-run turbulence statistics

The check that the implicit scheme gives the right turbulence, not only
the right laminar test cases. Two runs that differ only in
`implicitViscosity`, compared with each other and with Moser, Kim &
Mansour (1999), Re_τ = 178.12 (`chan180.means` and `chan180.reystress`
from turbulence.oden.utexas.edu).

Set-up: Re_τ = 180, box 2π × 2 × π, 128 × 128 × 128, stretch 2 (Δx⁺ = 8.8,
Δz⁺ = 4.4, Δy⁺ from 0.42 to 5.8), fourth-order Fourier solver, moving
frame, safety 0.8, started from `perturbedChannel`. The first 8 time
units are discarded and the next 20 averaged, sampling the plane
statistics every 20 steps. The two halves of the channel are averaged
together. Everything is in wall units with the nominal friction velocity
of one.

| | implicit | explicit | reference |
|---|---|---|---|
| wall shear, lower / upper | 1.0015 / 1.0016 | 1.0045 / 1.0056 | 1 |
| bulk velocity | 15.76 | 15.70 | 15.68 |
| centreline velocity | 18.33 | 18.22 | 18.30 |
| U⁺ at y⁺ = 10 | 8.57 | 8.56 | 8.52 |
| U⁺ at y⁺ = 30 | 14.00 | 13.93 | 13.87 |
| U⁺ at y⁺ = 100 | 17.16 | 17.11 | 17.15 |
| largest error in U⁺ | 0.14 | 0.085 | |
| peak u'u' (at y⁺) | 7.35 (14.8) | 7.37 (14.7) | 7.08 (14.6) |
| peak v'v' (at y⁺) | 0.714 (57) | 0.709 (55) | 0.699 (53) |
| peak w'w' (at y⁺) | 1.157 (41) | 1.176 (35) | 1.182 (35) |
| peak -u'v' (at y⁺) | 0.725 (31.5) | 0.727 (31.4) | 0.723 (31.0) |
| total stress, largest departure from linear | 0.0067 | 0.0071 | 0 |
| largest difference in U between the halves | 0.14 | 0.35 | 0 |
| largest divergence seen | 3.8e-6 | 5.4e-6 | |
| mean time step | 1.65e-3 | 3.55e-4 | |
| ms per step | 23.3 | 19.9 | |
| flow time per second | 0.0710 | 0.0178 | |

What it shows:

- **The two schemes agree to within the sampling error.** Their largest
  differences are 0.10 in U⁺, 0.12 in u'u', 0.035 in w'w', 0.013 in v'v'
  and 0.011 in u'v'. The two halves of one run differ by more than that
  in U (0.14 and 0.35), which is the measure of how far 20 time units in
  this box are from converged.
- **Both agree with the reference**: the mean profile within 0.14 of a
  wall unit everywhere, the Reynolds shear stress within 0.01, the wall
  shear within 0.6% of the driving force, and the total stress linear to
  0.7%.
- **u'u' peaks about 4% high in both runs**, in the right place. Since it
  is common to both it is not the time scheme. Candidates, not separated
  here: the box is a quarter of the reference's 4π × 2π, the streamwise
  resolution is coarser than the wall-normal and spanwise, and Re_τ is 180
  against 178.
- **The implicit scheme is 4.0 times faster in flow time per second**: a
  step 4.65 times longer at 17% more cost per step. At this grid the
  explicit step is held down by the viscous limit of the 0.42 wall-unit
  cells.

How it was run: a second solver created in the notebook page through the
debug MCP, with the notebook's own run paused, sampling every 20 steps
with equal weights. The notebook now takes the same average itself
(section 6.4b), so the comparison can be repeated there by choosing the
turbulent scenario with this box and grid; that has not been done for the
full 20 time units.

### 9.8 What is left

- **The time step is now set by convection alone**, at about half the
  centreline speed in x plus the spanwise and wall-normal parts. In the
  turbulent scenario the wall-normal part, v over the height of the thin
  wall cells, is likely the next thing to look at.
- **Predictor and projection** are now 8 of the 21 ms. Both are bound by
  the buffers they sweep. Merging them into one column pass would save one
  sweep of `star`; writing the provisional velocity over `spec` in place
  would remove `star` altogether.
- The `rprev` and `star` buffers carry a fourth field that is never used.

Not on the table: changing the convective scheme. A rotational form needs
3 products but gives up the energy conservation the scheme was chosen for.

## 10. Things that went wrong, so they are not repeated

- Rebuilding the simulation on every slider event exhausted GPU buffers. The
  set-up is now applied after a 300 ms pause in the form's input events.
  (It was first applied by a button, which let the settings on screen
  disagree with the run.)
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

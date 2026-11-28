// The settings and the start/stop button for the mp4 export of the 3D
// view, in the style of the animation panel of the line-sweep terrain
// lighting notebook: everything sits behind a <details> so that it does not
// crowd the simulation controls it is appended to.
//
// The recording is WYSIWYG. Frames come off the live canvas at whatever size
// it has, so the way to choose a resolution is to expand the figure and size
// the window; the readout shows the size a recording would have.
//
// The panel only holds controls and text. The notebook owns the recorder and
// the frame loop: it assigns `onToggle`, reads `settings()` when a recording
// starts, and reports back through `setRecording`, `setStatus` and
// `setReadout`. That keeps the panel alive across restarts of the
// simulation, which replace the recorder.
//
// `Inputs` and `html` are notebook builtins and are injected.

export function createAnimationPanel({ Inputs, html }) {
  const fpsEl = Inputs.radio([24, 30, 60], { label: 'fps', value: 30 });
  const qpEl = Inputs.range([10, 34], { label: 'qp (lower = better)', value: 22, step: 1 });
  const limitEl = Inputs.range([0, 120], { label: 'stop after (s of video, 0 = never)', value: 0, step: 1 });

  // When switched on, every frame covers this much flow time: the number of
  // steps in a batch and their size are then chosen to add up to it. The
  // slider is logarithmic because the time scales of the scenarios differ by
  // more than a factor of ten.
  const fixedEl = Inputs.toggle({ label: 'fixed flow time per frame', value: false });
  const timeEl = Inputs.range([0.0005, 1], { label: 'flow time per frame', value: 0.05, transform: Math.log });
  // The slider stays visible and is disabled while the mode is off or a
  // recording is running.
  let recording = false;
  const disable = (el, off) => el.querySelectorAll('input, select').forEach((n) => { n.disabled = off; });
  const syncTime = () => disable(timeEl, recording || !fixedEl.value);
  fixedEl.addEventListener('input', syncTime);
  syncTime();

  const mono = 'font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace; opacity:0.72;';
  const readout = html`<div style="${mono} margin:2px 0 6px 0;"></div>`;
  const status = html`<div style="${mono} margin:4px 0 0 0; min-height:1.5em;"></div>`;
  const button = html`<button type="button" style="font:inherit; padding:3px 10px; cursor:pointer;">Record mp4</button>`;

  const details = html`<details class="channel-animation"
    style="margin-top:6px; border-top:1px solid rgba(128,128,128,0.3); padding-top:6px;">
    <summary style="cursor:pointer; user-select:none;">animation</summary>
  </details>`;
  const body = html`<div style="padding-top:4px;"></div>`;
  for (const el of [qpEl, limitEl, fpsEl, fixedEl, timeEl, readout, button, status]) body.appendChild(el);
  details.appendChild(body);

  const panel = {
    element: details,
    // Exposed so that the notebook can keep the settings in the URL.
    inputs: { fps: fpsEl, qp: qpEl, limit: limitEl, fixed: fixedEl, time: timeEl },
    /** Call after setting `inputs.fixed` from outside. */
    sync: syncTime,
    /** Assigned by the notebook: called when the button is clicked. */
    onToggle: null,

    settings() {
      return {
        fps: Number(fpsEl.value),
        quantizationParameter: Number(qpEl.value),
        // Seconds of video after which the recording stops; 0 for no limit.
        limit: Number(limitEl.value),
        // Flow time each frame covers; 0 to advance by a fixed number of steps.
        timePerFrame: fixedEl.value ? Math.max(0, Number(timeEl.value) || 0) : 0,
      };
    },

    /** The stream geometry and rate are fixed once a recording starts. */
    setRecording(active) {
      recording = active;
      button.textContent = recording ? 'Stop and save' : 'Record mp4';
      for (const el of [fpsEl, qpEl, limitEl, fixedEl]) disable(el, recording);
      syncTime();
    },

    setStatus(text) { status.textContent = text || ''; },
    setReadout(text) { readout.textContent = text || ''; },
  };
  button.addEventListener('click', () => panel.onToggle?.());
  return panel;
}

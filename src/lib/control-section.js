// A collapsible group of controls for a figure's controls panel: a
// <details> whose summary is the group's name.
//
// A hairline rule separates each section from the one above it. The first
// section of a panel has nothing above it to be separated from, so it is
// created with `divider: false`. This is the one place that decides how
// sections look; notebooks should use it instead of styling their own.

/**
 * @param {string} label - shown in the summary
 * @param {Object} [opts]
 * @param {boolean} [opts.open] - whether the section starts open
 * @param {boolean} [opts.divider] - false for the first section of a panel
 * @param {Iterable<Node | null | undefined>} [opts.children] - controls to
 *   put in the section; more can be appended to `body` later
 * @returns {{ details: HTMLDetailsElement, body: HTMLDivElement }}
 */
export function createControlSection(label, { open = true, divider = true, children = [] } = {}) {
  const details = document.createElement('details');
  details.className = 'control-section';
  details.style.cssText = divider
    ? 'margin-top: 6px; border-top: 1px solid rgba(128, 128, 128, 0.3); padding-top: 6px;'
    : 'margin-top: 0; padding-top: 0;';
  const summary = document.createElement('summary');
  summary.style.cssText = 'cursor: pointer; user-select: none;';
  summary.textContent = label;
  const body = document.createElement('div');
  body.style.paddingTop = '4px';
  for (const child of children) if (child) body.appendChild(child);
  details.append(summary, body);
  details.open = open;
  return { details, body };
}

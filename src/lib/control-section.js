// A collapsible group of controls for a figure's controls panel: a
// <details> whose summary is the group's name.
//
// The look is in src/styles.css under `.control-section`, including the
// hairline rule that separates each group from the one above it and is
// left off the first. Notebooks should use this and not style their own.

/**
 * @param {string} label - shown in the summary
 * @param {Object} [opts]
 * @param {boolean} [opts.open] - whether the section starts open
 * @param {Iterable<Node | null | undefined>} [opts.children] - controls to
 *   put in the section; more can be appended to `body` later
 * @returns {{ details: HTMLDetailsElement, body: HTMLDivElement }}
 */
export function createControlSection(label, { open = true, children = [] } = {}) {
  const details = document.createElement('details');
  details.className = 'control-section';
  const summary = document.createElement('summary');
  summary.textContent = label;
  const body = document.createElement('div');
  body.style.paddingTop = '4px';
  for (const child of children) if (child) body.appendChild(child);
  details.append(summary, body);
  details.open = open;
  return { details, body };
}

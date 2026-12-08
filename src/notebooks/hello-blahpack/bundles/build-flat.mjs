#!/usr/bin/env node
// Writes index-flat.html: this notebook as a single file whose only imports are
// stdlib (esm.sh) and blahpack (npm:), for pasting cell by cell into an
// Observable notebook.
//
//   node src/notebooks/hello-blahpack/bundles/build-flat.mjs
//
// Relative to index.html:
//   - The ./lib/ helpers become cells at the end, each wrapped in a function so
//     only the names the notebook imports become variables.
//   - deps-graph.json and aaa-source.txt become cells at the end.
//   - The solver worker is built from source in a Blob: the AAA listing, plus
//     blahpack's examples/laplace solver and laplace-worker.js, with npm:
//     imports pointed at jsDelivr (a worker can't resolve npm:).
//   - TypeScript cells become JavaScript cells (types stripped).
//
// The solver source comes from the blahpack commit pinned in
// blahpack-source.mjs. Run build.mjs first so aaa-source.txt is current.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';
import { blahpackSource } from './blahpack-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const NB = resolve(HERE, '..');
const LIB = resolve(NB, 'lib');
const BLAHPACK = blahpackSource();
const read = (p) => readFileSync(p, 'utf8');

const INDENT = '    ';
const indent = (s) => s.split('\n').map((l) => (l ? INDENT + l : l)).join('\n');
const dedent = (s) => {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n');
  const n = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(n)).join('\n');
};
// Text as a template literal, so it stays readable line by line.
const templateLiteral = (s) => '`' + s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`';
const cell = (id, type, body) => `  <script id="${id}" type="${type}">\n${indent(body)}\n  </script>`;

// ---- The ./lib/ helpers, as cells ----

const libImports = [];
const libCells = [];
function libCell(file, names) {
  const src = read(resolve(LIB, file)).replace(/^export (?=(async )?function |const |let |class )/gm, '').trimEnd();
  if (/^\s*(import|export)\b/m.test(src)) throw new Error(`${file} still has an import or export`);
  const id = 'lib-' + file.replace(/\.js$/, '');
  libCells.push(cell(id, 'module',
    `// ${file}, from the notebooks repository's src/lib.\n` +
    `const { ${names.join(', ')} } = (() => {\n${indent(src)}\n\n${INDENT}return { ${names.join(', ')} };\n})();`));
}

// ---- Rewrite the notebook's cells ----

const html = read(resolve(NB, 'index.html'));
const cellRe = /  <script ([^>]*)>\n([\s\S]*?)\n  <\/script>/g;
const out = html.replace(cellRe, (whole, attrs, body) => {
  const id = attrs.match(/id="([^"]+)"/)[1];
  const type = attrs.match(/type="([^"]+)"/)[1];
  let src = dedent(body);

  // Cells are recognized by what they contain, not by id, since ids change when
  // the notebook is edited.
  const LIB_IMPORT = /^import \{ ([^}]+) \} from '\.\/lib\/([\w-]+\.js)';\n?/gm;
  if (src.match(LIB_IMPORT)) {
    // The ./lib/ imports: replaced by the lib-* cells at the end.
    for (const m of src.matchAll(LIB_IMPORT)) {
      libImports.push([m[2], m[1].split(',').map((s) => s.trim())]);
    }
    src = src.replace(LIB_IMPORT, '').trim();
    if (!src) return null;
  }
  if (src.includes('laplace-worker.js')) {
    src = src.replace(
      "const laplaceWorker = new Worker(new URL('./laplace-worker.js', import.meta.url), {type: 'module'});\n" +
      "invalidation.then(() => laplaceWorker.terminate());",
      [
        "// The worker runs the AAA listing below plus the solver source, as one module.",
        "// Workers can't resolve npm: specifiers, so those point at jsDelivr instead.",
        "const cdn = (s) => s.replace(/from 'npm:([^']+)'/g, \"from 'https://cdn.jsdelivr.net/npm/$1/+esm'\");",
        "const laplaceWorkerUrl = URL.createObjectURL(new Blob([cdn(aaaSource), '\\n', cdn(laplaceSolverSource)], {type: 'text/javascript'}));",
        "const laplaceWorker = new Worker(laplaceWorkerUrl, {type: 'module'});",
        "invalidation.then(() => { laplaceWorker.terminate(); URL.revokeObjectURL(laplaceWorkerUrl); });",
      ].join('\n'));
    if (src.includes('laplace-worker.js')) throw new Error('worker cell not rewritten');
  }
  // deps-graph.json and aaa-source.txt become the data cells at the end.
  src = src.replace(/^import laplaceDeps from '\.\/deps-graph\.json';\n?/m, '');
  src = src.replace(/^const aaaSource = await FileAttachment\("aaa-source\.txt"\)\.text\(\);\n?/m, '');
  if (/\bFileAttachment\(|from '\.\/|import\.meta/.test(src)) throw new Error(`cell ${id} still refers to a local file`);

  let newAttrs = attrs;
  if (type === 'text/x-typescript' || type === 'text/x-tsx') {
    src = stripTypeScriptTypes(src, { mode: 'strip' }).replace(/[ \t]+$/gm, '');
    newAttrs = attrs.replace(/type="[^"]+"/, 'type="module"');
  }
  return `  <script ${newAttrs}>\n${indent(src)}\n  </script>`;
});
// Drop the removed cells (and the newline before each).
const kept = out.replace(/\nnull(?=\n)/g, '');

for (const [file, names] of libImports) libCell(file, names);

// ---- Data and source cells ----

const aaaSource = read(resolve(NB, 'aaa-source.txt')).trimEnd();
const deps = JSON.parse(read(resolve(NB, 'deps-graph.json')));

// The rest of the worker: blahpack's examples/laplace solver and least-squares
// wrapper, then laplace-worker.js. aaa comes from the AAA listing it is joined to.
const strip = (s, re) => {
  const r = s.replace(re, '');
  if (r === s) throw new Error(`no match for ${re}`);
  return r;
};
let lssolve = read(resolve(BLAHPACK, 'examples/laplace/lssolve.js'));
lssolve = strip(lssolve, /^import dgels from '\.\.\/\.\.\/lib\/lapack\/dgels\/lib\/strided\.js';$/m);
let laplace = read(resolve(BLAHPACK, 'examples/laplace/laplace.js'));
laplace = strip(laplace, /^import \{ aaa \} from '\.\.\/aaa-pure\.js';\n/m);
laplace = strip(laplace, /^import \{ lssolve \} from '\.\/lssolve\.js';\n/m);
let worker = read(resolve(NB, 'laplace-worker.js'));
worker = strip(worker, /^import \{ laplace \} from '\.\/laplace-bundle\.js';\n/m);
const solverSource = [
  "import { strided as dgels } from 'npm:@rreusser/blahpack/lapack/dgels';",
  '',
  '// ---- examples/laplace/lssolve.js ----',
  lssolve.trim(),
  '',
  '// ---- examples/laplace/laplace.js ----',
  laplace.trim(),
  '',
  '// ---- laplace-worker.js ----',
  worker.trim(),
].join('\n');
for (const [name, s] of [['aaa-source.txt', aaaSource], ['solver', solverSource]]) {
  const rest = s.split('\n').filter((l) => /^import /.test(l) && !/from '(npm:|https:)/.test(l));
  if (rest.length) throw new Error(`${name} has local imports:\n${rest.join('\n')}`);
}

const dataCells = [
  cell('aaa-source-text', 'module',
    "// The AAA driver, blahpack's examples/aaa-pure.js with its imports published.\n" +
    `const aaaSource = ${templateLiteral(aaaSource)};`),
  cell('laplace-solver-source', 'module',
    "// The rest of the solver worker's source (see the worker cell).\n" +
    `const laplaceSolverSource = ${templateLiteral(solverSource)};`),
  cell('laplace-deps-json', 'module',
    "// The routine call graph, from bundles/deps-graph.mjs.\n" +
    `const laplaceDeps = ${JSON.stringify(deps)};`),
];

const flat = kept.replace(/\n<\/notebook>\s*$/, '\n' + [...dataCells, ...libCells].join('\n') + '\n</notebook>\n');
if (/<\/script>/.test(aaaSource + solverSource)) throw new Error('source would close a <script> early');
writeFileSync(resolve(NB, 'index-flat.html'), flat);
console.log(`wrote ${resolve(NB, 'index-flat.html')} (${(flat.length / 1024).toFixed(0)} KB)`);

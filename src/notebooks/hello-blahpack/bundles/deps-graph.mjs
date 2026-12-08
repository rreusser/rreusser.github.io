#!/usr/bin/env node
// Write deps-graph.json: every BLAS/LAPACK routine in laplace-bundle.js, and
// which calls which, for the call-graph figure.
//
//   node src/notebooks/hello-blahpack/bundles/deps-graph.mjs
//
// It bundles exactly what build.mjs bundles and reads esbuild's metafile, so the
// node set is the set of blahpack modules that actually ship in the bundle and an
// edge is a module importing another. Entry routines are those the solver in
// blahpack's examples/ imports itself.

import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blahpackSource } from './blahpack-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
// The blahpack commit pinned in blahpack-source.mjs, as build.mjs uses.
const BLAHPACK = blahpackSource();

// What the solver uses each directly-called routine for.
const ENTRY = {
  dgels: 'least-squares fits of the polynomial and pole coefficients',
  zggev: 'poles of the AAA rational function',
  zgesvd: 'AAA weights, when inverse iteration does not converge',
  ztrsv: 'AAA weights by inverse iteration',
  zgemv: 'QR updates and rational function evaluation',
  zaxpy: 'QR updates',
  zcopy: 'QR updates',
  zdscal: 'QR updates',
  dznrm2: 'QR updates and inverse iteration',
  zlartg: 'QR row deletion',
  zrot: 'QR row deletion',
  zladiv: 'pole locations from the eigenvalues',
  zlacgv: 'QR row deletion and the weights from the SVD',
  zlacpy: 'the triangular factor handed to the SVD',
  zlaset: 'the triangular factor handed to the SVD',
};

const r = await build({
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['main', 'module'],
  logLevel: 'warning',
  preserveSymlinks: true,
  stdin: {
    contents: `export { laplace, pointInPolygon } from './examples/laplace/laplace.js';`,
    resolveDir: BLAHPACK,
    sourcefile: 'laplace-entry.js',
    loader: 'js',
  },
  write: false,
  outfile: 'out.js',
  metafile: true,
});

const MODULE = /(?:^|\/)lib\/(blas|lapack)\/([a-z0-9]+)\/lib\//;
const moduleOf = (path) => {
  const m = path.match(MODULE);
  return m ? { pkg: m[1], id: m[2] } : null;
};

const nodes = new Map();
const edges = new Set();
const entries = new Set();
for (const [path, input] of Object.entries(r.metafile.inputs)) {
  const from = moduleOf(path);
  if (from && !nodes.has(from.id)) nodes.set(from.id, from);
  for (const imp of input.imports) {
    const to = moduleOf(imp.path);
    if (!to) continue;
    if (from && from.id !== to.id) edges.add(`${from.id} ${to.id}`);
    if (!from && /(?:^|\/)examples\//.test(path)) entries.add(to.id);
  }
}

const edgeList = [...edges].map((e) => e.split(' ')).sort();
const fanIn = new Map();
for (const [, b] of edgeList) fanIn.set(b, (fanIn.get(b) ?? 0) + 1);

const out = {
  nodes: [...nodes.values()].sort((a, b) => a.id.localeCompare(b.id)).map(({ pkg, id }) => {
    const desc = JSON.parse(readFileSync(resolve(BLAHPACK, `lib/${pkg}/${id}/package.json`), 'utf8')).description;
    return {
      id,
      pkg,
      ...(entries.has(id) ? { entry: ENTRY[id] ?? 'called by the solver' } : {}),
      url: `https://github.com/rreusser/blahpack/tree/main/lib/${pkg}/${id}`,
      fanIn: fanIn.get(id) ?? 0,
      desc,
    };
  }),
  edges: edgeList,
};

const missing = [...entries].filter((id) => !ENTRY[id]);
if (missing.length) console.warn(`no ENTRY description for: ${missing.join(', ')}`);
writeFileSync(resolve(HERE, '..', 'deps-graph.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${out.nodes.length} routines (${entries.size} called directly), ${out.edges.length} calls`);

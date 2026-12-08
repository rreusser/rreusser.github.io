#!/usr/bin/env node
// Rebuild laplace-bundle.js, the Costa (2020) AAA-Laplace solver from
// blahpack's examples/, for this notebook's worker, and aaa-source.txt, the
// AAA listing shown in the notebook.
//
//   node src/notebooks/hello-blahpack/bundles/build.mjs [--check]
//
// examples/ is not part of the npm package, so the solver and the blahpack
// routines it calls (zgesvd, zggev, dgels, BLAS) are bundled to one
// self-contained ESM file next to index.html. The source is the blahpack
// commit pinned in blahpack-source.mjs, not the clone's working tree.

import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BLAHPACK_COMMIT, blahpackSource } from './blahpack-source.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '..');
const BLAHPACK = blahpackSource();

const check = process.argv.includes('--check');
const r = await build({
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['main', 'module'],
  logLevel: 'warning',
  banner: { js: `// Built by bundles/build.mjs from blahpack ${BLAHPACK_COMMIT}.` },
  // Built as if into the extracted source and then written here, so the module
  // paths in the bundle's comments read examples/... and node_modules/...,
  // the same on any machine. preserveSymlinks keeps @stdlib under
  // node_modules/ rather than the clone it is linked from.
  absWorkingDir: BLAHPACK,
  preserveSymlinks: true,
  stdin: {
    contents: `export { laplace, pointInPolygon } from './examples/laplace/laplace.js';`,
    resolveDir: BLAHPACK,
    sourcefile: 'laplace-entry.js',
    loader: 'js',
  },
  outfile: resolve(BLAHPACK, 'laplace-bundle.js'),
  write: false,
});
const bundle = r.outputFiles[0].text;
if (check) {
  console.log(`built ${bundle.length} bytes (not written)`);
} else {
  writeFileSync(resolve(OUT, 'laplace-bundle.js'), bundle);
  console.log(`wrote ${resolve(OUT, 'laplace-bundle.js')}`);
}

// The AAA driver's source, shown as a code block in the notebook. A .txt name,
// so the dev server serves it as text rather than transforming it as a module.
//
// The repo-relative imports are rewritten to the published packages (stdlib
// from esm.sh, blahpack via npm:), so the block reads as code a reader could
// paste. Any import with no published equivalent is left as it is.
const publishedImport = (line) => line
  .replace(/^import (\w+) from '@stdlib\/([\w/-]+?)\/lib\/index\.js';$/,
    (_, name, path) => `import ${name} from 'https://esm.sh/@stdlib/${path.replaceAll('/', '-')}';`)
  .replace(/^import (\w+) from '\.\.\/lib\/((?:blas|lapack)\/\w+)\/lib\/strided\.js';$/,
    (_, name, path) => `import { strided as ${name} } from 'npm:@rreusser/blahpack/${path}';`);
if (!check) {
  const src = readFileSync(resolve(BLAHPACK, 'examples/aaa-pure.js'), 'utf8');
  writeFileSync(resolve(OUT, 'aaa-source.txt'), src.split('\n').map(publishedImport).join('\n'));
  console.log(`wrote ${resolve(OUT, 'aaa-source.txt')}`);
}

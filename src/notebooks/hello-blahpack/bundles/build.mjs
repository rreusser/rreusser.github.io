#!/usr/bin/env node
// Rebuild laplace-bundle.js, the Costa (2020) AAA-Laplace solver from
// blahpack's examples/, for this notebook's worker.
//
//   node src/notebooks/hello-blahpack/bundles/build.mjs [--check]
//
// examples/ is not part of the npm package, so the solver and the blahpack
// routines it calls (zgesvd, zggev via prz, dgels, BLAS) are bundled to one
// self-contained ESM file next to index.html. Point at another checkout with
// BLAHPACK=/path/to/blahpack.

import { build } from 'esbuild';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '..');
const BLAHPACK = process.env.BLAHPACK ?? resolve(homedir(), 'gh/rreusser/blahpack');

if (!existsSync(resolve(BLAHPACK, 'examples/laplace/laplace.js'))) {
  console.error(`error: blahpack examples not found at ${BLAHPACK}; set BLAHPACK=/path/to/blahpack`);
  process.exit(1);
}

const check = process.argv.includes('--check');
const r = await build({
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  mainFields: ['main', 'module'],
  logLevel: 'warning',
  // stdin keeps machine-specific absolute paths out of the committed file;
  // resolveDir lets @stdlib resolve out of blahpack's node_modules.
  stdin: {
    contents: `export { laplace, pointInPolygon } from './examples/laplace/laplace.js';`,
    resolveDir: BLAHPACK,
    sourcefile: 'laplace-entry.js',
    loader: 'js',
  },
  outfile: resolve(OUT, 'laplace-bundle.js'),
  write: !check,
});
console.log(check ? `built ${r.outputFiles[0].contents.length} bytes (not written)` : `wrote ${resolve(OUT, 'laplace-bundle.js')}`);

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

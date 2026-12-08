// The blahpack source this notebook's generated files are built from.
//
// The solver lives in blahpack's examples/, which the npm package doesn't
// include, so the build scripts read it from a local blahpack clone. They read
// a fixed commit, extracted with git archive, rather than the clone's working
// tree: a rebuild should never pick up whichever branch is checked out or an
// uncommitted edit.
//
// To move to a newer blahpack, change BLAHPACK_COMMIT, rerun build.mjs and
// deps-graph.mjs, and commit the regenerated files together with this one.
// Point at another clone with BLAHPACK=/path/to/blahpack.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, realpathSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { join, resolve } from 'node:path';

export const BLAHPACK_COMMIT = '852e2ac3cf74f2b6533df0e89441385a8db8b94d';

const CLONE = process.env.BLAHPACK ?? resolve(homedir(), 'gh/rreusser/blahpack');

let dir = null;

// Extracts lib/, examples/ and package.json at BLAHPACK_COMMIT to a temporary
// directory, removed on exit, and returns its path. node_modules (for @stdlib)
// is linked from the clone.
export function blahpackSource() {
  if (dir) return dir;
  if (!existsSync(join(CLONE, '.git'))) {
    throw new Error(`no blahpack clone at ${CLONE}; set BLAHPACK=/path/to/blahpack`);
  }
  try {
    execFileSync('git', ['-C', CLONE, 'cat-file', '-e', `${BLAHPACK_COMMIT}^{commit}`], { stdio: 'ignore' });
  } catch {
    throw new Error(`blahpack commit ${BLAHPACK_COMMIT} is not in ${CLONE}; run git fetch there`);
  }
  if (!existsSync(join(CLONE, 'node_modules'))) {
    throw new Error(`${CLONE} has no node_modules; run npm install there`);
  }
  // The real path, since esbuild resolves symlinks such as macOS's /var.
  dir = realpathSync(mkdtempSync(join(tmpdir(), 'blahpack-')));
  process.on('exit', () => rmSync(dir, { recursive: true, force: true }));
  const tar = execFileSync('git', ['-C', CLONE, 'archive', BLAHPACK_COMMIT, 'lib', 'examples', 'package.json'], { maxBuffer: 1 << 30 });
  execFileSync('tar', ['-x', '-C', dir], { input: tar });
  symlinkSync(join(CLONE, 'node_modules'), join(dir, 'node_modules'));
  return dir;
}

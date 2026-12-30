// A portable release uses only the committed site and licence notices.
// Refuse stale output rather than silently packaging an earlier edition.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../shared/site.mjs';
const git = (...args) => execFileSync('git', args, { cwd: ROOT, windowsHide: true, encoding: 'utf8' }).trim();
const files = ['site', 'LICENSE', 'LICENSE-CONTENT.md', 'LICENSES', 'NOTICE'];
if (git('status', '--porcelain', '--', ...files))
  throw Error('Commit the verified site and notices before making an offline release.');
const revision = git('rev-parse', '--short', 'HEAD');
const out = path.join(ROOT, 'output', 'offline');
fs.mkdirSync(out, { recursive: true });
const file = path.join(out, 'Rattlify-' + revision + '.zip');
git('archive', '--format=zip', '--output=' + file, 'HEAD', '--', ...files);
console.log('Portable copy', file);
console.log('Extract the ZIP and open site/index.html.');

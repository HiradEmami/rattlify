// Read one immutable commit without checking out, fetching or writing to
// the translator's branch. Only exact, known course filenames are extracted.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { unzipSync } from 'fflate';
import { ROOT } from '../shared/site.mjs';
import { inventory, fingerprint, read } from './course.mjs';

const [branch, ...options] = process.argv.slice(2);
if (!branch || options.some((opt) => opt !== '--watch'))
  throw Error('Use npm run sync:books -- trusted-local-branch [--watch]');
const git = (...args) => execFileSync('git', args, { cwd: ROOT, maxBuffer: 64 * 1024 * 1024, windowsHide: true });
const watch = options.includes('--watch');
const records = path.join(ROOT, 'output', 'books', 'records');
function sync(commit) {
  const temp = fs.mkdtempSync(path.join(ROOT, '.work', 'books-'));
  try {
    const root = path.join(temp, 'src', 'learn');
    const allowed = new Set(
      inventory(root)
        .flatMap((l) => l.missing)
        .map((file) => path.relative(temp, file).split(path.sep).join('/')),
    );
    const archive = git('archive', '--format=zip', commit, 'src/learn/text', 'src/learn/lessons');
    const contents = unzipSync(archive, { filter: (f) => allowed.has(f.name) });
    for (const [name, bytes] of Object.entries(contents)) {
      const file = path.join(temp, name);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, bytes);
    }
    fs.mkdirSync(path.join(temp, 'src', 'shared'), { recursive: true });
    fs.copyFileSync(path.join(ROOT, 'src', 'shared', 'plural.mjs'), path.join(temp, 'src', 'shared', 'plural.mjs'));
    const list = inventory(root);
    const changed = list.filter((l) => {
      if (!l.complete) return false;
      const record = path.join(records, l.lang + '.json');
      if (!fs.existsSync(record)) return true;
      const info = JSON.parse(read(record));
      if (info.source !== fingerprint(root, l.lang)) return true;
      if (!info.preview || !info.full) return true;
      return ['preview', 'full'].some((tier) =>
        Object.keys(info[tier].files).some(
          (file) => !fs.existsSync(path.join(ROOT, 'output', 'books', tier, l.lang, file)),
        ),
      );
    });
    console.log(
      commit.slice(0, 12),
      list.filter((l) => l.complete).length,
      'complete courses,',
      changed.length,
      'editions to generate',
    );
    const run = (args) =>
      execFileSync(process.execPath, args, {
        cwd: ROOT,
        windowsHide: true,
        stdio: 'inherit',
        env: { ...process.env, BOOKS_COURSE: root },
      });
    if (changed.length) run(['src/books/build.mjs', ...changed.map((l) => l.lang)]);
    run(['--test', 'src/books/test.mjs']);
    return list.every((l) => l.complete);
  } finally {
    // Only our own freshly created snapshot, never the source checkout.
    fs.rmSync(temp, { recursive: true, force: true, maxRetries: 4 });
  }
}
fs.mkdirSync(path.join(ROOT, '.work'), { recursive: true });
let last;
do {
  const commit = git('rev-parse', '--verify', '--end-of-options', 'refs/heads/' + branch + '^{commit}')
    .toString()
    .trim();
  if (commit !== last) {
    if (sync(commit)) break;
    last = commit;
  }
  if (watch) await delay(60000);
} while (watch);

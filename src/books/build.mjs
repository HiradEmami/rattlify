// A separate production command. Neither the website nor Pages runs this.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { zipSync, strToU8 } from 'fflate';
import { ROOT } from '../shared/site.mjs';
import { checkSamples } from '../../scripts/check-samples.mjs';
import { course, courseRoot, inventory, read } from './course.mjs';
import { writeShelf } from './shelf.mjs';
import { book, changes } from './book.mjs';
import { openPrinter, render } from './render.mjs';
import { epub } from './epub.mjs';

const root = path.resolve(process.env.BOOKS_COURSE || courseRoot);
const output = path.join(ROOT, 'output', 'books');
const wanted = process.argv.slice(2);
const all = inventory(root);
const pending = all.filter((l) => !l.complete);
const eligible = all.filter((l) => l.complete && (!wanted.length || wanted.includes(l.lang)));
for (const lang of wanted)
  if (!eligible.some((l) => l.lang === lang)) throw Error('Unknown or incomplete course ' + lang);
if (!eligible.length) throw Error('No complete courses');
const { wrong } = checkSamples();
if (wrong.length) throw Error('Check the code verification records first. ' + wrong[0]);
console.log('Complete courses selected', eligible.map((l) => l.lang).join(', '));
console.log('Incomplete courses skipped', pending.map((l) => l.lang).join(', '));
const hash = (b) => createHash('sha256').update(b).digest('hex');
const notices = Object.fromEntries(
  ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSES/Apache-2.0.txt'].map((f) => [f, strToU8(read(path.join(ROOT, f)))]),
);
notices['BOOK.txt'] = strToU8(changes + '\n');
const cache = new Map();
const failures = [];
const built = [];
const browser = await openPrinter();
try {
  for (const { lang } of eligible) {
    try {
      const data = await course(root, lang);
      const info = { lang, source: data.fingerprint };
      const deliverables = {};
      for (const sample of [true, false]) {
        const tier = sample ? 'preview' : 'full';
        const edition = book(data, sample);
        const result = await render(browser, edition, cache);
        const base = 'Rattlify-' + lang + (sample ? '-chapter-01' : '');
        const pdf = base + '.pdf',
          reader = base + '.epub',
          zip = base + '.zip';
        const ebook = epub(edition, result);
        const contents = { [pdf]: result.pdf, [reader]: ebook };
        const bundle = zipSync({ ...notices, [pdf]: [result.pdf, { level: 0 }], [reader]: [ebook, { level: 0 }] });
        deliverables[tier] = { ...contents, [zip]: bundle };
        info.name = edition.name;
        info[tier] = {
          title: edition.title,
          lessons: edition.count,
          pages: result.pages,
          ...result.counts,
          files: Object.fromEntries(Object.entries(deliverables[tier]).map(([file, bytes]) => [file, hash(bytes)])),
        };
      }
      // Do not replace a previous edition until both formats and both tiers render.
      for (const [tier, files] of Object.entries(deliverables))
        for (const [file, bytes] of Object.entries(files)) save(tier + '/' + lang + '/' + file, bytes);
      save('records/' + lang + '.json', JSON.stringify(info, null, 2) + '\n');
      built.push(info);
      console.log(lang, info.preview.pages, 'preview pages,', info.full.pages, 'full pages');
    } catch (e) {
      failures.push(lang);
      console.error(lang, e.stack);
    }
  }
} finally {
  await browser.close();
}
if (built.length) {
  const records = all
    .map(({ lang }) => path.join(output, 'records', lang + '.json'))
    .filter((f) => fs.existsSync(f))
    .map((f) => JSON.parse(read(f)))
    .filter((record) => record.full && record.preview);
  save('manifest.json', JSON.stringify(records, null, 2) + '\n');
  writeShelf(output, records);
  console.log('Local bookshelf', output);
}
if (failures.length) throw Error('Failed to build ' + failures.join(', '));

function save(file, bytes) {
  const dest = path.join(output, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const temp = dest + '.tmp-' + process.pid;
  fs.writeFileSync(temp, bytes);
  fs.renameSync(temp, dest);
}

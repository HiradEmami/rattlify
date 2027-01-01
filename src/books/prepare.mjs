// Publish only full reading copies. The release notes and local build records stay out of the upload directory.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { ROOT } from '../shared/site.mjs';
import { LANGUAGES } from '../shared/languages.mjs';
import { SECTIONS } from '../learn/sections.mjs';
import { sha256 } from '../../scripts/samples.mjs';
import { poppler } from '../prints/poppler.mjs';
import { courseRoot, fingerprint, read } from './course.mjs';
import { formats, filename, downloadURL, tag } from './release.mjs';

const output = path.join(ROOT, 'output', 'books');
const records = JSON.parse(read(path.join(output, 'manifest.json')));
const lessons = Object.values(SECTIONS).flatMap(Object.keys).length;
const dir = path.join(output, 'release', tag);
const covers = path.join(ROOT, 'src', 'books', 'covers');
const checksums = [];
const notes = [
  'Download the complete Rattlify course for free. Each edition contains all ' +
    lessons +
    ' lessons, exercises, quizzes and answer explanations.',
  '',
  'Choose **PDF** for a fixed layout or **EPUB** for adjustable text on a phone or e-reader.',
  '',
  '| Language | PDF | EPUB |',
  '| --- | --- | --- |',
];
const editions = {};
assert.deepEqual(records.map((r) => r.lang).sort(), Object.keys(LANGUAGES).sort());
const allowed = new Set(['SHA256SUMS.txt', ...records.flatMap((r) => formats.map((f) => filename(r.lang, f)))]);
if (fs.existsSync(dir))
  for (const name of fs.readdirSync(dir)) assert.ok(allowed.has(name), 'Unexpected release file ' + name);
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(covers, { recursive: true });
for (const { lang, source, full } of records) {
  assert.equal(source, fingerprint(courseRoot, lang), lang + ' needs a new build');
  assert.equal(full.lessons, lessons);
  const links = [];
  const edition = (editions[lang] = { lessons, pages: full.pages });
  for (const format of formats) {
    const file = filename(lang, format);
    const bytes = fs.readFileSync(path.join(output, 'full', lang, file));
    const hash = sha256(bytes);
    assert.equal(hash, full.files[file], file);
    fs.writeFileSync(path.join(dir, file), bytes);
    checksums.push(hash + '  ' + file);
    edition[format] = { bytes: bytes.length, sha256: hash };
    links.push(`[${format.toUpperCase()} · ${(bytes.length / 1e6).toFixed(1)} MB](${downloadURL(lang, format)})`);
  }
  notes.push(`| ${LANGUAGES[lang].name} | ${links.join(' | ')} |`);
  poppler('pdftoppm', [
    '-f',
    1,
    '-l',
    1,
    '-singlefile',
    '-scale-to',
    320,
    '-jpeg',
    '-jpegopt',
    'quality=90',
    path.join(dir, filename(lang, 'pdf')),
    path.join(covers, lang),
  ]);
}
notes.push(
  '',
  '[Read online](https://hirademami.github.io/rattlify/) · [Build the books from source](https://github.com/HiradEmami/rattlify/tree/' +
    tag +
    '/src/books)',
  '',
  'Text and drawings © HiradEmami, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Rattle excerpts © Anthropic PBC, [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Each book includes the credits and notices.',
  '',
  'Use `SHA256SUMS.txt` to check the downloaded files.',
);
fs.writeFileSync(path.join(output, 'release-notes.md'), notes.join('\n') + '\n');
fs.writeFileSync(path.join(dir, 'SHA256SUMS.txt'), checksums.join('\n') + '\n');
fs.writeFileSync(path.join(ROOT, 'src', 'books', 'editions.json'), JSON.stringify(editions, null, 2) + '\n');
console.log('Full books ready', checksums.length, 'in', dir);

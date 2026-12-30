// Read the entire registry, even for a checkout normally built with BUILD_LANGS.
// No build or browser needed. Run check:translations separately for the text inside each file.
import fs from 'node:fs';
import path from 'node:path';
import { LANGUAGES } from '../src/shared/languages.mjs';
import { PAGES, ROOT, SITE } from '../src/shared/site.mjs';
import { SECTIONS } from '../src/learn/sections.mjs';
import { STYLES, printFile, sheetFile, smallPicture, smallSheet } from '../src/prints/files.mjs';

const args = process.argv.slice(2);
if (args.some((arg) => !['--strict', '--site'].includes(arg))) {
  throw Error('Usage: node scripts/language-coverage.mjs [--site] [--strict]');
}
const codes = Object.keys(LANGUAGES);
const pages = Object.keys(PAGES);
const lessons = Object.values(SECTIONS).flatMap(Object.keys);
// Remove a name when the translation batch lands. A new page or component must ship in every language.
const backlog = new Set(
  'xray playground mutations museum duels academy explorer compiler cinema offline world start/spotlight'.split(' '),
);
let errors = 0;
const fail = (message) => {
  if (++errors <= 20) console.error(message);
  process.exitCode = 1;
};
const read = (file) => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : '');
const src = (file) => path.join(ROOT, 'src', file);
if (codes.length < 30 || !codes.includes('en')) fail('Expected English and at least 29 translations');

// Include nested features even if their text directory contains only English.
const modules = new Set([...pages, 'start/spotlight']);
function discover(folder) {
  for (const entry of fs.readdirSync(src(folder), { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === 'node_modules') continue;
    if (entry.name === 'text') modules.add(folder);
    else discover(path.posix.join(folder, entry.name));
  }
}
discover('');

const available = new Map();
let routeCount = 0;
let componentCount = 0;
let lessonCount = 0;
function coverage(name, file) {
  const english = read(src(file('en')));
  const found = new Set();
  for (const code of codes) {
    const current = file(code);
    const text = read(src(current));
    if (text && (code === 'en' || text !== english)) found.add(code);
    else if (text) fail(`English copy in src/${current}`);
    else if (fs.existsSync(src(current))) fail(`Empty src/${current}`);
  }
  const missing = codes.filter((code) => !found.has(code));
  if (missing.length) {
    const languages = missing.length === codes.length - 1 && found.has('en') ? 'all except en' : missing.join(' ');
    const message = `${name} missing ${missing.length} (${languages})`;
    if (args.includes('--strict') || !backlog.has(name) || !found.has('en')) fail(message);
    else console.log(message);
  }
  return found;
}
for (const name of modules) {
  const found = coverage(name, (code) => `${name}/text/${code}.mjs`);
  available.set(name, found);
  if (pages.includes(name)) routeCount += found.size;
  else componentCount += found.size;
}
for (const id of lessons) lessonCount += coverage('learn/' + id, (code) => `learn/lessons/${code}/${id}.html`).size;
const report = (label, count, perLanguage) => console.log(`${label} ${count}/${perLanguage * codes.length}`);
console.log(`${codes.length} languages`);
report('Page modules', routeCount, pages.length);
report('Nested modules', componentCount, modules.size - pages.length);
report('Lessons', lessonCount, lessons.length);
console.log(`Missing text modules ${modules.size * codes.length - routeCount - componentCount}`);

function printFiles(code) {
  return Object.entries(STYLES).flatMap(([kind, styles]) =>
    styles.flatMap((style) =>
      kind === 'sheet'
        ? [sheetFile(style, code), smallSheet(style, 1, code), smallSheet(style, 2, code)]
        : [printFile(kind, style, 'pdf', code), printFile(kind, style, 'png', code), smallPicture(kind, style, code)],
    ),
  );
}

// Inspect the JSON embedded by search/build.mjs without running page scripts.
const searchCounts = new Map();
function checkSearch(html, code) {
  const raw = html.match(/^\s*const data\s*=\s*(\{[^\n]*\});\r?$/m);
  if (!raw) return fail(`No search index in ${code}`);
  const { pages: targets, records } = JSON.parse(raw[1]);
  for (const page of pages) {
    if (page === 'search') continue;
    const expectedFallback = !available.get(page).has(code);
    if (!targets[page] || !!targets[page].english !== expectedFallback || !records.some((r) => r.page === page)) {
      fail(`Wrong or missing search destination for ${code}/${page}`);
    }
  }
  const fallback = records.filter((r) => targets[r.page].english || r.english);
  const ratio = fallback.length + '/' + records.length;
  searchCounts.set(ratio, (searchCounts.get(ratio) ?? 0) + 1);
  if (records.some((r) => r.english)) fail(`Individual search result uses English in ${code}`);
  if (records.some((r) => r.page === 'graduate' && r.description.includes('#')))
    fail(`Missing graduation count in ${code}`);
}

if (args.includes('--site')) {
  const data = read(path.join(SITE, 'offline/catalog.json'));
  if (!data) throw Error(`Missing offline/catalog.json in ${SITE}. Run the full build before --site.`);
  const { packs, prints } = JSON.parse(data);
  let htmlCount = 0;
  let printCount = 0;
  for (const code of codes) {
    const { tag = code, dir } = LANGUAGES[code];
    const prefix = code === 'en' ? '' : code + '/';
    const pack = new Set(packs[code]);
    for (const page of pages) {
      const file = prefix + PAGES[page] + 'index.html';
      const html = read(path.join(SITE, file));
      const expected = available.get(page).has(code);
      if (!!html !== expected || pack.has(file) !== expected)
        fail(`Source, HTML and offline pack disagree for ${file}`);
      if (!html) continue;
      htmlCount++;
      const root = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
      if (!root.includes(`lang="${tag}"`) || root.includes('dir="rtl"') !== (dir === 'rtl'))
        fail(`Wrong locale in ${file}`);
      if (page === 'search') checkSearch(html, code);
    }
    for (const file of printFiles(code)) {
      const bundled =
        file.endsWith('.webp') || file === sheetFile('bright', code) ? pack.has(file) : prints.includes(file);
      if (!fs.statSync(path.join(SITE, file), { throwIfNoEntry: false })?.size || !bundled)
        fail(`Missing print or offline entry for ${file}`);
      else printCount++;
    }
  }
  report('HTML pages', htmlCount, pages.length);
  report('Print files including previews', printCount, printFiles('en').length);
  for (const [ratio, n] of searchCounts)
    console.log(`Search destinations using English fallback: ${ratio} in ${n} ${n === 1 ? 'edition' : 'editions'}`);
}
if (errors > 20) console.error(`${errors - 20} more problems. Showing the first 20.`);

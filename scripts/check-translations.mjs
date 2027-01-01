// Compares every translation with the English original: npm run check:translations, or only some: … -- fr nl
// It finds what is missing, what is still in English, and code, links or tags that got lost or changed on the way.
// It can't tell whether a translation is good. That takes a person who speaks the language.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANGUAGES } from '../src/shared/languages.mjs';
import { PAGES, ROOT } from '../src/shared/site.mjs';

// These attributes hold words, so they may differ
const WORDS_IN_TAGS = / (aria-label|title|alt|placeholder|lang|dir)="[^"]*"/g;

const tagsOf = (html) => (html.match(/<[a-z!/][^>]*>/gi) ?? []).map((tag) => tag.replace(WORDS_IN_TAGS, '')).sort();

// The cheat sheet marks inline code with backticks before it is turned into HTML.
const inlineCodeOf = (text) => text.match(/`[^`\n]+`/g) ?? [];

// Comments in longer samples may be translated, everything else in code stays
const codeOf = (html) =>
  [...html.matchAll(/<(pre|code)\b[^>]*>([\s\S]*?)<\/\1>/g)]
    .map(([, kind, code]) =>
      (kind === 'pre' ? code.replace(/(\/\/|--|#).*$/gm, '$1') : code).replace(/<[^>]+>/g, '').trim(),
    )
    .sort();

// What is in one list and not in the other
const missingFrom = (list, others) => {
  const left = [...others];
  return list.filter((item) => {
    const at = left.indexOf(item);
    if (at < 0) return true;
    left.splice(at, 1);
    return false;
  });
};

const short = (text) => (text.length > 70 ? `${text.slice(0, 70)}…` : text).replace(/\s+/g, ' ');
const wordsIn = (html) =>
  html
    .replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .match(/\p{L}{2,}/gu) ?? [];

// Everything that is wrong with one translated text
export function compareText(english, translated) {
  const wrong = [];
  if (!translated.trim() && english.trim()) return ['is empty'];
  if (english === translated && wordsIn(english).length > 2) wrong.push('is still in English');
  for (const [what, parts] of [
    ['code', codeOf],
    ['inline code', inlineCodeOf],
    ['tag', tagsOf],
  ]) {
    for (const part of missingFrom(parts(english), parts(translated))) wrong.push(`${what} is missing: ${short(part)}`);
    for (const part of missingFrom(parts(translated), parts(english)))
      wrong.push(`${what} isn't in English: ${short(part)}`);
  }
  return wrong;
}

const kindOf = (value) => (Array.isArray(value) ? 'a list' : value === null ? 'nothing' : typeof value);

// Goes through a text file, the words of one page: [['script.end.title', 'is missing'], …]
export function compareWords(english, translated, place = '') {
  const at = (key) => (place ? `${place}.${key}` : key);
  if (kindOf(english) !== kindOf(translated))
    return [[place, `should be ${kindOf(english)}, is ${kindOf(translated)}`]];
  if (typeof english === 'string') return compareText(english, translated).map((wrong) => [place, wrong]);
  if (typeof english === 'function') return compareFunctions(english, translated).map((wrong) => [place, wrong]);
  if (typeof english !== 'object') return [];
  const found = [];
  for (const key of Object.keys(english)) {
    if (key in translated) found.push(...compareWords(english[key], translated[key], at(key)));
    else found.push([at(key), 'is missing']);
  }
  for (const key of Object.keys(translated))
    if (!(key in english)) found.push([at(key), "isn't in English, so nothing uses it"]);
  return found;
}

// (n) => `${n} points`: try it with numbers that need different words in some languages
function compareFunctions(english, translated) {
  if (english.length !== translated.length)
    return [
      `should take ${english.length} as in English: (${'abc'.slice(0, english.length).split('').join(', ')}) => …`,
    ];
  if (english.length !== 1) return [];
  for (const n of [0, 1, 2, 3, 5, 11, 21, 100]) {
    let right;
    try {
      right = english(n);
    } catch {
      return []; // it doesn't take a number
    }
    try {
      const text = translated(n);
      if (typeof text !== typeof right || /undefined|NaN/.test(text)) return [`gives ${text} for ${n}`];
      if (String(right).includes(n) && !String(text).includes(n) && n > 2)
        return [`the number ${n} gets lost: ${text}`];
    } catch (error) {
      return [`stops for ${n}: ${error.message}`];
    }
  }
  return [];
}

// Folders with longer pieces of HTML, such as src/learn/lessons/en/
const foldersOf = (page) =>
  fs
    .readdirSync(path.join(ROOT, 'src', page), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(ROOT, 'src', page, entry.name, 'en')))
    .map((entry) => entry.name);

async function checkPage(page, lang) {
  const folder = path.join(ROOT, 'src', page);
  const file = path.join(folder, 'text', `${lang}.mjs`);
  if (!fs.existsSync(file)) return console.log(`  ${page}: not translated yet`) ?? 0;

  const load = async (name) => (await import(pathToFileURL(path.join(folder, 'text', `${name}.mjs`)))).default;
  const wrong = compareWords(await load('en'), await load(lang)).map(
    ([key, what]) => `text/${lang}.mjs, ${key} ${what}`,
  );

  let open = 0;
  for (const name of foldersOf(page)) {
    for (const piece of fs.readdirSync(path.join(folder, name, 'en'))) {
      const translated = path.join(folder, name, lang, piece);
      if (!fs.existsSync(translated)) {
        open++;
        continue;
      }
      const texts = [path.join(folder, name, 'en', piece), translated].map((f) => fs.readFileSync(f, 'utf8'));
      wrong.push(...compareText(...texts).map((what) => `${name}/${lang}/${piece} ${what}`));
    }
  }
  console.log(
    `  ${page}: ${wrong.length ? `${wrong.length} to look at` : 'fine'}${open ? `, ${open} parts still to do` : ''}`,
  );
  for (const line of wrong) console.log(`    ${line}`);
  return wrong.length;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const asked = process.argv.slice(2);
  const unknown = asked.find((lang) => !(lang in LANGUAGES));
  if (unknown) throw new Error(`${unknown} isn't in src/shared/languages.mjs yet.`);
  const all = (asked.length ? asked : Object.keys(LANGUAGES)).filter((lang) => lang !== 'en');
  if (!all.length) console.log('There are no translations yet. TRANSLATING.md says how to add one.');
  let wrong = 0;
  for (const lang of all) {
    console.log(`${LANGUAGES[lang].name} (${lang})`);
    for (const page of [...Object.keys(PAGES), 'start/spotlight']) wrong += await checkPage(page, lang);
  }
  process.exitCode = wrong ? 1 : 0;
}

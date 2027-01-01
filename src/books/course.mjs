import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { LANGUAGES } from '../shared/languages.mjs';
import { ROOT } from '../shared/site.mjs';
import { sectionsOf } from '../learn/lessons.mjs';
import { readLesson } from '../learn/lesson.mjs';
import { samplesOf, samplesIn } from '../../scripts/samples.mjs';
import { compareLanguages } from '../../scripts/check-samples.mjs';
import { compareText, compareWords } from '../../scripts/check-translations.mjs';

export const courseRoot = path.join(ROOT, 'src', 'learn');
export const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const ids = sectionsOf((await import('../learn/text/en.mjs')).default).flatMap((s) => s.lessons.map((l) => l.id));
const sourceFiles = (root, lang) => [
  path.join(root, 'text', lang + '.mjs'),
  ...ids.map((id) => path.join(root, 'lessons', lang, id + '.html')),
];

// A language button isn't evidence that every lesson exists. The site can fall
// back to English mid-course. Books must have the complete local originals.
export function inventory(root = courseRoot) {
  return Object.keys(LANGUAGES).map((lang) => {
    const files = sourceFiles(root, lang);
    const missing = files.filter((f) => !fs.existsSync(f) || !fs.statSync(f).isFile() || !fs.statSync(f).size);
    return { lang, missing, complete: !missing.length };
  });
}

export function fingerprint(root, lang) {
  const digest = createHash('sha256');
  for (const file of sourceFiles(root, lang)) digest.update(read(file)).update('\0');
  return digest.digest('hex');
}
async function loadText(root, lang, hash) {
  const url = pathToFileURL(sourceFiles(root, lang)[0]);
  url.searchParams.set('edition', hash);
  return (await import(url)).default;
}
export async function course(root, lang) {
  const fingerprintBefore = fingerprint(root, lang);
  const text = await loadText(root, lang, fingerprintBefore);
  const english = await loadText(root, 'en', fingerprint(root, 'en'));
  const problems = lang === 'en' ? [] : compareWords(english, text).map((pair) => pair.join(' '));
  let questions = 0;
  const samples = [];
  const chapters = sectionsOf(text);
  let number = 0;
  for (const chapter of chapters)
    for (const item of chapter.lessons) {
      const file = (lg) => read(path.join(root, 'lessons', lg, item.id + '.html'));
      const html = file(lang);
      samples.push(...samplesIn(html, item.id));
      if (lang !== 'en') problems.push(...compareText(file('en'), html).map((msg) => item.id + ' ' + msg));
      Object.assign(
        item,
        readLesson(html, text, () => `q${++questions}`),
        { number: ++number },
      );
    }
  const reference = samplesOf('en');
  if (samples.some((s, i) => s.id !== reference[i]?.id)) problems.push('Unexpected code sample order');
  problems.push(...compareLanguages({ en: reference, edition: samples }));
  if (problems.length) throw Error(`${lang} failed course checks: ${problems.slice(0, 4).join('; ')}`);
  if (fingerprintBefore !== fingerprint(root, lang))
    throw Error('Course changed during build. Retry after the translation is saved.');
  return { lang, text, chapters, fingerprint: fingerprintBefore };
}

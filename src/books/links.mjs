// An explicit, read-only preflight. Generating books is always offline.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, ADDRESS, PAGES } from '../shared/site.mjs';
import { LANGUAGES } from '../shared/languages.mjs';
import { SECTIONS } from '../learn/sections.mjs';
import { read } from './course.mjs';
import { writeShelf } from './shelf.mjs';
const output = path.join(ROOT, 'output', 'books');
const records = JSON.parse(read(path.join(output, 'manifest.json')));
const lessons = Object.values(SECTIONS).flatMap(Object.keys);
const results = {};
for (const { lang, source } of records) {
  if (!Object.hasOwn(LANGUAGES, lang)) throw Error('Unknown language ' + lang);
  const url = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.learn;
  const item = { url, source, live: false };
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'error' });
    const body = await response.text();
    item.status = response.status;
    const ids = new Set(Array.from(body.matchAll(/<article\b[^>]*\bid="([^"]+)"/g), (m) => m[1]));
    item.missing = lessons.filter((id) => !ids.has(id)).length;
    item.live = response.ok && !item.missing;
  } catch (error) {
    item.error = error.message;
  }
  results[lang] = item;
  console.log(lang, item.live ? 'Course links live' : 'Hold for review', item.status ?? item.error);
}
const report = { checked: new Date().toISOString(), results };
fs.writeFileSync(path.join(output, 'link-report.json'), JSON.stringify(report, null, 2) + '\n');
writeShelf(output, records);
const live = Object.values(results).filter((r) => r.live).length;
console.log(live, 'courses with every lesson link live,', records.length - live, 'on hold');

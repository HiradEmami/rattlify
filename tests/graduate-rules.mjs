import fs from 'node:fs';
import path from 'node:path';
import { SITE, languages, speaks } from '../src/shared/site.mjs';
import { counter } from './lib/counter.mjs';
import { certificateWords, ids } from '../src/graduate/course.mjs';
import { graduation, displayName, canIssue } from '../src/graduate/model.js';
import { sheetPDF } from '../src/graduate/pdf.js';
const { is, end } = counter('graduate-rules');
const complete = graduation(ids, ids);
is('one goal per lesson', ids.length === 65 && new Set(ids).size === ids.length);
is('all closed', complete.earned && !complete.next && complete.done === ids.length);
for (const [i, id] of ids.entries()) {
  const except = ids.filter((key) => key !== id);
  const status = graduation(ids, [...except, ...except, null, 'other'], ids[0]);
  is(
    'requires ' + id,
    !status.earned && status.next === id && status.done === ids.length - 1 && !canIssue(status, 'Ra'),
  );
}
for (const bad of [false, null, {}, 'abc', Array(90).fill(ids[0])])
  is('malformed or duplicate goals never earn credit', !graduation(ids, bad).earned);
is('last open lesson', graduation(ids, [], ids.at(-1)).next === ids.at(-1));
is('name preserves joining marks and accents', displayName('  رو‌یا   Jose\u0301 ') === 'رو‌یا José');
is('removes formatting controls', displayName(' A\u202eB\u200b ') === 'AB');
for (const name of ['', '   ', '\u202e\u200c', '--', 'a'.repeat(91)])
  is('empty or invalid name blocked', !canIssue(complete, displayName(name)));
for (const name of ['A', 'رنا', 'தமிழ்', '陈小雨', 'יוסי', '민서', 'José', 'ओम', 'Σοφία'])
  is('accepts ' + name, canIssue(complete, displayName(name)));
const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'offline/catalog.json')));
const { project: english } = await certificateWords('en');
for (const lang of Object.keys(languages())) {
  const prefix = lang === 'en' ? '' : lang + '/';
  const file = prefix + 'graduate/index.html';
  const { project, ...t } = await certificateWords(lang);
  is(
    lang + ' translated',
    speaks('graduate', lang) && Object.values(t).every((v) => v.trim().length > 0 && !v.includes('#')),
  );
  is(lang + ' in offline pack', catalog.packs[lang].includes(file));
  const html = fs.readFileSync(path.join(SITE, file), 'utf8');
  const workshop = html.match(/<section class="workshop" id="build"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  is(
    lang + ' local project and puzzle',
    Object.keys(english).every(
      (key) =>
        project[key]?.trim() && (lang === 'en' || project[key] !== english[key]) && workshop?.includes(project[key]),
    ),
  );
  is(
    lang + ' community project and English tutorial',
    workshop?.includes('href="https://github.com/lhassa8/rattleview"') &&
      workshop.includes('href="https://rattleview.com/rattle-mac-app/" rel="noreferrer" hreflang="en"'),
  );
  const course = fs.readFileSync(path.join(SITE, prefix + 'learn/index.html'), 'utf8');
  const home = fs.readFileSync(path.join(SITE, prefix + 'index.html'), 'utf8');
  is(
    lang + ' project in the news',
    home.includes('href="graduate/index.html#build"') && home.includes(project.question),
  );
  is(
    lang + ' project linked from course',
    course.includes('href="../graduate/index.html#build"') && course.includes(project.title),
  );
  is(
    lang + ' recipient not written to storage',
    !html.includes('localStorage.setItem') && !html.includes('sessionStorage.setItem'),
  );
  is(lang + ' progress gate has no URL input', !html.includes('location.hash') && !html.includes('location.search'));
  is(
    lang + ' local page from Passport',
    fs.readFileSync(path.join(SITE, prefix + 'passport/index.html'), 'utf8').includes('href="../graduate/index.html"'),
  );
}
const doc = sheetPDF(new Uint8Array([0xff, 0xd8, 0xff, 0xd9]), 3000, 2120);
const bytes = Buffer.from(await doc.arrayBuffer()).toString('latin1');
const ref = Number(bytes.match(/startxref\n(\d+)/)[1]);
is('xref byte offset', bytes.slice(ref, ref + 4) === 'xref');
for (const [i, item] of bytes.slice(ref).split('\n').slice(3, 8).entries())
  is('object offset ' + (i + 1), bytes.slice(Number(item.slice(0, 10))).startsWith(i + 1 + ' 0 obj'));
end();

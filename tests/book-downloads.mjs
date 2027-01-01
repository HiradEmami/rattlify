// The website can verify its published links without the optional book toolchain or a network connection.
import fs from 'node:fs';
import path from 'node:path';
import { SITE, languages, speaks, PAGES } from '../src/shared/site.mjs';
import { SECTIONS } from '../src/learn/sections.mjs';
import { formats, filename, downloadURL } from '../src/books/release.mjs';
import editions from '../src/books/editions.json' with { type: 'json' };
import { counter } from './lib/counter.mjs';

const { is, end } = counter('book-downloads');
const lessons = Object.values(SECTIONS).flatMap(Object.keys).length;
const catalog = JSON.parse(fs.readFileSync(path.join(SITE, 'offline/catalog.json'), 'utf8'));
is(
  'the offline kit leaves books as optional downloads',
  !Object.keys(catalog.files).some((name) => /Rattlify-.*\.(epub|pdf)$/i.test(name)),
);
const released = 'en nl fr es pt ru ar fa ko ja de it id tr pl vi ur hi bn th uk el he ms fil sw mr ta te zh'.split(
  ' ',
);
for (const lang of released) is(lang + ' has a published book', Object.hasOwn(editions, lang));
for (const [lang, book] of Object.entries(editions)) {
  if (!languages()[lang]) continue;
  is(lang + ' full course', book.lessons === lessons && book.pages > lessons);
  for (const format of formats) {
    const file = book[format];
    is(lang + ' ' + format + ' release metadata', file?.bytes > 0 && /^[a-f0-9]{64}$/.test(file.sha256));
  }
  for (const page of ['start', 'learn', 'offline']) {
    if (!speaks(page, lang)) continue;
    const target = path.join(SITE, lang === 'en' ? '' : lang, PAGES[page], 'index.html');
    const html = fs.readFileSync(target, 'utf8');
    const panel = html.match(/<section class="book-downloads"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
    const name = lang + ' ' + page;
    is(
      name + ' book cover and title',
      panel.includes('data:image/jpeg;base64,') && /id="book-heading">[^<]+<\/h2>/.test(panel),
    );
    const links = [...panel.matchAll(/<a href="([^"]+)" download="([^"]+)"/g)];
    is(
      name + ' direct full downloads',
      links.length === 2 &&
        formats.every((format) =>
          links.some(([, url, file]) => url === downloadURL(lang, format) && file === filename(lang, format)),
        ),
    );
  }
}
end();

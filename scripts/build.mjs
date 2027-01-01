// Builds the site: npm run build, or only some pages: npm run build -- game start
// Every page has a builder, src/<page>/build.mjs, which exports default (lang) => the whole page as HTML.
import { LANGUAGES } from '../src/shared/languages.mjs';
import { startAgain } from '../src/shared/figures.mjs';
import { PAGES, languages, speaks, write } from '../src/shared/site.mjs';
import { buildOffline } from '../src/offline/catalog.mjs';
import { searchable } from '../src/search/entry.mjs';
import { withEgg } from '../src/eggs/entry.mjs';

const asked = process.argv.slice(2);
const wrong = asked.find((page) => !(page in PAGES));
if (wrong) throw new Error(`There is no page called ${wrong}. The pages are ${Object.keys(PAGES).join(', ')}.`);

const waiting = {}; // the languages that somebody has started, and their pages that are still in English only

for (const page of asked.length ? asked : Object.keys(PAGES)) {
  const { default: build } = await import(`../src/${page}/build.mjs`);
  for (const lang of Object.keys(languages())) {
    startAgain();
    if (speaks(page, lang))
      write(page, lang, await withEgg(page, lang, await searchable(page, lang, await build(lang))));
    else (waiting[lang] ??= []).push(page);
  }
}
buildOffline();
for (const [lang, pages] of Object.entries(waiting)) {
  if (Object.keys(PAGES).some((page) => speaks(page, lang)))
    console.log(`Not in ${LANGUAGES[lang].name} yet: ${pages.join(', ')}`);
}

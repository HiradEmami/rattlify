import fs from 'node:fs';
import path from 'node:path';
import { SITE, languages, words } from '../src/shared/site.mjs';
import { catalog } from '../src/search/catalog.mjs';
import { prepare, search, suggest, fold, snippet, spans } from '../src/search/model.js';
import { counter } from './lib/counter.mjs';
import { readHash } from '../src/museum/model.js';
import { readLink } from '../src/cinema/reel.js';
import { position } from '../src/world/model.js';
import { ROUNDS as contracts } from '../src/break/rounds.js';
import { ROUNDS as puzzles } from '../src/puzzles/rounds.js';
import { CASES } from '../src/detective/cases.js';
import { caseNames } from '../scripts/cases.mjs';
const { is, end } = counter('search-rules');
const valid = {
  break: contracts.map((c) => c.id),
  fix: contracts.map((c) => c.id),
  puzzles: puzzles.map((c) => c.id),
  detective: CASES.map((c) => c.id),
  explorer: caseNames(),
};
const packs = JSON.parse(fs.readFileSync(path.join(SITE, 'offline/catalog.json'))).packs;
for (const lang of Object.keys(languages())) {
  const data = await catalog(lang);
  const index = prepare(data);
  const dir = lang === 'en' ? '' : lang + '/';
  const html = fs.readFileSync(path.join(SITE, dir, 'search/index.html'), 'utf8');
  const find = (text, group) => search(index, text, group).results.map((i) => i.record);
  const matches = find('RattleView');
  is(
    lang + ' project by name',
    matches.some((r) => r.page === 'graduate' && r.anchor === 'build' && !r.english),
  );
  is(
    lang + ' open-source list by name',
    matches.some((r) => r.page === 'start' && r.anchor === 'projects'),
  );
  is(
    lang + ' index in local page and offline pack',
    html.includes('id="query"') && packs[lang].includes(dir + 'search/index.html'),
  );
  is(
    lang + ' no duplicate destinations',
    new Set(data.records.map((r) => r.page + ':' + r.anchor)).size === data.records.length,
  );
  const lessons = index.filter((i) => i.record.page === 'learn' && i.record.anchor);
  is(
    lang + ' all lessons localized',
    lessons.length === 65 && lessons.every((i) => !i.record.english && !i.page.english),
  );
  const pages = {};
  for (const [key, p] of Object.entries(data.pages)) {
    const file = path.resolve(SITE, dir, 'search', p.url);
    pages[key] = fs.readFileSync(file, 'utf8');
    is(lang + ' launcher on ' + key, pages[key].includes('class="find-site"'));
  }
  for (const r of data.records) {
    const { page, anchor: id, title, description } = r;
    const good =
      !id ||
      valid[page]?.includes(id) ||
      (page === 'cinema' && readLink('#' + id)) ||
      (page === 'world' && position('#' + id) >= 0) ||
      (page === 'museum' && readHash('#' + id)) ||
      pages[page].includes('id="' + id + '"');
    is(lang + ' ' + page + ' ' + id + ' resolves', !!good && !!title && !!description);
  }
  for (const q of ['ensures', 'requires', 'first-contract']) is(lang + ' ' + q, find(q)[0]?.anchor === q);
  const sheet = await words('cheatsheet', lang);
  is(
    lang + ' localized reference',
    find(sheet.parts.promises.title, 'reference').some((r) => r.anchor === 'promises' && r.page === 'cheatsheet'),
  );
  const studio = await words('studio', lang);
  const eggs = await words('eggs', lang);
  is(lang + ' localized egg hunt', find(eggs.title)[0]?.page === 'eggs');
  is(
    lang + ' graduation lists the actual lesson count',
    !data.records.find((p) => p.page === 'graduate').description.includes('#'),
  );
  is(lang + ' localized studio', find(studio.title)[0]?.page === 'studio');
  is(lang + ' localized lesson', find(lessons[0].record.title)[0]?.anchor === 'what-is-rattle');
  is(
    lang + ' English title alias',
    find('Ownership and borrowing', 'lessons').some((r) => r.anchor === 'ownership'),
  );
  is(lang + ' no quiz tags', !lessons.some((i) => i.record.body.includes('<quiz>')));
}
const ix = prepare(await catalog('en'));
is(
  'compiler samples and diagnostics are searchable',
  ix.filter((i) => i.record.page === 'explorer' && i.record.anchor).every((i) => i.record.body.length > 0),
);
is(
  'find an example by function name',
  search(ix, 'add_ten', 'reference').results.some((i) => i.record.anchor === 'add-ten'),
);
is('copy control text remains out of excerpts', !ix.some((i) => i.record.body.includes('lib.rtCopy')));
is('accent tolerant', fold('DÉFInition') === 'definition' && fold('cafe\u0301') === 'cafe');
is('Persian and Arabic keyboard variants', fold('كِتاب') === fold('کتاب'));
is('vowel signs remain distinct', fold('कि') !== fold('की'));
is('Greek final sigma', fold('ΛΟΓΟΣ') === fold('λογος'));
is(
  'symbols and Rust borrow',
  search(ix, '≡').totals.reference > 0 && search(ix, '&mut').results.some((i) => i.record.anchor === 'ownership'),
);
is(
  'terms may be in different fields',
  search(ix, 'ensures add_ten', 'lessons').results.some((i) => i.record.anchor === 'ensures'),
);
is('typo suggestion', suggest(ix, ['ensuers'], 'all') === 'ensures');
is('no irrelevant suggestion', !suggest(ix, ['abcksjhwkj'], 'all'));
is('accent highlight offsets', JSON.stringify(spans('Le café!', ['cafe'])) === '[[3,7]]');
is(
  'snippet shows a body match',
  snippet({ description: 'short', body: 'word '.repeat(60) + 'needle' }, ['needle']).includes('needle'),
);
is(
  'filter narrows without losing counts',
  search(ix, '', 'practice').results.every((i) => i.page.group === 'practice') &&
    search(ix, '', 'practice').totals.all === ix.length,
);
end();

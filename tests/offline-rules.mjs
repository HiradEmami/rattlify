import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { counter } from './lib/counter.mjs';
import { SITE, languages, speaks, PAGES } from '../src/shared/site.mjs';
import { plan, matches } from '../src/offline/kit.js';
import { shelfAt } from '../src/offline/storage.js';
const { is, end } = counter('offline-rules');
const read = (f) => fs.readFileSync(path.join(SITE, f));
const data = JSON.parse(read('offline/catalog.json'));
const app = JSON.parse(read('manifest.webmanifest'));
const scope = new URL('https://example.org/a/kit/');
const a = shelfAt(scope),
  b = shelfAt(new URL('https://example.org/a/'));
is(
  'project caches are isolated',
  !b.owns(a.prefix + 'kit-first') && !a.owns(b.prefix + 'kit-other') && a.address !== b.address,
);
is(
  'install location stays under any project prefix',
  new URL(app.scope, scope).href === scope.href && new URL(app.start_url, scope).href === scope.href + 'offline/',
);
for (const { src, sizes } of app.icons) {
  const image = read(src);
  is(src + ' is a real square icon', image.readUInt32BE(16) + 'x' + image.readUInt32BE(20) === sizes);
}
const base = plan(data, [], false);
const full = plan(data, Object.keys(data.packs), true);
const french = plan(data, ['fr', 'fr', 'unknown'], false);
is(
  'English works on its own',
  base.languages.join() === 'en' &&
    !!base.entries['index.html'] &&
    !!base.entries['cinema/index.html'] &&
    !!base.entries['world/index.html'] &&
    !!base.entries['learn/index.html'],
);
is('no duplicating shared files', matches(french, plan(data, ['en', 'fr'], false)));
for (const name of ['cheatsheet/rattle-cheat-sheet-fr.pdf', 'prints/poster-bright-fr.webp', 'fr/eggs/index.html']) {
  is(name + ' is included only with French', !!french.entries[name] && !base.entries[name]);
}
is(
  'large print downloads are optional',
  data.prints.length > 0 && data.prints.every((name) => full.entries[name] && !base.entries[name]),
);
is(
  'all files included once',
  Object.keys(data.files).length === Object.keys(full.entries).length &&
    full.size === Object.values(data.files).reduce((n, f) => n + f.size, 0),
);
for (const [name, hash] of Object.entries(full.entries)) {
  const file = read(name);
  is(
    name + ' content matches build',
    file.length === data.files[name].size && hash === createHash('sha256').update(file).digest('hex'),
  );
  is(
    name + ' is public site content',
    !name.includes('books/') && !name.includes('..') && !name.startsWith('/') && !name.includes(':'),
  );
}
for (const lg of Object.keys(languages()))
  for (const [page, prefix] of Object.entries(PAGES)) {
    const name = (lg === 'en' ? '' : lg + '/') + prefix + 'index.html';
    is(lg + ' ' + page + ' included exactly when available', !!data.packs[lg]?.includes(name) === speaks(page, lg));
  }
const changed = structuredClone(data);
changed.files['fr/learn/index.html'].hash = 'f'.repeat(64);
is(
  'only selected language updates matter',
  !matches(french, plan(changed, ['fr'], false)) && matches(base, plan(changed, [], false)),
);
for (const name of [
  '../other.html',
  'https://example.org/page.html',
  '/other/index.html',
  'en/index.html?q=x',
  'data:text/html,hi',
  '../private.zip',
]) {
  const bad = structuredClone(data);
  bad.packs.en.push(name);
  bad.files[name] = data.files['index.html'];
  let rejected = false;
  try {
    plan(bad, [], false);
  } catch {
    rejected = true;
  }
  is('invalid resource refused ' + name, rejected);
}
end();

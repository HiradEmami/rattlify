// Keep the illustrated index in sync when a language, a page or a drawing changes.
import fs from 'node:fs';
import { LANGUAGES } from '../src/shared/languages.mjs';
import { ADDRESS, PAGES } from '../src/shared/site.mjs';
import { counter } from './lib/counter.mjs';

const { is, end } = counter('readme');
const readme = fs.readFileSync('README.md', 'utf8');
const links = [...readme.matchAll(/(?:href="|\]\()([^")]+)["\)]/g)].map((m) => m[1].split('#')[0]);
for (const [page, route] of Object.entries(PAGES)) {
  is(page + ' is reachable from the README', links.includes(ADDRESS + route));
}

const flags = [...readme.matchAll(/<a href="([^"]+)"><img src="docs\/readme\/flags\/(\w+)\.svg"[^>]+alt="([^"]+)"/g)];
for (const [lang, { name }] of Object.entries(LANGUAGES)) {
  const home = ADDRESS + (lang === 'en' ? '' : lang + '/');
  is(
    name + ' opens its own home page',
    flags.some(([, href, code, label]) => code === lang && href === home && label === name),
  );
}
for (const [, file, alt] of readme.matchAll(/<img src="([^"]+)"[^>]*alt="([^"]*)"/g)) {
  is(file + ' is a local illustration with a text alternative', fs.existsSync(file) && !!alt.trim());
}
end();

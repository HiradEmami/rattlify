import { counter } from './lib/counter.mjs';
import { languages, words, speaks } from '../src/shared/site.mjs';
import { hunt, sequence, shelf, found, collect, keyFor } from '../src/eggs/model.js';
import { egg, sticker } from '../src/eggs/art.mjs';
import { decodeLook } from '../src/studio/model.js';

const { is, end } = counter('eggs-rules');
const ids = hunt.map((h) => h.id);
is('one stable ID per hiding place', new Set(ids).size === 6 && new Set(hunt.map((h) => h.page)).size === 6);
const prizes = [...ids, 'golden'].map(sticker);
is('seven distinct gifts', new Set(prizes).size === 7);
is('seven distinct shells', new Set([...ids, 'golden'].map(egg)).size === 7);
for (const [i, svg] of prizes.entries()) {
  is(
    'portable attributed sticker ' + i,
    svg.includes('CC BY 4.0') &&
      svg.includes('HiradEmami') &&
      svg.includes('width="1024"') &&
      !/<(?:script|image|foreignObject)|href=/i.test(svg),
  );
}
for (const { id, look } of hunt) is(id + ' remix is a valid Studio design', !!decodeLook('#ra1-' + look));
const en = await words('eggs', 'en');
for (const lang of Object.keys(languages())) {
  const t = await words('eggs', lang);
  is(lang + ' complete hunt', speaks('eggs', lang) && hunt.every((h) => speaks(h.page, lang)));
  is(
    lang + ' complete text',
    Object.keys(en).every((k) =>
      Array.isArray(en[k])
        ? Array.isArray(t[k]) && t[k].length === en[k].length && t[k].every((s) => s.trim())
        : t[k]?.trim(),
    ),
  );
  is(lang + ' no English clue fallback', lang === 'en' || t.clues.every((c, i) => c !== en.clues[i]));
  is(lang + ' distinct gifts', new Set(t.names).size === 7);
}
const step = sequence([1, 3, 2, 1]);
is('wrong order cannot earn a sticker', ![1, 3, 1, 2, 1, 2, 3].some(step));
is('can retry without reload', [1, 3, 1, 3, 2, 1].map(step).join() === 'false,false,false,false,false,true');
const data = new Map();
const storage = { getItem: (k) => data.get(k), setItem: (k, v) => data.set(k, v) };
globalThis.window = { localStorage: storage };
data.set(keyFor(ids[0]), 'fake');
data.set(keyFor('golden'), '1');
is('unrecognized flags are ignored', !shelf().length && !collect('invalid'));
for (const id of ids) collect(id);
is('all six saved independently', shelf().join() === ids.join() && collect(ids[0]) === 'localStorage');
data.clear();
const blocked = () => {
  throw new Error('Storage disabled');
};
window.localStorage = { getItem: blocked, setItem: blocked };
window.sessionStorage = storage;
is('tab only', collect(ids[2]) === 'sessionStorage' && found(ids[2]) === 'sessionStorage');
Object.defineProperty(window, 'sessionStorage', { get: blocked });
is('denied', !collect(ids[0]) && !shelf().length);
delete globalThis.window;
end();

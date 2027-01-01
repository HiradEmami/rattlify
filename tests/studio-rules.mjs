import { counter } from './lib/counter.mjs';
import { languages, words } from '../src/shared/site.mjs';
import { original, slots, counts, decodeLook, encodeLook, shuffleLook } from '../src/studio/model.js';
import { portrait } from '../src/studio/drawing.js';
const { is, end } = counter('studio-rules');
const codes = new Set();
function visit(state) {
  if (state.length < counts.length) {
    for (let i = 0; i < counts[state.length]; i++) visit([...state, i]);
    return;
  }
  const code = encodeLook(state);
  if (JSON.stringify(decodeLook(code)) !== JSON.stringify(state)) throw Error(code);
  codes.add(code);
}
visit([]);
is('all 62,208 combinations have a unique reversible link', codes.size === 62208);
for (const value of [
  null,
  1,
  {},
  '',
  [],
  ['#ra1-123451'],
  '#ra1-12345',
  '#ra1-1203011',
  '#ra1-800000',
  '#ra1-060000',
  '#ra1-000006',
  '#ra1-123450\n',
  '#ra1-12345%30',
  '#ra2-333333',
  '#v1-fff',
]) {
  is('ignore invalid or unrelated fragment ' + String(value), !decodeLook(value));
}
for (const [row, slot] of slots.entries()) {
  const images = new Set();
  for (let i = 0; i < counts[row]; i++) {
    const look = original.slice();
    look[row] = i;
    const svg = portrait(look);
    is(
      slot + ' ' + i + ' standalone vector with credit',
      svg.includes('CC BY 4.0') && !/NaN|undefined|<script|href=|<image/.test(svg),
    );
    images.add(svg);
  }
  is(slot + ' distinct drawings', images.size === counts[row]);
}
for (const lang of Object.keys(languages())) {
  const t = await words('studio', lang);
  is(
    lang + ' complete labels',
    t.groups.length === slots.length &&
      slots.every(
        (slot, i) =>
          t[slot].length === counts[i] && t[slot].every((s) => s.trim()) && new Set(t[slot]).size === counts[i],
      ),
  );
}
let start = original;
for (let i = 0; i < 100; i++) {
  const next = shuffleLook(start);
  is('shuffle changes the look', codes.has(encodeLook(next)) && encodeLook(next) !== encodeLook(start));
  start = next;
}
end();

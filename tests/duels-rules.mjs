import { counter } from './lib/counter.mjs';
import { deck } from '../src/duels/deck.mjs';
import { draw, rounds, outcomes, maxSeed, maxTicks, time, score, compare, link, readLink } from '../src/duels/model.js';
import { decode } from '../src/playground/links.js';

const { is, end } = counter('duels-rules');
const list = deck();
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Check the simulator-derived deck against a separate description of every exercise.
const oracle = {
  bonus: (a, b) => [a + b <= 255, a + b, b > 0],
  buy: (a, b) => [b <= a, a - b, a !== b],
  split: (a, b) => [b > 0, Math.floor(a / b), a % b === 0],
  double: (a) => [a < 128, 2 * a, a <= 50],
  bigger: (a, b) => [a !== b, Math.max(a, b), a > b],
  change: (a, b) => [b > 0, a % b, a % b === 0],
  cap: (a, b) => [b >= 1, Math.min(a, b), a <= b],
  triple: (a) => [a <= 85, a * 3, a % 2 === 0],
  half: (a) => [a >= 2, Math.floor(a / 2), a % 2 === 0],
  wrap: (a, b) => [b > 0, (a + b) % 256, a + b < 256],
  gap: (a, b) => [a >= b, a - b, a - b < 5],
  next: (a) => [a < 255, a + 1, a % 3 === 2],
};
const labels = new Set();
for (const { name, code, examples } of list) {
  for (const kind of outcomes) {
    is(name + ' offers ' + kind, examples[kind].length > 0);
    for (const { a, b, result, hash, label } of examples[kind]) {
      const [allowed, value, holds] = oracle[name](a, b);
      is('unique ' + label, !labels.has(label));
      labels.add(label);
      is(label + ' verdict', kind === (!allowed ? 'skip' : holds ? 'pass' : 'fail'));
      is(label + ' result', result === (allowed ? String(value) : null));
      is(label + ' Playground handoff', same(decode(hash, {}), { mode: 'duel', a, b, code }));
    }
  }
}
is('105 examples across twelve functions', labels.size === 105 && list.length === 12);
is('a duel never claims recorded starter provenance', decode('#v1/duel/1/1/0', { duel: {} }) === null);
const sample = draw(102, list);
is(
  'version 1 is reproducible',
  same(
    sample.map((c) => c.label + '/' + c.kind),
    ['gap(9, 5)/pass', 'bonus(200, 100)/skip', 'cap(10, 1)/fail', 'half(0)/skip', 'change(10, 1)/pass'],
  ),
);
const hits = sample.map((c) => c.kind);
is('rounded to tenths', same(score(sample, hits, 1251), { hits: 5, ticks: 13 }));
is('clock labels', time(607) === '01:00.7' && time(1) === '00:00.1' && time(35999) === '59:59.9');
is('accuracy beats speed', compare({ hits: 1, ticks: maxTicks }, { hits: 0, ticks: 1 }) > 0);
is('equal accuracy favors fastest', compare({ hits: 4, ticks: 157 }, { hits: 4, ticks: 156 }) < 0);
is('draw if time and accuracy match', compare({ hits: 4, ticks: 156 }, { hits: 4, ticks: 156 }) === 0);
let rejected = 0;
for (const answers of [[], hits.slice(1), [...hits, 'pass'], hits.map(() => '?')])
  try {
    score(sample, answers, 100);
  } catch {
    rejected++;
  }
is('reject incomplete and unknown answers', rejected === 4);
for (let k = 0; k < 3 ** rounds; k++) {
  const answers = hits.map((_, i) => outcomes[Math.floor(k / 3 ** i) % 3]);
  const total = answers.reduce((n, a, i) => n + Number(a === hits[i]), 0);
  is('score all five choices ' + k, score(sample, answers, 1000).hits === total);
}
const seen = new Set();
let failure;
for (let i = 1; i <= 5000; i++) {
  const seed = 1 + ((i * 100003) % maxSeed);
  const group = draw(seed, list);
  const challenge = { seed, host: i % 2, results: [{ hits: i % 6, ticks: i * 83 }] };
  const restored = readLink(link(challenge));
  if (
    new Set(group.map((c) => c.name)).size !== rounds ||
    new Set(group.map((c) => c.kind)).size !== outcomes.length ||
    !same(restored, challenge) ||
    !same(draw(restored.seed, list), group)
  )
    failure ??= i;
  group.forEach((c) => seen.add(c.label));
}
is(
  '5000 shuffled duels have identical rounds for each player, no repeated functions and all outcomes',
  !failure,
  failure,
);
is('every example is reachable', seen.size === labels.size);
for (const seed of [1, 102, maxSeed])
  for (const host of [0, 1])
    for (const ticks of [1, 999, maxTicks])
      for (let n = 0; n <= 5; n++) {
        const results = [{ hits: n, ticks }];
        const m = { seed, host, results };
        is('challenge round trip', same(readLink(link(m)), m));
        results.push({ hits: 5 - n, ticks });
        is('two scores round trip', same(readLink(link(m)), m));
      }
is(
  'fixed result link',
  link({
    seed: 102,
    host: 1,
    results: [
      { hits: 4, ticks: 159 },
      { hits: 5, ticks: 214 },
    ],
  }) === '#d1/2u/1/qm/zt',
);
for (const bad of [
  '',
  '#d2/2u/0/qm',
  '#d1/2u/2/qm',
  '#d1/2u/1/qm/zt/zt',
  '#d1/2u/0/qm?private',
  '#d1/2u/0/0',
  '#d1/0/1/6',
  '#d1/02u/0/qm',
  '#d1/1/1/uv406',
  '#d1/1/0/zzzzz',
  '#d1/1/0/5',
  '#d1/1/0/6/06',
  '#d1/zzzzzzz/1/7',
  '#d1/1/1/%23',
])
  is('reject invalid links ' + bad, readLink(bad) === null);
end();

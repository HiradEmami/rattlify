import { counter } from './lib/counter.mjs';
import { ROUNDS } from '../src/break/rounds.js';
import { additions, inspect, original, route } from '../src/fix/repairs.js';
import { languages, speaks, words } from '../src/shared/site.mjs';

const { is, end } = counter('repair rules');
// All subsets: each bit is one of the four buttons, starting with the first.
// A valid fix can include redundant clauses. An impossible contract can never win.
const expected = {
  max: { weak: 7485, strict: 2, solved: [4, 5, 12, 13] },
  double: { weak: 360, strict: 2, solved: [9, 13] },
  gap: { weak: 7200, strict: 4, solved: [11] },
  middle: { weak: 330, strict: 1, solved: [6, 14] },
  square: { weak: 408, strict: 6, solved: [8, 9] },
  lock: { weak: 89, strict: 8, solved: [5, 7] },
};
for (const item of ROUNDS) {
  const { id, job } = item;
  const { weak, strict, solved } = expected[id];
  const start = original(item);
  is(
    id + ' opening example passes',
    start.kind === 'weak' && start.remaining === weak && start.example.actual !== job(...start.example.inputs),
    start,
  );
  for (let mask = 0; mask <= 15; mask++) {
    const result = inspect(item, mask);
    const name = id + ' ' + mask;
    const want = mask & strict ? 'strict' : solved.includes(mask) ? 'won' : 'weak';
    is(name + ' classification', result.kind === want, result);
    const clauses = additions[id].filter((_, i) => mask & (1 << i));
    if (result.kind === 'won') {
      is(
        name + ' complete bounded domain',
        result.remaining === 0 && result.total === 82 * 10 ** item.args.length,
        result,
      );
      continue;
    }
    const { actual, inputs, wanted } = result.example;
    const [a, b] = inputs;
    is(name + ' gives correct target', wanted === job(...inputs), result);
    if (result.kind === 'strict') {
      const stopped = clauses.find(([formula]) => formula === result.blocked);
      is(name + ' points to a real rejection', stopped && !stopped[2](wanted, a, b, job), result);
    } else {
      is(
        name + ' shows a permitted wrong answer',
        actual !== wanted && result.remaining > 0 && result.remaining <= weak,
        result,
      );
      is(
        name + ' example respects added promises',
        clauses.every(([, , ok]) => ok(actual, a, b, job)),
        result,
      );
      if (id !== 'square')
        is(
          name + ' example respects original promises',
          item.promises.every((ok) => ok(actual, a, b, () => actual)),
          result,
        );
    }
  }
  const shared = route('#' + id + '/3h');
  is(id + ' link', shared.round.id === id && shared.target?.tries === 3 && shared.target.hint);
  for (const lang of Object.keys(languages()).filter((lang) => speaks('fix', lang))) {
    const t = (await words('fix', lang)).script;
    is(
      lang + ' ' + id + ' translated hint and labels',
      !!t.hints[id] && additions[id].every(([, key]) => t.choices[key]?.trim()),
    );
  }
}
const square = ROUNDS.find((r) => r.id === 'square');
for (const [input, r, possible] of [
  [1, 7, true],
  [1, 8, false],
  [2, 1, false],
  [4, 76, true],
  [4, 77, false],
  [9, 14, false],
  [9, 81, false],
]) {
  const report = inspect(square, 0, { inputs: [input], actual: r });
  is(
    'whole increasing sequence for ' + input + ' → ' + r,
    (report.example.inputs[0] === input && report.example.actual === r) === possible,
    report,
  );
}
const max = ROUNDS[0];
const preferred = { inputs: [2, 7], actual: 8 };
is('keeps a valid player example', original(max, preferred).example.actual === 8);
is('discards an impossible player example', original(max, { inputs: [2, 7], actual: -1 }).example.actual >= 0);
is('closed loophole replaced with another', inspect(max, 1, { inputs: [3, 3], actual: 9 }).example.actual !== 9);
for (const bad of [
  '#evil',
  '#%',
  '#max/16h',
  '#gap/0n',
  '#middle/2a',
  '#lock/1h/other',
  '#double/<script>',
  '#constructor',
])
  is('unknown or invented result rejected', route(bad).invalid && !route(bad).target, bad);
is('empty fragment defaults to max', !route('').invalid && route('').round.id === 'max');
end();

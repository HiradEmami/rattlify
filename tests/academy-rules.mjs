import { counter } from './lib/counter.mjs';
import { lessons } from '../src/learn/lessons.mjs';
import { playlists, tasks, hashOf, readHash, restore, grade, totals } from '../src/academy/model.js';
import t from '../src/academy/text/en.mjs';

const { is, end } = counter('academy-rules');
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
const ids = Object.values(playlists).flat();
const course = new Set((await lessons('en')).map(({ id }) => id));
is(
  '12 lessons and four distinct playlists',
  Object.keys(playlists).length === 4 && ids.length === 12 && new Set(ids).size === 12,
);
is(
  'the entire library is reachable',
  Object.keys(tasks).length === ids.length && Object.keys(tasks).every((id) => ids.includes(id)),
);

// Independent calculations and the expected teaching points in each answer.
const expected = {
  'first-contract': [Math.max(14, 9), 'larger value'],
  requires: [[5, 6, 8, 3].length - 1, 'caller must'],
  'weak-contracts': [80, 'must be accepted'],
  'every-plus': [255 - 17, 'at most 238'],
  'three-answers': [(249 + 12) % 256, 'checked_add'],
  'average-practice': [Math.floor(9 / 2) + Math.floor(13 / 2), 'both inputs are odd'],
  'why-invariants': [12 - 5, 'together hold 12'],
  'count-loop': [[11, 10, 4].filter((x) => x > 10).length, 'unread values above 10'],
  'while-measure': [9 - 4, 'n − i'],
  'old-new-now': [[8, 4, 3][2], 'exactly [8, 4, 3]'],
  'mut-contracts': [[4, 8, 6].pop(), '[4, 8]'],
  'invariants-models': [18 - 5, '4'],
};

for (const id of ids) {
  const x = t.exercises[id];
  const [number, answer] = expected[id];
  is(
    id + ' has a real lesson and both exercises',
    course.has(id) && x.goal && x.trace && x.hint && x.result && x.ask && x.clue && x.why,
  );
  is(
    id + ' has one matching choice',
    x.choices.length === 3 && x.choices.filter((c) => c.includes(answer)).length === 1,
  );
  const state = restore([id]);
  is(id + ' off by one', grade(state, [id], 0, String(number + 1)) === false);
  is(id + ' correct trace', grade(state, [id], 0, ' 0' + number + ' ') === true);
  is(id + ' completed exercise stays complete', grade(state, [id], 0, '0') === null && state[0].tries === 2);
  for (const [i, choice] of x.choices.entries())
    is(id + ' choice ' + i, grade(restore([id]), [id], 1, i) === choice.includes(answer));
}

for (const input of ['١٤', '۱۴', '१४', '১৪', '௧௪', '౧౪', '๑๔', '１４', ' 0١4 ']) {
  const lesson = ['first-contract'];
  is('local digits ' + input, grade(restore(lesson), lesson, 0, input) === true);
}
const assignment = ['requires', 'count-loop'];
const rows = restore(assignment);
for (const input of ['', ' ', '3e0', '3.0', '0x3', '-3', '3a', '000000003', '۳٫۰', '٠٠٠٠٠٠٠٠٣', '³', 3, null])
  is('invalid number ' + input, grade(rows, assignment, 0, input) === null);
for (const input of [-1, 3, '0', 0.5, null, false])
  is('invalid choice ' + input, grade(rows, assignment, 1, input) === null);
is('invalid entries are free', totals(rows).tries === 0);
grade(rows, assignment, 0, '3');
grade(rows, assignment, 1, 0);
grade(rows, assignment, 1, 2);
grade(rows, assignment, 3, 1);
is('first tries, retries and unfinished work', same(totals(rows), { done: 2, first: 1, tries: 4, size: 4 }));
is('all progress round-trips', same(restore(assignment, JSON.stringify(rows)), rows));
const clean = restore(assignment);
for (const bad of [
  '{',
  'null',
  '[]',
  '{}',
  JSON.stringify(rows.slice(1)),
  ...[
    null,
    { done: true, tries: 0 },
    { done: 0, tries: 1 },
    { done: false, tries: 1.2 },
    { done: false, tries: -1 },
  ].map((r) => JSON.stringify([r, ...rows.slice(1)])),
])
  is('bad stored progress starts fresh', same(restore(assignment, bad), clean));

for (const list of [[ids[0]], ...Object.values(playlists), assignment, ids.toReversed()]) {
  for (const student of [true, false]) {
    const hash = hashOf(list, student);
    is('ordered lesson IDs only', hash === (student ? '#a1/' : '#p1/') + list.join(','));
    is('teacher and student links round-trip', same(readHash(hash), { ids: list, student }));
  }
}
for (const bad of [
  null,
  '',
  '#a1',
  '#a2/requires',
  '#p1/',
  '#a1/__proto__',
  '#a1/toString',
  '#a1/requires,requires',
  '#a1/requires,',
  '#a1/requires&score=3',
  '#a1/unknown',
  '#a1/' + 'a'.repeat(500),
])
  is('invalid hash rejected', readHash(bad) === null);
end();

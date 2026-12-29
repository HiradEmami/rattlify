import { counter } from './lib/counter.mjs';
import { DAY, values, dateOf, puzzle, outcome, checks, readRound, streak, destination } from '../src/daily/rounds.js';

const { is, end } = counter('daily rules');
const date = '2026-12-27';
const now = Date.parse(date);
const jobs = new Set();
const clauses = new Set();
const year = new Set();
for (let day = 0; day < 3660; day++) {
  const stamp = dateOf(now + day * DAY);
  const task = puzzle(stamp);
  const { a, b, goal, job, kind } = task;
  const expected = {
    add: a + b,
    largest: Math.max(a, b),
    smallest: Math.min(a, b),
    gap: Math.abs(a - b),
    product: a * b,
    halfway: Math.floor((a + b) / 2),
  };
  jobs.add(job);
  clauses.add(kind);
  if (day < 366) year.add(JSON.stringify(task));
  is(stamp + ' job', goal === expected[job], task);
  const honest = values.filter((n) => outcome(task, n) === 'honest');
  const loophole = values.filter((n) => outcome(task, n) === 'won');
  is(stamp + ' has one honest solution', honest.length === 1 && honest[0] === goal, task);
  is(
    stamp + ' has one counterexample',
    loophole.length === 1 && loophole[0] !== goal && checks(task, loophole[0]).every(Boolean),
    task,
  );
  is(
    stamp + ' same at midnight and before reset',
    JSON.stringify(task) === JSON.stringify(puzzle(dateOf(now + (day + 1) * DAY - 1))),
    task,
  );
}
is('all six jobs', jobs.size === 6);
is('all five kinds of clues', clauses.size === 5);
is('no repeated board for a year', year.size === 366, year.size);
const task = puzzle(date);
is(
  'a known shared day keeps its puzzle',
  task.job === 'add' && task.a === 3 && task.b === 11 && outcome(task, 15) === 'won',
  task,
);
for (const hash of [
  '#2026-12-28',
  '#2026-02-29',
  '#2026-12-20/0n',
  '#2026-12-10/17n',
  '#2026-01-12/1x',
  '#2026-00-01',
  '#1969-12-30',
  '#undefined',
  '#%',
  '#<script>',
]) {
  const fallback = destination(hash, date);
  is('bad link falls back to today', fallback.invalid && fallback.date === date && !fallback.score, hash);
}
is('empty fragment loads today', !destination('', date).invalid);
is('leap day', destination('#2024-02-29', date).date === '2024-02-29');
is('optional score with a hint', destination('#2026-12-24/16h', date).score?.hint);
is('optional score without a hint', destination('#2026-12-24/12n', date).score?.tries === 12);
is('records reject duplicate guesses', readRound(task, { attempts: [2, 2, 15] }).attempts.length === 1);
is('records stop at first win', readRound(task, { attempts: [14, 15, 0] }).attempts.length === 2);
is('bad records give no credit', !readRound(task, { attempts: ['15'], credited: true }).credited);
is('unused hints remain unused', !readRound(task, null).hint);
const ledger = { '2026-12-25': { credited: true }, '2026-12-26': { credited: true } };
is('streak lasts until the end of today', streak(ledger, now + DAY - 1) === 2);
is('one missed day breaks the streak', streak(ledger, now + DAY) === 0);
ledger[date] = { credited: true };
is('consecutive dates count once', streak(ledger, now) === 3);
is('future wins do not count', streak(ledger, now - DAY) === 2);
end();

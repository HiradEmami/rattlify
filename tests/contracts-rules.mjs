import { counter } from './lib/counter.mjs';
import { ROUNDS, edit, judge } from '../src/break/rounds.js';
import english from '../src/break/text/en.mjs';

const { is, end } = counter('Break My Contract rules');
const examples = {
  max: [['9'], ['max(a, b)'], ['a']],
  double: [['4'], ['n', '×', '2'], ['n']],
  gap: [['|a − b|', '×', '2'], ['|a − b|'], ['0']],
  middle: [['min(a, b)'], ['⌊(a + b) / 2⌋'], ['a']],
  square: [['n', '×', '3'], ['n', '×', 'n'], ['1']],
  lock: [['a', '≥', 'b'], ['a', '=', 'b'], ['1']],
};
is('every published URL still has a puzzle', ROUNDS.map((r) => r.id).join() === Object.keys(examples).join());
for (const round of ROUNDS) {
  const { id, args, values, ops, promises } = round;
  is(id + ' text matches rules', english.script.rounds[id].rules.length === promises.length);
  for (const [index, expected] of ['won', 'honest', 'failed'].entries()) {
    const taps = examples[id][index];
    const tokens = taps.reduce((prev, token) => edit(round, prev, token), []);
    const result = judge(round, tokens);
    is(id + ' ' + expected, result?.kind === expected, result);
    is(id + ' checks full domain', result.count === 10 ** args.length, result.count);
    is(
      id + ' gives a useful example',
      (result.example.actual === result.example.wanted) === (expected === 'honest'),
      result,
    );
  }
  for (const bad of [
    [],
    ['unknown'],
    [values[0], ops[0]],
    [values[0], '?', values[0]],
    [values[0], ops[0], 'bad'],
    [values[0], ops[0], values[0], '1'],
  ]) {
    is(id + ' rejects unfinished or unknown pieces', judge(round, bad) === null, bad);
  }
  const expressions = values.flatMap((a) => [[a], ...ops.flatMap((op) => values.map((b) => [a, op, b]))]);
  for (const expression of expressions) {
    const { kind, failures, example } = judge(round, expression);
    is(
      id + ' every expression has a finite example',
      Number.isFinite(example.actual) && Number.isFinite(example.wanted),
      expression,
    );
    is(id + ' a failed promise always takes priority', failures.some(Boolean) === (kind === 'failed'), expression);
  }
}
end();

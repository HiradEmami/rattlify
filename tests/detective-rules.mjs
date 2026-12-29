import { counter } from './lib/counter.mjs';
import { CASES, experiment, investigate, evidence, caseLink } from '../src/detective/cases.js';
import { languages, speaks, words } from '../src/shared/site.mjs';

const { is, end } = counter('detective rules');
// Independent answer key. Expected and observed outputs include the opening example first.
const key = {
  bell: [1, ['1', '0', '1', '1', '1'], ['0', '0', '1', '1', '1']],
  gold: [0, ['7', '8', '8', '9', '7'], ['2', '8', '5', '9', '3']],
  fare: [2, ['3', '2', '2', '4', '5'], ['2', '2', '1', '4', '4']],
  flood: [2, ['2', '1', '1', '3', '1'], ['3', '3', '2', '3', '2']],
  seat: [0, ['1', '2', '0', '0', '0'], ['2', '2', '2', '1', '2']],
  swap: [1, ['(7, 2)', '(7, 7)', '(4, 1)', '(7, 9)', '(9, 0)'], ['(7, 7)', '(7, 7)', '(4, 4)', '(7, 7)', '(9, 9)']],
};
is('six distinct files', CASES.map((f) => f.id).join() === Object.keys(key).join());
for (const file of CASES) {
  const { id } = file;
  const [culprit, expected, observed] = key[id];
  const rows = [-1, 0, 1, 2, 3].map((i) => experiment(file, i));
  is(
    id + ' opening failure fits all three theories',
    rows[0].expected !== rows[0].observed &&
      rows[0].forecasts.length === 3 &&
      rows[0].forecasts.every((x) => x === rows[0].observed),
  );
  for (const [i, row] of rows.entries()) {
    is(id + ' example ' + i, row.expected === expected[i] && row.observed === observed[i], row);
  }
  let minimum = Infinity;
  // Every possible set of tests, including no tests. Either show a real
  // contradiction or require unique evidence before awarding a win.
  for (let mask = 0; mask < 16; mask++) {
    const tests = rows.slice(1).filter((row) => mask & (1 << row.index));
    const seen = tests.map((row) => row.index);
    const fits = [0, 1, 2].filter((choice) => tests.every((row) => row.forecasts[choice] === observed[row.index + 1]));
    for (const choice of [0, 1, 2]) {
      const result = investigate(file, seen, choice);
      const kind = !fits.includes(choice) ? 'conflict' : fits.length > 1 ? 'open' : 'solved';
      is(id + ' mask ' + mask + ' theory ' + choice, result.kind === kind, result);
      if (result.kind === 'solved') {
        is(id + ' unique culprit', choice === culprit);
        minimum = Math.min(minimum, seen.length);
      }
      if (result.kind === 'conflict') {
        const row = result.row;
        is(
          id + ' contradiction comes from the log',
          seen.includes(row.index) && row.forecasts[choice] !== row.observed,
        );
      }
    }
  }
  is(id + ' needs exactly two well-chosen tests', minimum === 2, minimum);
  const partial = evidence(
    { seen: [-1, 0, 0, '1', 4, null], misses: [culprit, culprit, 3], solved: true, hint: 'no' },
    file,
  );
  is(
    id + ' damaged progress cannot invent evidence',
    partial.seen.length === 1 && partial.seen[0] === 0 && !partial.misses.length && !partial.solved && !partial.hint,
    partial,
  );
  const complete = evidence({ seen: [3, 2, 1, 0], misses: [0, 1, 2, 0, 2], solved: true }, file);
  is(
    id + ' keeps a valid solution and distinct false leads',
    complete.completed && complete.solved && complete.misses.length === 2 && !complete.misses.includes(culprit),
    complete,
  );
  is(id + ' plain link', caseLink('#' + id).file === file && !caseLink('#' + id).target);
  for (const n of [2, 3, 4])
    for (const misses of [0, 1, 2])
      for (const flag of ['h', 'n']) {
        const link = caseLink('#' + id + '/' + n + '-' + misses + flag);
        is(
          id + ' score round trip',
          link.file === file &&
            !link.invalid &&
            link.target?.tests === n &&
            link.target.misses === misses &&
            link.target.hint === (flag === 'h'),
        );
      }
}
is('default case', caseLink('').file === CASES[0] && !caseLink('').invalid);
for (const value of ['#missing', '#gold/1-0h', '#seat/4-3h', '#gold/5-0n', '#bell/2-1x', '#gold/2-0n/answer', '#%']) {
  const link = caseLink(value);
  is('invalid link ' + value, link.invalid && !link.target && link.file === CASES[0]);
}
for (const lang of Object.keys(languages()).filter((lang) => speaks('detective', lang))) {
  const t = await words('detective', lang);
  for (const { id } of CASES) {
    const f = t.script.files[id];
    is(
      lang + ' ' + id + ' complete case',
      f?.name && f.story && f.hint && f.fix && f.theories.length === 3 && new Set(f.theories).size === 3,
    );
  }
}
end();

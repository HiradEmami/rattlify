import { readFileSync } from 'node:fs';
import { counter } from './lib/counter.mjs';
import { library } from '../src/explorer/library.mjs';
import { kind, matches, replay, searchText, start } from '../src/explorer/model.js';
import { readCase, fill } from '../scripts/cases.mjs';
import { samplesOf } from '../scripts/samples.mjs';
import en from '../src/explorer/text/en.mjs';

const { is, end } = counter('explorer-rules');
const data = JSON.parse(readFileSync(new URL('../verification/results.json', import.meta.url), 'utf8'));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const samples = new Map(samplesOf('en').map((sample) => [sample.id, sample]));
const { cases, tools, revision } = library();
is('all recorded tools and the commit', revision === data.revision && same(tools, data.tools));
is(
  'all 73 cases, once each',
  cases.length === 73 &&
    same(
      cases.map((c) => c.id),
      data.cases.map((c) => c.case),
    ),
);
is('all 87 steps', cases.flatMap((c) => c.steps).length === 87);
is('202 project files, copied files or cited excerpts', cases.flatMap((c) => c.files).length === 202);
is('the opening case has a direct refusal', kind(cases.find((c) => c.id === start)) === 'refusal');

for (const [i, run] of cases.entries()) {
  const { id } = run;
  const record = data.cases[i];
  const project = readCase(id);
  const text = searchText(run, en);
  is(id + ' has a title', en.names[id]?.length > 2);
  is(id + ' has a summary matching the verification record', en.summaries[id] === record.about);
  is(id + ' keeps the case result', record.result === run.result && run.definition === record.definition);
  is(id + ' found by name', matches(run, text, id.toUpperCase(), run.tool, kind(run)));
  is(
    id + ' has the correct command',
    replay(run) === (run.tool === 'rust' ? '' : 'RATTLE_HOME=/path/to/rattle ') + 'npm run verify:samples -- ' + id,
  );
  is(
    id + ' includes all the source',
    run.files.length === (record.source ? Object.keys(record.samples).length : record.files.length),
  );
  for (const file of run.files) {
    const where = id + '/' + file.path;
    if (file.madeOf === 'copy') {
      is(where + ' links to the original', file.upstream === 'rattle/.bazelversion' && file.code === undefined);
    } else if (file.madeOf === 'excerpt') {
      const sample = samples.get(file.samples[0]);
      is(where + ' exact excerpt', file.code === sample.code && file.path === sample.from && file.lines.length > 0);
    } else {
      const template = project.files.find((f) => f.path === file.path).template;
      is(
        where + ' filled from the lessons',
        file.code === fill(template, samples, project.replace) && !file.code.includes('@@SAMPLE'),
      );
    }
  }
  for (const claim of run.claims)
    is(
      id + '/' + claim.id + ' exact claim',
      claim.hash === record.samples[claim.id] && claim.what === record.establishes[claim.id],
    );
  for (const [j, step] of run.steps.entries()) {
    const { stdout, says, never } = project.steps[j];
    const expected = {
      ...record.steps[j],
      says,
      never,
      stdout: stdout === undefined ? undefined : fill(stdout, samples, project.replace),
    };
    is(id + ' preserves all of step ' + (j + 1), same(step, expected) && en.checks[step.check]);
  }
}
const results = (query, tool = '', category = '') =>
  cases.filter((run) => matches(run, searchText(run, en), query, tool, category));
is(
  'the 15 direct refusals are passing cases with failed commands',
  results('', '', 'refusal').length === 15 &&
    results('', '', 'refusal').every((r) => r.result === 'pass' && r.steps[0].outcome === 'fail'),
);
is(
  'the 19 upstream cases include two passing error tests',
  results('', '', 'upstream').length === 19 &&
    results('rattle-errors-', '', 'upstream').length === 2 &&
    results('rattle-errors-', '', 'upstream').every((r) => r.steps[0].outcome === 'pass'),
);
is('AnTT checks are separate', results('', 'antt', 'check').length === 2);
is(
  'Rattle, Rust and checks intersect',
  results('', 'rattle', 'refusal').length === 14 && results('', 'rust', 'refusal').length === 1,
);
is('searches inside compiler messages', results('E0382')[0].id === 'rust-moved-value');
is('searches by sample ID', results('three-answers-1')[0].id === 'add-bonus-plain');
is(
  'searches by source text and command together',
  results('bonus: u8  :ADD_BONUS', 'rattle', 'refusal')[0].id === 'add-bonus-plain',
);
is('unknown input gives no results', !results('<script>').length);

const failed = structuredClone(data);
const example = failed.cases.find((run) => run.case === 'add-bonus-plain');
example.result = 'fail';
Object.assign(example.steps[0], { outcome: 'pass', result: 'fail', wrong: ['unexpected success'] });
const failedCase = library(failed).cases.find((run) => run.id === example.case);
is(
  'a failed case keeps the unexpected outcome and cannot establish a claim',
  failedCase.result === 'fail' && failedCase.steps[0].outcome === 'pass' && failedCase.claims[0].what === undefined,
);

const changed = (edit) => {
  const copy = structuredClone(data);
  edit(copy);
  try {
    library(copy);
    return false;
  } catch {
    return true;
  }
};
is(
  'rejects stale case definitions',
  changed((copy) => (copy.cases[0].definition = 'changed')),
);
is(
  'rejects stale samples',
  changed((copy) => (copy.cases[0].samples['weak-contracts-4'] = 'edited')),
);
is(
  'rejects the wrong compiler',
  changed((copy) => (copy.tools.rattle = 'other')),
);
is(
  'rejects missing cases',
  changed((copy) => copy.cases.pop()),
);
end();

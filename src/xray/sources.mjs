import fs from 'node:fs';
import { definitionOf } from '../../scripts/cases.mjs';
import { samplesOf } from '../../scripts/samples.mjs';

const records = new URL('../../verification/', import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, records), 'utf8').replaceAll('\r\n', '\n');
const results = JSON.parse(read('results.json'));
const sources = {
  guard: ['add-bonus-requires', 'three-answers-2'],
  plain: ['add-bonus-plain', 'three-answers-1'],
  checked: ['add-bonus-checked', 'three-answers-3'],
  wrap: ['add-bonus-wrapping', 'three-answers-4'],
  strict: ['accept-order-strict', null, 'weak-contracts'],
  inclusive: ['accept-order', 'weak-contracts-4'],
  halves: ['rattle-claims', 'prove-macro-1'],
  sum: ['average-plain-body', null, 'average-practice'],
  repair: ['average', 'average-practice-1'],
};

// Use the real listing, including the two variations the lessons describe in words.
export function listings() {
  const samples = samplesOf('en');
  return Object.fromEntries(
    Object.entries(sources).map(([mode, [name, id, lesson]]) => {
      const record = results.cases.find((c) => c.case === name);
      const sample = samples.find((s) => s.id === id);
      if (
        !record ||
        record.result !== 'pass' ||
        record.definition !== definitionOf(name) ||
        (id && (!sample || record.samples[id] !== sample.sha256))
      )
        throw new Error('Review the Proof X-Ray evidence for ' + name);
      const refused = record.steps.some((s) => s.check === 'refusal' && s.outcome === 'fail');
      const code = sample?.code ?? read('cases/' + name + '/files/src/lib.rt').trimEnd();
      return [mode, { name, lesson: lesson ?? sample.lesson, code, refused }];
    }),
  );
}

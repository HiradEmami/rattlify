// Read exactly the inputs used by verify:samples. Never advertise new lesson text with an old verdict.
import { readFileSync } from 'node:fs';
import { caseNames, definitionOf, fill, readCase } from '../../scripts/cases.mjs';
import { compareCompiler, compareProvenance } from '../../scripts/check-samples.mjs';
import { samplesOf } from '../../scripts/samples.mjs';
import { REPOSITORY, VERSION } from '../learn/build.mjs';

const verification = (file) => readFileSync(new URL('../../verification/' + file, import.meta.url), 'utf8');
const read = (file) => JSON.parse(verification(file));

export function library(results = read('results.json'), provenance = read('provenance.json')) {
  const { revision, repository, tools, cases } = results;
  const samples = new Map(samplesOf('en').map((sample) => [sample.id, sample]));
  const excerpts = new Map(provenance.excerpts.map((item) => [item.sample, item]));
  const errors = [
    ...compareCompiler(results, verification('compiler/RECORD.txt')),
    ...compareProvenance([...samples.values()], provenance),
  ];
  if (revision !== VERSION || repository !== REPOSITORY || repository !== provenance.repository)
    errors.push('Rattle source mismatch');
  const recorded = cases.map((run) => run.case).sort();
  if (caseNames().join() !== recorded.join()) errors.push('Incomplete case list');
  if (errors.length) throw Error(errors.join('\n'));

  function describe(run) {
    const { case: id, definition, steps, result, about, source, replace } = run;
    if (definitionOf(id) !== definition) throw Error('Case changed since verification: ' + id);
    const project = readCase(id);
    const claims = Object.entries(run.samples).map(([key, hash]) => {
      const sample = samples.get(key);
      if (sample?.sha256 !== hash) throw Error('Sample changed since verification: ' + key);
      const excerpt = excerpts.get(key);
      const origin = excerpt && { path: excerpt.path, lines: excerpt.lines };
      // A claim only holds if all steps of the case passed, even for an expected refusal.
      const what = result === 'pass' ? run.establishes[key] : undefined;
      return { id: key, lesson: sample.lesson, hash, what, origin };
    });

    // Upstream cases ran in the whole crate. Only the cited excerpts are in the course.
    // The full files and one copied .bazelversion stay at the recorded commit.
    const files = source
      ? claims.map(({ id, origin }) => ({
          path: origin.path,
          madeOf: 'excerpt',
          samples: [id],
          code: samples.get(id).code,
          lines: origin.lines,
        }))
      : run.files.map((file) => {
          if (file.madeOf === 'copy') return { ...file, upstream: file.of.replace('{rattle}', 'rattle') };
          const { template } = project.files.find((f) => f.path === file.path);
          return { ...file, code: fill(template, samples, replace) };
        });
    const main = (file) => /(?:^|\/)src\/|\.rs$/.test(file.path);
    files.sort((a, b) => Number(main(b)) - Number(main(a)));
    const checks = steps.map((step, i) => {
      const { stdout, says, never } = project.steps[i];
      return { ...step, says, never, stdout: stdout === undefined ? undefined : fill(stdout, samples, replace) };
    });
    const first = project.steps[0].tool;
    const tool = first === 'rustc' ? 'rust' : first === 'antt' ? 'antt' : 'rattle';
    return { id, tool, about, result, definition, claims, source, replace, files, steps: checks };
  }

  return { repository, revision, tools, cases: cases.map(describe) };
}

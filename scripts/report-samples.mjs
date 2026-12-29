// Turns the results of npm run verify:samples into verification/REPORT.md, for people to read.
// It only reads the results. It adds no judgement of its own, so the report can't say more than the runs did.
import { OWN } from './cases.mjs';
import { originOf } from './samples.mjs';

// What a step looked at. A build of a Rattle crate with proofs on is both a compilation and a proof check, and the
// report keeps the two words apart from a run of the program and from an error that was wanted.
const CHECKS = {
  compile: 'Compilation',
  check: 'Check by AnTT',
  proof: 'Compilation with proofs',
  build: 'Build of the project',
  run: 'Run of the program',
  refusal: 'Refusal that was wanted',
  test: 'Test of Rattle’s own',
};

const code = (text) => `\`${String(text).replaceAll('`', "'")}\``;
const cell = (text) => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ');
const table = (head, rows) =>
  [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(cell).join(' | ')} |`),
  ].join('\n');

// For each sample, what the cases that passed showed about it: Map of id → [{ what, name }]
export function shownBy(results) {
  const shown = new Map();
  for (const run of results.cases.filter((run) => run.result === 'pass'))
    for (const [id, what] of Object.entries(run.establishes))
      shown.set(id, [...(shown.get(id) ?? []), { what, name: run.case }]);
  return shown;
}

// How many samples each outcome has, most first: [[what, count], …]
export function countsOf(results) {
  const counts = new Map();
  for (const found of shownBy(results).values())
    for (const what of new Set(found.map(({ what }) => what))) counts.set(what, (counts.get(what) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
}

// What a file of a case is, in words
const FILES = {
  sample: (file) => `the sample ${file.samples[0]}, whole and unchanged`,
  mixed: (file) => `text of this repository around ${file.samples.join(' and ')}`,
  context: () => 'written for this case',
  copy: (file) => `a copy of ${code(file.of)}`,
};

export function reportOf(results, samples) {
  const shown = shownBy(results);
  const failed = results.cases.filter((run) => run.result !== 'pass');
  const from = (origin) => samples.filter((sample) => originOf(sample) === origin);
  const course = from('course');
  const listed = samples.filter((sample) => originOf(sample) === 'course' || shown.has(sample.id));
  const steps = results.cases.flatMap((run) => run.steps);
  // The excerpts that are cut from a crate or a test of Rattle's own that a run built or ran where it stands
  const inPlace = from('repository').filter((sample) => shown.get(sample.id)?.some(({ what }) => OWN.includes(what)));
  const stepCounts = Object.keys(CHECKS)
    .map((check) => [check, steps.filter((step) => step.check === check && step.result === 'pass').length])
    .filter(([, count]) => count);

  const parts = [
    '# What the tools said about the course’s code',
    'This file is written by `npm run verify:samples`. Don’t edit it by hand: run the command again. [README.md](README.md) explains the words and how to repeat the run.',
    `- Rattle: ${results.repository} at commit ${code(results.revision)}`,
    table(
      ['Tool', 'Which one'],
      Object.entries(results.tools).map(([name, says]) => [name, code(says)]),
    ),

    '## In short',
    `${results.cases.length} cases ran, and ${results.cases.length - failed.length} passed.` +
      (failed.length ? ` **${failed.length} did not pass: ${failed.map((run) => run.case).join(', ')}.**` : ''),
    table(
      ['What the steps were', 'Steps that passed'],
      stepCounts.map(([check, count]) => [CHECKS[check], count]),
    ),
    `The course has ${samples.length} code panels. ${from('repository').length} are excerpts of Rattle’s repository, which [provenance.json](provenance.json) compares with the files they name.${inPlace.length ? ` ${inPlace.length} of those are cut from crates and tests of Rattle’s own, and a run built or ran each of those where it stands in the repository.` : ''} ${course.length} were written for the course and carry a label. The other ${from('plain').length} are terminal commands, output and pictures in text. This is what the runs showed:`,
    table(
      ['What a run showed', 'Samples'],
      [
        ...countsOf(results).map(([what, count]) => [what, count]),
        [
          'nothing: a sample of the course that no run checked',
          course.filter((sample) => !shown.has(sample.id)).length,
        ],
      ],
    ),

    '## Sample by sample',
    'Every sample that was written for the course, and every other panel that a run looked at.',
    table(
      ['Sample', 'Kind', 'Label in the lesson', 'What a run showed', 'Case'],
      listed.map((sample) => {
        const found = shown.get(sample.id) ?? [];
        return [
          sample.id,
          sample.kind,
          sample.note ?? '',
          found.length ? found.map(({ what }) => what).join(', ') : 'nothing',
          found.map(({ name }) => `[${name}](#${name})`).join(', '),
        ];
      }),
    ),

    '## Case by case',
    ...results.cases.flatMap((run) => [
      `### ${run.case}`,
      run.about,
      `Result: **${run.result}**. ` +
        (Object.keys(run.establishes).length
          ? `It is about ${Object.entries(run.establishes)
              .map(([id, what]) => `${id} (${what})`)
              .join(', ')}.`
          : 'It is about no sample: it checks something that the site says in words.'),
      run.source
        ? `It runs in Rattle’s repository as it stands at that commit, on ${run.source.map(code).join(' and ')}. No file of this repository is part of it.`
        : run.files.map((file) => `- ${code(file.path)}: ${FILES[file.madeOf](file)}`).join('\n'),
      ...Object.entries(run.replace ?? {}).flatMap(([id, changes]) =>
        Object.entries(changes).map(([before, after]) => `In ${id}, ${code(before)} became ${code(after)}.`),
      ),
      table(
        ['Step', 'Command', 'Should', 'Did', 'It said'],
        run.steps.map((step) => [
          CHECKS[step.check] ?? step.check,
          code(step.command),
          step.expected,
          step.outcome + (step.result === 'pass' ? '' : ` ✗ ${(step.wrong ?? []).join('; ')}`),
          (step.said ?? []).map(code).join('<br>'),
        ]),
      ),
    ]),
  ];
  return `${parts.join('\n\n')}\n`;
}

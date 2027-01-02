// Do the checks of the course's code find what they should find, and nothing else? And are the records in
// verification/ still about the code that the pages show? No compiler is needed here: npm run verify:samples has one.
import fs from 'node:fs';
import path from 'node:path';
import { CASES, caseNames, definitionOf, fill, madeOf, mistakesIn, OWN, readCase } from '../scripts/cases.mjs';
import {
  checkSamples,
  compareCompiler,
  compareLabels,
  compareLanguages,
  compareProvenance,
  compareResults,
  NOTES,
} from '../scripts/check-samples.mjs';
import { formatted } from '../scripts/formatted.mjs';
import { reportOf } from '../scripts/report-samples.mjs';
import { courseLanguages, samplesIn, samplesOf, samplesOnPage, sha256 } from '../scripts/samples.mjs';
import { excerptOf } from '../scripts/verify-provenance.mjs';
import { RATTLE } from '../src/bridge/samples.mjs';
import { VERSION } from '../src/learn/build.mjs';
import { NOTES as LABELS } from '../src/learn/lesson.mjs';
import { ROOT, SITE } from '../src/shared/site.mjs';
import { counter } from './lib/counter.mjs';

const { is, end } = counter('samples');
const fine = (what, found) => is(what, !found.length, found);
const finds = (what, found, part) => is(what, found.join(' | ').includes(part), found);

// ---------- reading the lessons ----------

const lesson = [
  '<p>Text with <code>code</code> in it.</p>',
  '<pre class="rattle" file="src/lib.rt" note="not compiled">',
  '<b>fn</b> small(a: u8) -&gt; bool',
  '    ensures { result ≡ (a &lt; 10) &amp;&amp; <i class="s">&quot;x&quot;</i> }',
  '</pre>',
  '<pre class="antt" from="rattle/docs/GUIDE.md">',
  'larger : ℕ → ℕ',
  '</pre>',
  '<pre class="sh">',
  'bazel run //hello',
  '</pre>',
].join('\n');
const [first, second, third] = samplesIn(lesson, 'tiny');
is(
  'a sample has the text that a reader sees',
  first.code === 'fn small(a: u8) -> bool\n    ensures { result ≡ (a < 10) && "x" }',
  first.code,
);
is('it is named after its lesson and place', [first.id, second.id, third.id].join() === 'tiny-1,tiny-2,tiny-3');
is(
  'it keeps its label',
  first.kind === 'rattle' && first.file === 'src/lib.rt' && first.note === 'not compiled',
  first,
);
is('and where it comes from', second.from === 'rattle/docs/GUIDE.md' && !second.note && !third.from && !third.note);
is('its hash is of the code alone', first.sha256 === sha256(first.code));
is(
  'line ends of Windows make no difference',
  samplesIn(lesson.replaceAll('\n', '\r\n'), 'tiny')[0].sha256 === first.sha256,
);

// ---------- the same code in every language ----------

const english = samplesIn(lesson, 'tiny');
fine(
  'a translation with the same code',
  compareLanguages({ en: english, nl: samplesIn(lesson.replace('Text with', 'Tekst met'), 'tiny') }),
);
finds(
  'changed code',
  compareLanguages({ en: english, nl: samplesIn(lesson.replace('a &lt; 10', 'a &lt; 11'), 'tiny') }),
  'nl/tiny-1: the code differs from English, first in line 2',
);
finds(
  'a translated comment in code',
  compareLanguages({ en: english, fr: samplesIn(lesson.replace('larger :', 'plusgrand :'), 'tiny') }),
  'fr/tiny-2: the code differs',
);
finds(
  'another label',
  compareLanguages({ en: english, ja: samplesIn(lesson.replace('not compiled', 'runs as Rust'), 'tiny') }),
  'ja/tiny-1: note is "runs as Rust"',
);
finds(
  'a lost sample',
  compareLanguages({ en: english, ko: english.slice(0, 2) }),
  'ko: has 2 samples, and English has 3',
);

// ---------- excerpts of the repository ----------

const upstream = 'one\n  two\nthree\nfour\n  five\nsix\n';
const excerpt = (code) => excerptOf(code, upstream);
is(
  'lines that stand there word for word',
  excerpt('  two\nthree')?.match === 'verbatim' && excerpt('  two\nthree').lines.join() === '2-3',
  excerpt('  two\nthree'),
);
is('a changed space is another text', excerpt(' two\nthree') === undefined, excerpt(' two\nthree'));
is('half a line is no excerpt', excerpt('wo\nthree') === undefined && excerpt('  two\nthr') === undefined);
is(
  'lines that were left out, with a mark',
  excerpt('one\n// …\nfour\n  five')?.match === 'abridged' &&
    excerpt('one\n// …\nfour\n  five').lines.join() === '1-1,4-5',
  excerpt('one\n// …\nfour\n  five'),
);
is('left out without a mark', excerpt('one\nfour') === undefined);
is('parts in another order', excerpt('four\n// …\none') === undefined);

const provenance = {
  revision: VERSION,
  excerpts: [{ sample: 'tiny-2', sha256: second.sha256, path: 'rattle/docs/GUIDE.md' }],
};
fine('a sample that was compared', compareProvenance(english, provenance));
finds(
  'code that changed after that',
  compareProvenance(samplesIn(lesson.replace('larger :', 'largest :'), 'tiny'), provenance),
  'tiny-2: its code changed since it was compared',
);
finds(
  'another file than was compared',
  compareProvenance(samplesIn(lesson.replace('GUIDE', 'REFERENCE'), 'tiny'), provenance),
  'tiny-2: names rattle/docs/REFERENCE.md',
);
finds(
  'a sample that was never compared',
  compareProvenance(english, { ...provenance, excerpts: [] }),
  'tiny-2: says "From the repository", but was never compared',
);
finds(
  'a record of a sample that is gone',
  compareProvenance(english.slice(0, 1), provenance),
  'tiny-2: provenance.json has it, and no lesson does',
);
finds(
  'another version of Rattle',
  compareProvenance(english, { ...provenance, revision: 'abc' }),
  'provenance.json is about abc',
);

// ---------- labels and the runs that back them ----------

const labelled = (note) => samplesIn(lesson.replace('not compiled', note), 'tiny');
const run = (changes = {}) => ({
  case: 'tiny-case',
  definition: 'd1',
  samples: { 'tiny-1': first.sha256 },
  establishes: { 'tiny-1': 'proved' },
  result: 'pass',
  ...changes,
});
const results = (...cases) => ({ revision: VERSION, cases });
const definitions = { 'tiny-case': 'd1' };
fine('a sample that says "not compiled" needs no run', compareResults(english, results(), {}));
finds(
  'but the course may not show it: no compiler has seen it',
  compareLabels(english),
  'tiny-1: says "not compiled". Every sample of the course goes through a case',
);
fine('a sample with a label that a run has to back may be shown', compareLabels(labelled('checked by Rattle')));
fine('a label that a run backs', compareResults(labelled('checked by Rattle'), results(run()), definitions));
finds(
  'a label with no results at all',
  compareResults(labelled('checked by Rattle'), undefined, {}),
  'tiny-1: says "checked by Rattle", and there are no results',
);
finds(
  'a label that no run backs',
  compareResults(labelled('checked by Rattle'), results(), {}),
  'tiny-1: says "checked by Rattle", and no run showed that of this code',
);
finds(
  'a label that says more than the run showed',
  compareResults(
    labelled('checked by Rattle'),
    results(run({ establishes: { 'tiny-1': 'proved in context' } })),
    definitions,
  ),
  'no run showed that of this code',
);
fine(
  'the label for that',
  compareResults(
    labelled('checked by Rattle in context'),
    results(run({ establishes: { 'tiny-1': 'proved in context' } })),
    definitions,
  ),
);
finds(
  'a compilation is not a refusal',
  compareResults(labelled('Rattle refuses it'), results(run()), definitions),
  'no run showed that of this code',
);
finds(
  'code that changed after the run',
  compareResults(
    samplesIn(lesson.replace('a &lt; 10', 'a &lt; 11').replace('not compiled', 'checked by Rattle'), 'tiny'),
    results(run()),
    definitions,
  ),
  'case tiny-case: the code of tiny-1 changed since it ran',
);
finds(
  'a case that changed after the run',
  compareResults(labelled('checked by Rattle'), results(run()), { 'tiny-case': 'd2' }),
  'case tiny-case: its files changed since it ran',
);
finds(
  'a case that did not pass',
  compareResults(labelled('checked by Rattle'), results(run({ result: 'fail' })), definitions),
  'case tiny-case: it did not pass',
);
finds('a case without a result', compareResults(english, results(), definitions), 'case tiny-case: has no result');
finds('a result without a case', compareResults(english, results(run()), {}), 'case tiny-case: its folder is gone');
finds(
  'results of another version of Rattle',
  compareResults(english, { revision: 'abc', cases: [] }, {}),
  'results.json is about abc',
);
finds(
  'a label that does not exist',
  compareResults(labelled('proven'), results(), {}),
  'tiny-1: there is no note "proven"',
);

// ---------- cases ----------

const byId = new Map(english.map((sample) => [sample.id, sample]));
is('a mark becomes the whole sample', fill('@@SAMPLE tiny-2@@\n', byId) === 'larger : ℕ → ℕ\n');
is(
  'or some of its lines',
  fill('x\n@@SAMPLE tiny-1 line 2@@\ny', byId) === 'x\n    ensures { result ≡ (a < 10) && "x" }\ny',
);
is(
  'a change that the case declares',
  fill('@@SAMPLE tiny-3@@', byId, { 'tiny-3': { '//hello': '//bye' } }) === 'bazel run //bye',
);
const throws = (what, task, part) => {
  try {
    task();
    is(what, false, 'no error');
  } catch (error) {
    is(what, error.message.includes(part), error.message);
  }
};
throws('a mark for a sample that is gone', () => fill('@@SAMPLE tiny-9@@', byId), 'no lesson has this sample');
throws('a mark for a line that is gone', () => fill('@@SAMPLE tiny-2 line 4@@', byId), 'the sample has 1 lines');
throws(
  'a change of text that is not there',
  () => fill('@@SAMPLE tiny-3@@', byId, { 'tiny-3': { '//gone': '' } }),
  "doesn't contain //gone",
);
is(
  'what a file is made of',
  [madeOf('@@SAMPLE tiny-2@@\n'), madeOf('a\n@@SAMPLE tiny-2@@\n'), madeOf('a\n')].join() === 'sample,mixed,context',
);

const step = { check: 'proof', tool: 'bazel', args: ['build', ':tiny'], expect: 'pass' };
const tinyCase = (changes = {}) => ({
  name: 'tiny-case',
  about: 'What it shows.',
  establishes: { 'tiny-1': 'proved' },
  steps: [step],
  files: [{ path: 'src/lib.rt', template: '@@SAMPLE tiny-1@@\n' }],
  ...changes,
});
fine('a case with the whole sample as a file', mistakesIn(tinyCase(), byId));
const inContext = [{ path: 'src/lib.rt', template: 'mod more;\n@@SAMPLE tiny-1@@\n' }];
finds(
  'a sample in added text can only be "in context"',
  mistakesIn(tinyCase({ files: inContext }), byId),
  'says "proved" about tiny-1, but no file is that sample alone',
);
fine(
  'and then it says so',
  mistakesIn(tinyCase({ files: inContext, establishes: { 'tiny-1': 'proved in context' } }), byId),
);
finds(
  'a case that leaves out a line',
  mistakesIn(
    tinyCase({
      files: [{ path: 'src/lib.rt', template: '@@SAMPLE tiny-1 line 1@@\n' }],
      establishes: { 'tiny-1': 'proved in context' },
    }),
    byId,
  ),
  'leaves out its line 2',
);
finds(
  'a case that uses a sample and says nothing of it',
  mistakesIn(tinyCase({ establishes: {} }), byId),
  "uses tiny-1 and doesn't say what the case shows",
);
finds(
  'a case about a sample that it never shows',
  mistakesIn(tinyCase({ establishes: { 'tiny-1': 'proved', 'tiny-2': 'checked by AnTT' } }), byId),
  'says something about tiny-2, but leaves out its line 1',
);
finds(
  'a refusal that could be any error',
  mistakesIn(tinyCase({ steps: [{ ...step, expect: 'fail' }] }), byId),
  'a step that should fail has to name what the tool says',
);
finds('a case without steps', mistakesIn(tinyCase({ steps: [] }), byId), 'has no steps');
fine(
  'output that has to be a panel of the lesson',
  mistakesIn(
    tinyCase({
      steps: [step, { check: 'run', tool: './tiny', expect: 'pass', stdout: '@@SAMPLE tiny-3@@\n' }],
      establishes: { 'tiny-1': 'proved', 'tiny-3': 'printed by the program' },
    }),
    byId,
  ),
);

// A case about a crate of Rattle's own: tiny-2 is an excerpt of rattle/docs/GUIDE.md
const ownCase = (changes = {}) => ({
  name: 'own-case',
  about: 'What it shows.',
  establishes: { 'tiny-2': 'proved in its own crate' },
  steps: [{ check: 'proof', tool: 'bazel', args: ['build', '//docs'], expect: 'pass' }],
  source: ['rattle/docs/'],
  files: [],
  ...changes,
});
fine("a case about a crate of Rattle's own", mistakesIn(ownCase(), byId));
finds(
  'an excerpt that is cut from another file than the case is about',
  mistakesIn(ownCase({ source: ['rattle/tests/'] }), byId),
  'tiny-2, which is not cut from rattle/tests/',
);
finds(
  'a sample of the course in such a case',
  mistakesIn(ownCase({ establishes: { 'tiny-1': 'proved in its own crate' } }), byId),
  'tiny-1, which is not cut from',
);
finds(
  'such a case with files of its own',
  mistakesIn(ownCase({ files: [{ path: 'src/lib.rt', template: 'fn more() {}\n' }] }), byId),
  'so it has none of its own',
);
finds(
  'such a case that says what only a file of the case could show',
  mistakesIn(ownCase({ establishes: { 'tiny-2': 'proved' } }), byId),
  'Of an excerpt, a case can say',
);
finds(
  'such a case with another tool than bazel',
  mistakesIn(ownCase({ steps: [{ check: 'run', tool: './tiny', expect: 'pass' }] }), byId),
  'has steps of bazel only',
);
finds(
  'a case with files that speaks as if it were about a crate of Rattle',
  mistakesIn(tinyCase({ establishes: { 'tiny-1': OWN[0] } }), byId),
  "names no source in Rattle's repository",
);
finds('a source that is no list of paths', mistakesIn(ownCase({ source: '../elsewhere' }), byId), 'is a list of files');

// ---------- the course as it is ----------

const now = checkSamples();
fine('the course passes its own check', now.wrong);
const all = samplesOf('en');
is(
  'every label is one that the check knows',
  all.every((sample) => !sample.note || NOTES[sample.note]),
  all.filter((sample) => sample.note && !NOTES[sample.note]),
);
for (const name of caseNames())
  fine(`the case ${name} is in order`, mistakesIn(readCase(name), new Map(all.map((sample) => [sample.id, sample]))));

// The pages that readers get show exactly the text that was checked
for (const lang of courseLanguages()) {
  const page = path.join(SITE, lang === 'en' ? '' : lang, 'learn', 'index.html');
  const shown = samplesOnPage(fs.readFileSync(page, 'utf8'));
  const source = samplesOf(lang).map((sample) => sample.code);
  is(
    `${lang}: the built page has the samples of the lessons`,
    shown.length === source.length && shown.every((code, i) => code === source[i]),
    `${shown.length} on the page, ${source.length} in the lessons`,
  );
}

// The results name the compiler whose build is on record
const record = (changes = {}) =>
  Object.entries({
    source: `https://github.com/anthropics/rattle at ${VERSION}`,
    'sha256 of rattle': 'aa11',
    'stages 4 and 5': 'equal, byte for byte',
    'sha256 of antt': 'bb22',
    ...changes,
  })
    .map(([name, value]) => `${name}:   ${value}`)
    .join('\n');
const made = { tools: { rattle: 'sha256 aa11', antt: 'sha256 bb22', rustc: 'rustc 1.85.1' } };
fine('results made with the compiler of the record', compareCompiler(made, record()));
fine('results that name no compiler need no record', compareCompiler({ tools: { rustc: 'rustc 1.85.1' } }, undefined));
finds('results with a compiler and no record', compareCompiler(made, undefined), 'RECORD.txt is not there');
finds(
  'results made with another compiler',
  compareCompiler(made, record({ 'sha256 of rattle': 'cc33' })),
  'another rattle than the one of RECORD.txt',
);
finds(
  'a compiler that was built from another commit',
  compareCompiler(made, record({ source: 'https://github.com/anthropics/rattle at 0000000' })),
  'was not built from',
);
finds(
  'a build whose last two stages differ',
  compareCompiler(made, record({ 'stages 4 and 5': 'different' })),
  'stages 4 and 5 of the build are equal',
);

// The records name no person and no machine, and the report is the one that belongs to the results.
// /home/you/ is the folder that the lesson "A new project" itself uses as its example, so it may stand there.
const folder = path.join(ROOT, 'verification');
const read = (name) => fs.readFileSync(path.join(folder, name), 'utf8');
const recorded = JSON.parse(read('results.json'));
for (const name of ['results.json', 'provenance.json', 'REPORT.md']) {
  const own = read(name).match(/\/home\/(?!you\/)|\/Users\/|\/mnt\/|(?<![A-Za-z])[A-Za-z]:[\\/](?!\/)|@[\w-]+\.[a-z]/);
  is(`${name} has no path or address of somebody's machine`, !own, own?.[0]);
}
is(
  'REPORT.md is the report of results.json',
  read('REPORT.md') === (await formatted(path.join(folder, 'REPORT.md'), reportOf(recorded, all))),
);
is(
  'every case of the results still has its definition',
  recorded.cases.every((run) => caseNames().includes(run.case) && definitionOf(run.case) === run.definition),
);

// A note that a lesson may carry has its words for the page in every language, and the check knows what it takes
is(
  'the page builder and the check know the same notes',
  Object.keys(LABELS).sort().join() === Object.keys(NOTES).sort().join(),
);
for (const language of courseLanguages()) {
  const { default: text } = await import(`../src/learn/text/${language}.mjs`);
  const without = Object.values(LABELS).filter((key) => !text.code[key]?.line);
  is(`${language}: every note has its words`, !without.length, without);
}

// The page "The bridge" shows Rattle's program in four parts, and its texts say what the compiler does with it. The
// case bridge-max has those parts as one crate, and bridge-max-swapped the same program with its two answers swapped.
const ofCase = (name, file) => fs.readFileSync(path.join(CASES, name, 'files', file), 'utf8');
const [mark, promise] = RATTLE.promise.split('\n');
const [head, ...body] = RATTLE.code.split('\n');
const program = [mark, head, `    ${promise}`, ...body].join('\n') + '\n';
is('the case bridge-max has the code and the promise of the bridge', ofCase('bridge-max', 'src/lib.rt') === program);
is('and its meaning', ofCase('bridge-max', 'specs/Lib.antt') === RATTLE.meaning + '\n');
is('and its proof', ofCase('bridge-max', 'proofs/Lib.antt') === RATTLE.proof + '\n');
is(
  'the case bridge-max-swapped has that program with the two answers swapped, and the same meaning',
  ofCase('bridge-max-swapped', 'src/lib.rt') === program.replace('{ y } else { x }', () => '{ x } else { y }') &&
    ofCase('bridge-max-swapped', 'src/lib.rt') !== program &&
    ofCase('bridge-max-swapped', 'specs/Lib.antt') === RATTLE.meaning + '\n',
);
is(
  'every case about the bridge is in the results',
  caseNames()
    .filter((name) => name.startsWith('bridge-'))
    .every((name) => recorded.cases.some((run) => run.case === name && run.result === 'pass')),
);

// ---------- the compiler that the workflow and the readers download ----------

// The release is named after the commit of Rattle. A new commit needs a new compiler, and this says where to name it.
const release = `rattle-compiler-${VERSION.slice(0, 7)}`;
const taken = /^  COMPILER_RELEASE: *(\S*)$/m.exec(
  fs.readFileSync(path.join(ROOT, '.github/workflows/samples.yml'), 'utf8'),
);
is(
  'the workflow takes the compiler of the commit that the course is about',
  taken && (taken[1] === release || (!taken[1] && !recorded.tools.rattle)),
  taken?.[1],
);
const linked = [
  'README.md',
  'GUIDE.md',
  'verification/README.md',
  '.github/compiler-release/NOTES.md',
  ...courseLanguages().map((lang) => `src/learn/lessons/${lang}/build-compiler.html`),
].flatMap((file) =>
  [
    ...fs.readFileSync(path.join(ROOT, file), 'utf8').matchAll(/releases\/(?:tag|download)\/(rattle-compiler-\w+)/g),
  ].map((found) => `${file}: ${found[1]}`),
);
is(
  'every link to the compiler is to the release of that commit',
  linked.length >= 5 && linked.every((link) => link.endsWith(`: ${release}`)),
  linked,
);

end();

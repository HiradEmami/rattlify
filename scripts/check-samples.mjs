// Checks that the code in the lessons is still the code that was verified: npm run check:samples
// It needs no compiler and takes a second, so it runs with every change. It finds
//   - a sample whose code differs between two languages of the course;
//   - a sample "From the repository" that was edited after it was compared with Rattle's repository;
//   - a sample whose label says that a compiler checked it, when no recorded run checked this exact text;
//   - records that belong to another version of Rattle than the one the course names.
// It can't tell whether a sample is right. That is what npm run verify:samples and verify:provenance are for, and
// verification/README.md explains them.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { VERSION } from '../src/learn/build.mjs';
import { ROOT } from '../src/shared/site.mjs';
import { caseNames, definitionOf } from './cases.mjs';
import { courseLanguages, originOf, samplesOf } from './samples.mjs';

const FOLDER = path.join(ROOT, 'verification');
const short = (hash) => hash.slice(0, 12);

// What each note above a sample claims. A note with `needs` is only true while a recorded run of the real tools
// established one of those things about this exact text. verification/README.md describes the words.
export const NOTES = {
  'not compiled': {},
  'runs as Rust': { needs: ['runs as Rust'] },
  'Rust refuses it': { needs: ['refused by Rust'] },
  'checked by Rattle': { needs: ['proved'] },
  'checked by Rattle in context': { needs: ['proved in context'] },
  'Rattle refuses it': { needs: ['refused'] },
  'checked by AnTT': { needs: ['checked by AnTT'] },
  'checked by AnTT in context': { needs: ['checked by AnTT in context'] },
  'built by Bazel': { needs: ['built'] },
};

// The course shows no code of its own that no compiler has seen. "not compiled" is a label for a draft: a new sample
// gets a case in verification/cases and the label that its run backs, before a page shows it.
export const compareLabels = (samples) =>
  samples
    .filter((sample) => NOTES[sample.note] && !NOTES[sample.note].needs)
    .map(
      (sample) =>
        `${sample.id}: says "${sample.note}". Every sample of the course goes through a case before a page shows it`,
    );

// One list of samples for each language: { en: [...], nl: [...] }. English is the original.
export function compareLanguages(byLanguage) {
  const wrong = [];
  const english = byLanguage.en;
  for (const [lang, samples] of Object.entries(byLanguage)) {
    if (lang === 'en') continue;
    if (samples.length !== english.length)
      wrong.push(`${lang}: has ${samples.length} samples, and English has ${english.length}`);
    for (const [i, sample] of samples.entries()) {
      const original = english[i];
      if (!original || sample.id !== original.id) continue;
      for (const part of ['kind', 'file', 'from', 'note'])
        if (sample[part] !== original[part])
          wrong.push(`${lang}/${sample.id}: ${part} is "${sample[part]}", and in English it is "${original[part]}"`);
      if (sample.code !== original.code) {
        const theirs = sample.code.split('\n');
        const line = original.code.split('\n').findIndex((text, n) => text !== theirs[n]);
        wrong.push(
          `${lang}/${sample.id}: the code differs from English, first in line ${line + 1}: ${theirs[line] ?? ''}`,
        );
      }
    }
  }
  return wrong;
}

// provenance: the content of verification/provenance.json
export function compareProvenance(samples, provenance, version = VERSION) {
  const wrong = [];
  if (provenance.revision !== version)
    wrong.push(`provenance.json is about ${short(provenance.revision)}, and the course names ${short(version)}`);
  const known = new Map(provenance.excerpts.map((excerpt) => [excerpt.sample, excerpt]));
  for (const sample of samples.filter((sample) => sample.from)) {
    const excerpt = known.get(sample.id);
    known.delete(sample.id);
    if (!excerpt) wrong.push(`${sample.id}: says "From the repository", but was never compared with it`);
    else if (excerpt.path !== sample.from)
      wrong.push(`${sample.id}: names ${sample.from}, and was compared with ${excerpt.path}`);
    else if (excerpt.sha256 !== sample.sha256)
      wrong.push(`${sample.id}: its code changed since it was compared with ${excerpt.path}`);
  }
  for (const id of known.keys()) wrong.push(`${id}: provenance.json has it, and no lesson does`);
  return wrong;
}

// results: the content of verification/results.json. definitions: for each case, what definitionOf gives now.
export function compareResults(samples, results, definitions, version = VERSION) {
  const wrong = [];
  const claims = samples.filter((sample) => NOTES[sample.note]?.needs);
  if (!results) return claims.map((sample) => `${sample.id}: says "${sample.note}", and there are no results`);
  if (results.revision !== version)
    wrong.push(`results.json is about ${short(results.revision)}, and the course names ${short(version)}`);

  const byId = new Map(samples.map((sample) => [sample.id, sample]));
  const established = new Map(); // sample → what the runs showed about its text as it is now
  for (const run of results.cases) {
    const stale = [];
    if (!(run.case in definitions)) stale.push('its folder is gone');
    else if (definitions[run.case] !== run.definition) stale.push('its files changed since it ran');
    for (const [id, hash] of Object.entries(run.samples)) {
      if (!byId.has(id)) stale.push(`${id} is in no lesson`);
      else if (byId.get(id).sha256 !== hash) stale.push(`the code of ${id} changed since it ran`);
    }
    if (run.result !== 'pass') stale.push('it did not pass');
    if (stale.length) {
      wrong.push(`case ${run.case}: ${stale.join(', ')}`);
      continue;
    }
    for (const [id, what] of Object.entries(run.establishes))
      established.set(id, [...(established.get(id) ?? []), what]);
  }
  for (const name of Object.keys(definitions))
    if (!results.cases.some((run) => run.case === name)) wrong.push(`case ${name}: has no result`);

  for (const sample of samples.filter((sample) => sample.note)) {
    const claim = NOTES[sample.note];
    if (!claim) wrong.push(`${sample.id}: there is no note "${sample.note}"`);
    else if (claim.needs && !claim.needs.some((what) => established.get(sample.id)?.includes(what)))
      wrong.push(`${sample.id}: says "${sample.note}", and no run showed that of this code`);
  }
  return wrong;
}

// record: the text of verification/compiler/RECORD.txt, which says how Rattle's compiler was built from its source.
// Results that name a compiler or AnTT have to name the ones of that record, built from the commit of the course.
export function compareCompiler(results, record, version = VERSION) {
  const tools = results?.tools ?? {};
  if (!tools.rattle && !tools.antt) return [];
  if (!record) return ['results.json names a compiler, and verification/compiler/RECORD.txt is not there'];
  const line = (name) => record.match(new RegExp(`^${name}: +(.+)$`, 'm'))?.[1];
  const wrong = [];
  if (!line('source')?.endsWith(` at ${version}`))
    wrong.push(`the compiler of RECORD.txt was not built from ${short(version)}`);
  if (line('stages 4 and 5') !== 'equal, byte for byte')
    wrong.push('RECORD.txt does not say that stages 4 and 5 of the build are equal');
  for (const tool of ['rattle', 'antt'])
    if (tools[tool] && tools[tool] !== `sha256 ${line(`sha256 of ${tool}`)}`)
      wrong.push(`results.json was made with another ${tool} than the one of RECORD.txt`);
  return wrong;
}

const readJson = (name) => {
  const file = path.join(FOLDER, name);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : undefined;
};

// Everything that is wrong, and what was looked at
export function checkSamples() {
  const byLanguage = Object.fromEntries(courseLanguages().map((lang) => [lang, samplesOf(lang)]));
  const english = byLanguage.en;
  const provenance = readJson('provenance.json') ?? { revision: '', excerpts: [] };
  const definitions = Object.fromEntries(caseNames().map((name) => [name, definitionOf(name)]));
  const record = path.join(FOLDER, 'compiler', 'RECORD.txt');
  const results = readJson('results.json');
  const wrong = [
    ...compareLanguages(byLanguage),
    ...compareLabels(english),
    ...compareProvenance(english, provenance),
    ...compareResults(english, results, definitions),
    ...compareCompiler(results, fs.existsSync(record) ? fs.readFileSync(record, 'utf8') : undefined),
  ];
  const count = (origin) => english.filter((sample) => originOf(sample) === origin).length;
  return {
    wrong,
    languages: Object.keys(byLanguage).length,
    samples: english.length,
    fromRepository: count('repository'),
    fromCourse: count('course'),
    checked: english.filter((sample) => NOTES[sample.note]?.needs).length,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { wrong, languages, samples, fromRepository, fromCourse, checked } = checkSamples();
  for (const line of wrong) console.log(`FAIL ${line}`);
  console.log(
    `${samples} samples in ${languages} languages: ${fromRepository} from the repository, ` +
      `${fromCourse} written for the course, ${checked} of those with a label that a recorded run backs.`,
  );
  if (wrong.length) {
    console.log(`${wrong.length} not ok. verification/README.md says how to check a sample again.`);
    process.exit(1);
  }
}

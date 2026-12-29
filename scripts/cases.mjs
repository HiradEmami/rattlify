// The cases of verification/cases: each is a small project that puts samples of the course in front of the real tools.
//
// A case is a folder with case.json and, under files/, the project as it will be built. Those files don't repeat the
// course's code. They name it, and the text comes from the lessons when the case is run:
//
//   @@SAMPLE first-spec-3@@              the whole sample, exactly as the lesson shows it
//   @@SAMPLE propositions-4 line 3@@     one line of it, or `lines 3-5` for several
//
// So a file that is nothing but one such line is the sample itself, and everything else in a file is context that
// this repository adds, in plain sight. case.json says what the case shows and what each step should do.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../src/shared/site.mjs';
import { sha256 } from './samples.mjs';

export const CASES = path.join(ROOT, 'verification', 'cases');

const MARK = /@@SAMPLE ([\w-]+)(?: lines? (\d+)(?:-(\d+))?)?@@/g;

export const caseNames = () =>
  fs.existsSync(CASES)
    ? fs
        .readdirSync(CASES, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(CASES, entry.name, 'case.json')))
        .map((entry) => entry.name)
        .sort()
    : [];

// Every file below a folder, as paths with forward slashes, in a fixed order
function filesBelow(folder, prefix = '') {
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : 1))
    .flatMap((entry) =>
      entry.isDirectory()
        ? filesBelow(path.join(folder, entry.name), `${prefix}${entry.name}/`)
        : [`${prefix}${entry.name}`],
    );
}

const readText = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

// { name, about, establishes, steps, replace, copy, source, files: [{ path, template }] }
export function readCase(name) {
  const folder = path.join(CASES, name);
  const description = JSON.parse(readText(path.join(folder, 'case.json')));
  const files = filesBelow(path.join(folder, 'files')).map((file) => ({
    path: file,
    template: readText(path.join(folder, 'files', file)),
  }));
  return { name, ...description, files };
}

// One hash for all that a case is made of. A result counts only for the definition that it was run with.
export function definitionOf(name) {
  const folder = path.join(CASES, name);
  const parts = ['case.json', ...filesBelow(path.join(folder, 'files')).map((file) => `files/${file}`)];
  return sha256(parts.map((file) => `${file}\n${sha256(readText(path.join(folder, file)))}\n`).join(''));
}

// The samples that a template names, each with the lines that it takes: [{ id, first, last }]. No lines means all.
export const marksIn = (template) =>
  [...template.matchAll(MARK)].map(([, id, first, last]) => ({
    id,
    first: first ? Number(first) : undefined,
    last: last ? Number(last) : first ? Number(first) : undefined,
  }));

// The template with the lessons' code in place of its marks. samples: by id. replace: for one sample, texts to change
// in it, such as a path that every reader has to change too: { 'new-project-2': { '/home/you/rattle': '/src/rattle' } }
export function fill(template, samples, replace = {}) {
  return template.replace(MARK, (mark, id, first, last) => {
    const sample = samples.get(id);
    if (!sample) throw new Error(`${mark}: no lesson has this sample`);
    let lines = sample.code.split('\n');
    if (first) {
      const from = Number(first);
      const to = Number(last ?? first);
      if (from < 1 || to > lines.length || from > to) throw new Error(`${mark}: the sample has ${lines.length} lines`);
      lines = lines.slice(from - 1, to);
    }
    let text = lines.join('\n');
    for (const [before, after] of Object.entries(replace[id] ?? {})) {
      if (!text.includes(before)) throw new Error(`${mark}: the sample doesn't contain ${before}`);
      text = text.replaceAll(before, after);
    }
    return text;
  });
}

// What a file of a case is made of: 'sample' if it is one whole sample and nothing else, 'context' if this repository
// wrote all of it, and 'mixed' if it puts a sample, or lines of one, inside text of its own.
export const madeOf = (template) =>
  isWholeSample(template) ? 'sample' : marksIn(template).length ? 'mixed' : 'context';

// What a case may say about a sample only if a file of the case is that sample and nothing else. A sample that
// stands inside text of this repository can only be "… in context".
const WHOLE = ['runs as Rust', 'refused by Rust', 'proved', 'refused', 'checked by AnTT', 'built'];

// What a case may say about an excerpt of Rattle's repository. Such a case has no files. It names as its source the
// crate or the test that the excerpt is cut from, and its steps run there, in Rattle's repository as it stands at
// the commit of the course. verify:provenance is what ties the excerpt to that file.
export const OWN = [
  'proved in its own crate',
  'proved and run in its own program',
  'printed by its own program',
  'printed by the compiler in its own test',
];

// What is wrong with a case before it is run: a sample that it claims and doesn't show in full, and the like
export function mistakesIn({ name, about, establishes = {}, steps = [], files, source }, samples) {
  const wrong = [];
  if (source)
    return [
      ...mistakesInOwn({ name, establishes, steps, files, source }, samples),
      ...mistakesInSteps(name, about, steps),
    ];
  const shown = new Map(); // sample → the numbers of its lines that the case takes
  const whole = new Set(); // the samples that are a file of their own
  const texts = [
    ...files.map((file) => ({ where: `${name}/${file.path}`, template: file.template, isFile: true })),
    ...steps
      .filter((step) => 'stdout' in step)
      .map((step) => ({ where: `${name}: ${step.tool}`, template: step.stdout })),
  ];
  for (const { where, template, isFile } of texts) {
    for (const { id, first, last } of marksIn(template)) {
      const sample = samples.get(id);
      if (!sample) {
        wrong.push(`${where}: no lesson has the sample ${id}`);
        continue;
      }
      const count = sample.code.split('\n').length;
      const taken = shown.get(id) ?? new Set();
      for (let line = first ?? 1; line <= (last ?? count); line++) taken.add(line);
      shown.set(id, taken);
      if (isFile && isWholeSample(template)) whole.add(id);
    }
  }
  for (const [id, what] of Object.entries(establishes)) {
    const sample = samples.get(id);
    if (!sample) {
      wrong.push(`${name}: says something about ${id}, and no lesson has that sample`);
      continue;
    }
    const taken = shown.get(id) ?? new Set();
    const missing = sample.code
      .split('\n')
      .map((text, i) => (text.trim() && !taken.has(i + 1) ? i + 1 : 0))
      .filter(Boolean);
    if (missing.length)
      wrong.push(`${name}: says something about ${id}, but leaves out its line ${missing.join(', ')}`);
    if (WHOLE.includes(what) && !whole.has(id))
      wrong.push(`${name}: says "${what}" about ${id}, but no file is that sample alone. Say "${what} in context".`);
  }
  for (const id of shown.keys())
    if (!(id in establishes)) wrong.push(`${name}: uses ${id} and doesn't say what the case shows about it`);
  for (const [id, what] of Object.entries(establishes))
    if (OWN.includes(what))
      wrong.push(`${name}: says "${what}" about ${id}, and names no source in Rattle's repository`);
  return [...wrong, ...mistakesInSteps(name, about, steps)];
}

// A case about a crate or a test of Rattle's own: what it says, it says about excerpts of those very files
function mistakesInOwn({ name, establishes, steps, files, source }, samples) {
  const wrong = [];
  if (!Array.isArray(source) || !source.length || source.some((it) => !/^[\w.-]+(\/[\w.-]+)*\/?$/.test(it)))
    wrong.push(`${name}: its source is a list of files or folders of Rattle's repository`);
  if (files.length)
    wrong.push(`${name}: is about files of Rattle's repository as they stand, so it has none of its own`);
  if (!Object.keys(establishes).length) wrong.push(`${name}: names a source and says nothing about an excerpt of it`);
  for (const [id, what] of Object.entries(establishes)) {
    const sample = samples.get(id);
    if (!sample) wrong.push(`${name}: says something about ${id}, and no lesson has that sample`);
    else if (![source].flat().some((it) => sample.from?.startsWith(it)))
      wrong.push(`${name}: says something about ${id}, which is not cut from ${[source].flat().join(' or ')}`);
    if (!OWN.includes(what))
      wrong.push(`${name}: says "${what}" about ${id}. Of an excerpt, a case can say: ${OWN.join(', ')}`);
  }
  if (steps.some((step) => step.tool !== 'bazel'))
    wrong.push(`${name}: a case in Rattle's repository has steps of bazel only`);
  return wrong;
}

function mistakesInSteps(name, about, steps) {
  const wrong = [];
  if (!about) wrong.push(`${name}: doesn't say what it is about`);
  if (!steps.length) wrong.push(`${name}: has no steps`);
  for (const step of steps) {
    if (!step.check || !step.tool || !['pass', 'fail'].includes(step.expect))
      wrong.push(`${name}: a step needs check, tool and expect, which is pass or fail`);
    // An error that was wanted has to be that error, and no other
    if (step.expect === 'fail' && !step.says?.length)
      wrong.push(`${name}: a step that should fail has to name what the tool says`);
  }
  return wrong;
}

// Is a file nothing but one whole sample? Then that sample stands in the case exactly as the lesson shows it.
export const isWholeSample = (template) => /^@@SAMPLE [\w-]+@@\n?$/.test(template);

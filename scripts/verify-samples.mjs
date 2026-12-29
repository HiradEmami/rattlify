// Puts the course's code in front of the real tools: npm run verify:samples, or only some cases: … -- rust-grade
//
// It runs every case of verification/cases with the lessons' own text, and writes what happened to
// verification/results.json and verification/REPORT.md. It runs on x86-64 Linux, where Rattle runs, and needs
//
//   RATTLE_HOME   a clone of https://github.com/anthropics/rattle at the commit that the course names, in which
//                 ./bootstrap.sh has built the compiler (rattle/build/rattle). verification/README.md shows how.
//   bazel         Bazelisk, under that name, as Rattle's README asks
//   rustc         ordinary Rust, for the samples of the Rust lessons
//
// RUSTC, BAZEL and ANTT name another program than the one that is found by itself. The projects are written to and
// built in RATTLIFY_VERIFY_WORK, by default a folder in the system's place for temporary files.
//
// A case that needs a tool that isn't there stops the run, and nothing is written. It never counts as passed.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { REPOSITORY, VERSION } from '../src/learn/build.mjs';
import { ROOT } from '../src/shared/site.mjs';
import { caseNames, definitionOf, fill, madeOf, marksIn, mistakesIn, readCase } from './cases.mjs';
import { writeFormatted } from './formatted.mjs';
import { reportOf } from './report-samples.mjs';
import { samplesOf } from './samples.mjs';

const FOLDER = path.join(ROOT, 'verification');
const RESULTS = path.join(FOLDER, 'results.json');
const REPORT = path.join(FOLDER, 'REPORT.md');
const HOME = process.env.RATTLE_HOME && path.resolve(process.env.RATTLE_HOME);
// With RATTLIFY_VERIFY_INSIDE the cases are packages of Rattle's own module, in a folder there that Git doesn't
// track. Then Bazel builds them with Rattle's own settings, as it builds Rattle's tests.
const INSIDE = process.env.RATTLIFY_VERIFY_INSIDE ? 'rattlify-verify' : '';
if (INSIDE && !HOME) throw new Error('RATTLIFY_VERIFY_INSIDE needs RATTLE_HOME.');
const WORK = INSIDE
  ? path.join(HOME, 'rattle', INSIDE)
  : path.resolve(process.env.RATTLIFY_VERIFY_WORK || path.join(os.tmpdir(), 'rattlify-verify'));

const fail = (message) => {
  console.error(message);
  process.exit(2);
};
const digest = (file) => createHash('sha256').update(fs.readFileSync(file)).digest('hex');

// ---------- the tools ----------

function rattleHome() {
  if (!HOME) fail('RATTLE_HOME is not set. It names a clone of Rattle with a bootstrapped compiler.');
  let head = '';
  try {
    head = execFileSync('git', ['-C', HOME, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    fail(`${HOME} is not a Git clone, so nothing says which version of Rattle it is.`);
  }
  if (head !== VERSION) fail(`RATTLE_HOME is at ${head}, and the course is about ${VERSION}.`);
  const changed = execFileSync('git', ['-C', HOME, 'status', '--porcelain', '--untracked-files=no'], {
    encoding: 'utf8',
  });
  if (changed.trim()) fail(`RATTLE_HOME has edited files, so it is not that version:\n${changed}`);
  return HOME;
}

// A project for Bazel finds Rattle through two files at its top, as the lesson "A new project" describes. The cases
// with a BUILD.bazel are packages of one such project, so that the logic and the library are checked once for all.
function bazelProject() {
  const rattle = path.join(rattleHome(), 'rattle');
  if (INSIDE) return;
  fs.writeFileSync(
    path.join(WORK, 'MODULE.bazel'),
    `bazel_dep(name = "rattle")\nlocal_path_override(module_name = "rattle", path = ${JSON.stringify(rattle)})\n`,
  );
  fs.copyFileSync(path.join(rattle, '.bazelversion'), path.join(WORK, '.bazelversion'));
}

// Each tool: the program to start, and what the results say about it
const TOOLS = {
  rustc: () => {
    const program = process.env.RUSTC || 'rustc';
    const version = spawnSync(program, ['--version'], { encoding: 'utf8' });
    if (version.status !== 0) fail('rustc is not there. Install Rust, or set RUSTC.');
    return { program, says: version.stdout.trim() };
  },
  rattle: () => {
    const program = path.join(rattleHome(), 'rattle', 'build', 'rattle');
    if (!fs.existsSync(program))
      fail(`${program} is not there. Run ./bootstrap.sh in ${path.dirname(path.dirname(program))}.`);
    return { program, says: `sha256 ${digest(program)}` };
  },
  antt: () => {
    const program = process.env.ANTT || path.join(rattleHome(), 'rattle', 'build', 'cargo', 'release', 'antt');
    if (!fs.existsSync(program)) fail(`${program} is not there. The bootstrap builds it first.`);
    return { program, says: `sha256 ${digest(program)}` };
  },
  bazel: () => {
    tool('rattle'); // Rattle's rules run the bootstrapped compiler
    bazelProject();
    const program = process.env.BAZEL || 'bazel';
    const version = spawnSync(program, ['--version'], { encoding: 'utf8', cwd: WORK });
    if (version.status !== 0) fail('bazel is not there. Install Bazelisk under that name, or set BAZEL.');
    return { program, says: version.stdout.trim() };
  },
};
const found = new Map();
function tool(name) {
  if (!TOOLS[name])
    fail(
      `No step can use ${name}. The tools are ${Object.keys(TOOLS).join(', ')}, or a program of the case as ./name.`,
    );
  if (!found.has(name)) found.set(name, TOOLS[name]());
  return found.get(name);
}

// ---------- one case ----------

// What a case's words stand for: {rattle} is the folder rattle/ of RATTLE_HOME, and {antt} the folder antt/ beside it
const placed = (text) =>
  text
    .replaceAll('{rattle}', () => path.join(rattleHome(), 'rattle'))
    .replaceAll('{antt}', () => path.join(rattleHome(), 'antt'));

// The output without what differs from one machine or one run to the next
function tidy(text, folder) {
  let tidied = text
    .replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')
    .replaceAll(folder, '.')
    .replaceAll(WORK, '$WORK');
  if (HOME) tidied = tidied.replaceAll(HOME, '$RATTLE_HOME');
  return tidied.replace(/[^\s"'=:]*\/_bazel_[^/\s]+\/[0-9a-f]{32}/g, '$BAZEL').replaceAll(os.homedir(), '~');
}

function runStep(step, folder, samples, replace) {
  const own = step.tool.startsWith('./');
  const program = own ? path.join(folder, step.tool) : tool(step.tool).program;
  // A case names its targets from the top of its project. Inside Rattle's module that top is one folder further down.
  const below = (arg) =>
    INSIDE && step.tool === 'bazel' && arg.startsWith('//') ? `//${INSIDE}/${arg.slice(2)}` : arg;
  const ownProject = fs.existsSync(path.join(folder, 'MODULE.bazel'));
  const args = (step.args ?? []).map(placed).map((arg) => (ownProject ? arg : below(arg)));
  const run = spawnSync(program, args, { cwd: folder, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  if (run.error) fail(`${step.tool} could not be started: ${run.error.message}`);
  const output = tidy(`${run.stdout}\n${run.stderr}`, folder);
  fs.appendFileSync(
    path.join(folder, 'steps.log'),
    `$ ${step.tool} ${args.join(' ')}\nexit ${run.status}\n${output}\n\n`,
  );

  const outcome = run.status === 0 ? 'pass' : 'fail';
  const wrong = [];
  if (outcome !== step.expect)
    wrong.push(`it should ${step.expect}, and it ${outcome === 'pass' ? 'passed' : 'failed'}`);
  if ('stdout' in step) {
    const wanted = fill(step.stdout, samples, replace);
    if (run.stdout !== wanted)
      wrong.push(`it printed ${JSON.stringify(tidy(run.stdout, folder))} in place of ${JSON.stringify(wanted)}`);
  }
  const lines = output.split('\n');
  const said = [];
  for (const pattern of step.says ?? []) {
    const line = lines.find((text) => new RegExp(pattern).test(text));
    if (line === undefined) wrong.push(`nothing it said matches /${pattern}/`);
    else said.push(line.trim());
  }
  for (const pattern of step.never ?? []) {
    const line = lines.find((text) => new RegExp(pattern).test(text));
    if (line !== undefined) wrong.push(`it said "${line.trim()}", which matches /${pattern}/`);
  }
  return {
    check: step.check,
    command: [step.tool, ...(step.args ?? [])].join(' '),
    expected: step.expect,
    outcome,
    ...(said.length ? { said } : {}),
    result: wrong.length ? 'fail' : 'pass',
    ...(wrong.length ? { wrong } : {}),
  };
}

function runCase(name, samples) {
  const definition = readCase(name);
  const mistakes = mistakesIn(definition, samples);
  if (mistakes.length) fail(mistakes.join('\n'));

  const folder = path.join(WORK, name);
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(folder, { recursive: true });
  for (const file of definition.files) {
    const target = path.join(folder, file.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, placed(fill(file.template, samples, definition.replace)));
  }
  // A file that the reader is told to copy, such as Rattle's .bazelversion
  for (const [to, from] of Object.entries(definition.copy ?? {})) fs.copyFileSync(placed(from), path.join(folder, to));

  const steps = [];
  for (const step of definition.steps) {
    const done = runStep(step, folder, samples, definition.replace);
    steps.push(done);
    if (done.result !== 'pass') break; // what comes after it would say nothing
  }
  const result =
    steps.length === definition.steps.length && steps.every((step) => step.result === 'pass') ? 'pass' : 'fail';
  console.log(`${result === 'pass' ? 'ok  ' : 'FAIL'}  ${name}`);
  for (const step of steps) for (const line of step.wrong ?? []) console.log(`      ${step.command}: ${line}`);

  const used = [...definition.files.map((file) => file.template), ...definition.steps.map((step) => step.stdout ?? '')]
    .flatMap(marksIn)
    .map(({ id }) => id);
  return {
    case: name,
    about: definition.about,
    definition: definitionOf(name),
    samples: Object.fromEntries([...new Set(used)].sort().map((id) => [id, samples.get(id).sha256])),
    establishes: definition.establishes,
    files: [
      ...definition.files.map((file) => ({
        path: file.path,
        madeOf: madeOf(file.template),
        samples: [...new Set(marksIn(file.template).map(({ id }) => id))],
      })),
      ...Object.entries(definition.copy ?? {}).map(([to, from]) => ({ path: to, madeOf: 'copy', of: from })),
    ],
    ...(definition.replace ? { replace: definition.replace } : {}),
    steps,
    result,
  };
}

// ---------- the start ----------

const samples = new Map(samplesOf('en').map((sample) => [sample.id, sample]));
const all = caseNames();
const asked = process.argv.slice(2);
const unknown = asked.filter((name) => !all.includes(name));
if (unknown.length) fail(`There is no case called ${unknown.join(' or ')}. The cases are ${all.join(', ')}.`);

fs.mkdirSync(WORK, { recursive: true });
const ran = (asked.length ? asked : all).map((name) => runCase(name, samples));

// A run of some cases replaces just those, if the rest was made with the same tools
const before = fs.existsSync(RESULTS) ? JSON.parse(fs.readFileSync(RESULTS, 'utf8')) : undefined;
const tools = Object.fromEntries([...found].map(([name, { says }]) => [name, says]));
let cases = ran;
if (asked.length && before) {
  if (before.revision !== VERSION) fail('The other results are about another version of Rattle. Run all cases.');
  for (const [name, says] of Object.entries(tools))
    if (before.tools[name] && before.tools[name] !== says)
      fail(`${name} is ${says}, and the other results were made with ${before.tools[name]}. Run all cases.`);
  for (const [name, says] of Object.entries(before.tools)) tools[name] ??= says;
  cases = [...before.cases.filter((old) => !asked.includes(old.case) && all.includes(old.case)), ...ran];
}
cases.sort((a, b) => (a.case < b.case ? -1 : 1));

const results = {
  repository: REPOSITORY,
  revision: VERSION,
  tools: Object.fromEntries(Object.entries(tools).sort()),
  cases,
};

// Nothing of this machine belongs in a file that is published
const text = JSON.stringify(results);
const { username } = os.userInfo();
for (const own of [os.homedir(), WORK, HOME, username.length > 2 ? username : undefined])
  if (own && text.includes(own))
    fail(`The results would contain "${own}", which is of this machine. Nothing was written.`);

await writeFormatted(RESULTS, results);
await writeFormatted(REPORT, reportOf(results, [...samples.values()]));

const failed = ran.filter((run) => run.result !== 'pass');
console.log(`\n${ran.length - failed.length} of ${ran.length} cases passed. The logs are in ${WORK}.`);
process.exitCode = failed.length ? 1 : 0;

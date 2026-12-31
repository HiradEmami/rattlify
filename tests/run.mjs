// Runs the tests: npm test starts all of them, npm test -- game site only these two.
// Every file tests/<name>.mjs is a test of its own, so a new one needs no entry in a list.
//
// Two lines near the top of a test file can say how it wants to run:
//   // parts: hands keys rules    start it three times: node tests/game.mjs hands, then keys, then rules.
//                                 Several parts can run at the same time, so that is quicker.
//   // alone                      nothing else may run next to it. Real-time play and speed checks also run alone.
//
// A test prints "game hands: 120 ok, 0 not ok" at the end, and a line with FAIL for everything that is wrong.
// tests/lib/browser.mjs and tests/lib/counter.mjs do that.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT, SITE } from '../src/shared/site.mjs';

const FOLDER = path.join(ROOT, 'tests');
const AT_THE_SAME_TIME = Math.min(4, os.availableParallelism());

// ---------- which tests are there? ----------

const sources = new Map(
  fs
    .readdirSync(FOLDER)
    .filter((file) => file.endsWith('.mjs') && file !== 'run.mjs')
    .map((file) => [path.basename(file, '.mjs'), fs.readFileSync(path.join(FOLDER, file), 'utf8')]),
);
// Helpers live in lib/ so importing a test never removes it from the suite.
const names = [...sources.keys()].sort();

// A test needs a browser if it gets one from tests/lib/browser.mjs or scripts/chrome.mjs
const OPENS_BROWSER = /import \{[^}]*\b(test|openChrome)\b[^}]*\} from '[^']*\/(browser|chrome)\.mjs'/;

// Everything that has to be started: { title, file, args, quick, alone }
function jobsOf(name) {
  const source = sources.get(name);
  const parts = source
    .match(/^\/\/ parts: *(.+)$/m)?.[1]
    .trim()
    .split(/\s+/) ?? [''];
  return parts.map((part) => ({
    title: `${name} ${part}`.trim(),
    file: path.join(FOLDER, `${name}.mjs`),
    args: part ? [part] : [],
    quick: !OPENS_BROWSER.test(source),
    alone: /^\/\/ alone\b/m.test(source) || name === 'speed' || part === 'speed' || part === 'hands',
  }));
}

// ---------- running them ----------

// Starts one test and waits for its end
function run({ title, file, args }) {
  return new Promise((done) => {
    const begin = performance.now();
    let output = '';
    const child = spawn(process.execPath, [file, ...args], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const stream of [child.stdout, child.stderr]) {
      stream.setEncoding('utf8');
      stream.on('data', (text) => {
        output += text;
      });
    }
    child.on('error', (error) => {
      output += error.message;
    });
    child.on('close', (exitCode) => {
      const result = output.match(/^.*: (\d+) ok, (\d+) not ok\s*$/m);
      const good = Number(result?.[1] ?? 0);
      const bad = Number(result?.[2] ?? 0);
      // without a result it broke off, and without a single check it didn't test anything
      const passed = exitCode === 0 && bad === 0 && good > 0;
      done({ title, output, good, bad, passed, finished: !!result, seconds: (performance.now() - begin) / 1000 });
    });
  });
}

function report({ title, good, bad, passed, finished, seconds, output }) {
  const mark = passed ? 'ok  ' : 'FAIL';
  const numbers = finished ? `${good} ok${bad ? `, ${bad} not ok` : ''}` : 'broke off';
  console.log(`${mark}  ${title.padEnd(widest)}  ${numbers.padEnd(22)}  ${seconds.toFixed(0)} s`);
  if (!passed) console.log(output.trim().split('\n').slice(0, 3).join('\n').slice(0, 1200));
}

// Some at a time. As soon as one is done, the next one starts
async function runAll(jobs, atTheSameTime) {
  // Start the full screen sweeps early so they don't leave the other workers idle.
  const priority = ({ title }) => {
    if (title.endsWith('-screens')) return 2;
    return / (screens|sizes|list|keys|windows)$/.test(title) || /^start (first|old)$/.test(title) ? 1 : 0;
  };
  const waiting = [...jobs].sort((a, b) => priority(b) - priority(a));
  const worker = async () => {
    while (waiting.length) {
      const result = await run(waiting.shift());
      report(result);
      results.push(result);
    }
  };
  await Promise.all(Array.from({ length: atTheSameTime }, worker));
}

// ---------- the start ----------

const asked = process.argv.slice(2);
const unknown = asked.filter((name) => !names.includes(name));
if (unknown.length) {
  console.error(`There is no test called ${unknown.join(' or ')}. The tests are ${names.join(', ')}.`);
  process.exit(1);
}
if (!fs.existsSync(path.join(SITE, 'index.html'))) {
  console.error('The tests look at the built pages, and they are not there yet: npm run build');
  process.exit(1);
}

const jobs = names.filter((name) => !asked.length || asked.includes(name)).flatMap(jobsOf);
const widest = Math.max(...jobs.map(({ title }) => title.length));
const results = [];
const begin = performance.now();

await runAll(
  jobs.filter((job) => job.quick && !job.alone),
  AT_THE_SAME_TIME,
);
await runAll(
  jobs.filter((job) => !job.quick && !job.alone),
  AT_THE_SAME_TIME,
);
// what measures time needs the computer for itself
await runAll(
  jobs.filter((job) => job.alone),
  1,
);

const failed = results.filter((result) => !result.passed);
for (const { title, output } of failed) console.log(`\n---------- ${title} ----------\n${output.trim()}`);

const sum = (key) => results.reduce((total, result) => total + result[key], 0);
const minutes = ((performance.now() - begin) / 60000).toFixed(1);
console.log(`\n${sum('good')} ok, ${sum('bad')} not ok, in ${minutes} minutes`);
if (failed.length) console.log(`Failed: ${failed.map(({ title }) => title).join(', ')}`);
process.exitCode = failed.length ? 1 : 0;

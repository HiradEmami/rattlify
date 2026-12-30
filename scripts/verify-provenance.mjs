// Compares every sample that says "From the repository" with the file it names, in Rattle's repository at the version
// that the course is about: npm run verify:provenance
//
// It needs that version of the files. Point RATTLE_SRC at a clone of https://github.com/anthropics/rattle, and the files
// are read from its Git history at exactly that commit, whatever the folder holds now. Without RATTLE_SRC they are
// downloaded from GitHub.
//
// The result is verification/provenance.json: for each sample the file, the lines, and whether the sample is that text
// word for word or leaves lines out. npm run check:samples then notices when a lesson's code no longer matches it.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { REPOSITORY, VERSION } from '../src/learn/build.mjs';
import { ROOT } from '../src/shared/site.mjs';
import { writeFormatted } from './formatted.mjs';
import { samplesOf } from './samples.mjs';

export const PROVENANCE = path.join(ROOT, 'verification', 'provenance.json');

// A line that stands for lines that were left out: "// …", "-- …", "# …" or just "…"
const LEFT_OUT = /^\s*(?:\/\/|--|#)?\s*…\s*$/;

// Git's name for a file's content, so that anyone can compare it with `git ls-tree` or GitHub
const blobOf = (bytes) => createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');

function fromClone(clone, file) {
  return execFileSync('git', ['-C', clone, 'show', `${VERSION}:${file}`], { maxBuffer: 64 * 1024 * 1024 });
}

async function fromGitHub(file) {
  const address = `${REPOSITORY.replace('github.com', 'raw.githubusercontent.com')}/${VERSION}/${file}`;
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address} gave ${answer.status}`);
  return Buffer.from(await answer.arrayBuffer());
}

// Where the lines of `part` stand in `text` as one block: [first, last], counted from 1. Nothing if they don't.
function placeOf(part, text, after = 0) {
  const at = text.indexOf(part, after);
  if (at < 0) return;
  // a block starts at the beginning of a line and ends at the end of one
  const startsLine = at === 0 || text[at - 1] === '\n';
  const endsLine = at + part.length === text.length || text[at + part.length] === '\n';
  if (!startsLine || !endsLine) return placeOf(part, text, at + 1);
  const first = text.slice(0, at).split('\n').length;
  return { first, last: first + part.split('\n').length - 1, end: at + part.length };
}

// How a sample's code stands in the upstream text: { match: 'verbatim' | 'abridged', lines: ['5-10', …] }.
// Abridged means that every part between two "…" lines is there word for word, in the same order.
export function excerptOf(code, upstream) {
  const whole = placeOf(code, upstream);
  if (whole) return { match: 'verbatim', lines: [`${whole.first}-${whole.last}`] };

  const parts = [[]];
  for (const line of code.split('\n')) LEFT_OUT.test(line) ? parts.push([]) : parts.at(-1).push(line);
  if (parts.length < 2) return;
  const lines = [];
  let after = 0;
  for (const part of parts.filter((part) => part.length)) {
    const place = placeOf(part.join('\n'), upstream, after);
    if (!place) return;
    lines.push(`${place.first}-${place.last}`);
    after = place.end;
  }
  return lines.length ? { match: 'abridged', lines } : undefined;
}

// Everything that the samples with from="…" say about where they come from, and what is wrong with it
export async function provenanceOf(samples, read) {
  const excerpts = [];
  const wrong = [];
  const files = new Map();
  for (const { id, from, sha256, code } of samples.filter((sample) => sample.from)) {
    if (!files.has(from)) {
      try {
        files.set(from, await read(from));
      } catch (error) {
        files.set(from, error);
      }
    }
    const bytes = files.get(from);
    if (bytes instanceof Error) {
      wrong.push(`${id}: ${from} can't be read at ${VERSION.slice(0, 12)}: ${bytes.message.split('\n')[0]}`);
      continue;
    }
    const found = excerptOf(code, bytes.toString('utf8').replace(/\r\n/g, '\n'));
    if (!found) wrong.push(`${id}: its code doesn't stand in ${from} as it is shown`);
    else excerpts.push({ sample: id, sha256, path: from, blob: blobOf(bytes), ...found });
  }
  return { excerpts, wrong };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const clone = process.env.RATTLE_SRC;
  const read = clone ? (file) => fromClone(clone, file) : fromGitHub;
  const { excerpts, wrong } = await provenanceOf(samplesOf('en'), read);
  for (const line of wrong) console.log(`FAIL ${line}`);
  if (wrong.length) {
    console.log(`${wrong.length} of ${excerpts.length + wrong.length} samples don't match. Nothing was written.`);
    process.exit(1);
  }
  await writeFormatted(PROVENANCE, { repository: REPOSITORY, revision: VERSION, excerpts });
  const abridged = excerpts.filter(({ match }) => match === 'abridged').length;
  console.log(
    `${excerpts.length} samples stand in the repository at ${VERSION.slice(0, 12)}: ` +
      `${excerpts.length - abridged} word for word, ${abridged} with lines left out. ` +
      `Read from ${clone ? 'the clone in RATTLE_SRC' : 'GitHub'}.`,
  );
}

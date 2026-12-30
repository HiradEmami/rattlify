// The code samples of the course, as a reader sees them. Every <pre> of a lesson is one sample: its text without colours
// and entities, and the label that says where it comes from.
//
// The checks in scripts/check-samples.mjs and the compiler runs in verification/ read the lessons through this file. So
// what gets checked is the text on the page, and never a copy of it that somebody could forget to update.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { withoutTags } from '../src/learn/code-look.mjs';
import { SECTIONS } from '../src/learn/sections.mjs';
import { ROOT } from '../src/shared/site.mjs';

const LESSONS = path.join(ROOT, 'src', 'learn', 'lessons');

export const sha256 = (text) => createHash('sha256').update(text, 'utf8').digest('hex');

// The lessons in the order of the course
export const lessonIds = () => Object.values(SECTIONS).flatMap((lessons) => Object.keys(lessons));

// The languages that have lessons of their own
export const courseLanguages = () => fs.readdirSync(LESSONS).sort();

const attributesOf = (tag) =>
  Object.fromEntries([...tag.matchAll(/ ([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));

// The samples of one lesson file. The third sample of the lesson first-spec has the id first-spec-3.
// kind is the class of the <pre>, such as rattle, antt or bazel. file, from and note are its other attributes.
export function samplesIn(html, lesson) {
  return [...html.replace(/\r\n/g, '\n').matchAll(/<pre[\s\S]*?<\/pre>/g)].map(([pre], i) => {
    const [, tag, inside] = pre.match(/^(<pre[^>]*>)\n?([\s\S]*?)\n?<\/pre>$/);
    const { class: kind, file, from, note } = attributesOf(tag);
    const code = withoutTags(inside);
    return { id: `${lesson}-${i + 1}`, lesson, kind, file, from, note, code, sha256: sha256(code) };
  });
}

// Every sample of the course in one language. A lesson that nobody has translated is on the page in English, so it is
// taken from there, as the build does.
export function samplesOf(lang) {
  return lessonIds().flatMap((lesson) => {
    const own = path.join(LESSONS, lang, `${lesson}.html`);
    const file = fs.existsSync(own) ? own : path.join(LESSONS, 'en', `${lesson}.html`);
    return samplesIn(fs.readFileSync(file, 'utf8'), lesson);
  });
}

// The same texts, read back from a built page of the course: the inside of every code panel, in order
export const samplesOnPage = (html) =>
  [
    ...html.matchAll(
      /<figure class="code [^"]*"><figcaption>[\s\S]*?<\/figcaption><pre[^>]*><code>([\s\S]*?)<\/code><\/pre><\/figure>/g,
    ),
  ].map(([, code]) => withoutTags(code));

// Where a sample comes from, by its label
//   repository  copied from the Rattle repository, with from="path/of/the/file"
//   course      written for this course, with a note that says how it was checked
//   plain       a terminal command, some output or a picture in text, with no claim about a compiler
export const originOf = ({ from, note }) => (from ? 'repository' : note ? 'course' : 'plain');

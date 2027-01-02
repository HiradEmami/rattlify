import fs from 'node:fs';
import path from 'node:path';
import { ROOT, PAGES, linksFrom, speaks, words, readWords } from '../shared/site.mjs';
import { PSEUDO } from '../shared/pseudo.mjs';
import { sectionsOf } from '../learn/lessons.mjs';
import { buildParts, searchWords } from '../cheatsheet/parts.mjs';
import { library } from '../explorer/library.mjs';
import { exhibits, shareHash } from '../museum/model.js';
import { featured } from '../start/projects.mjs';
import { certificateWords } from '../graduate/course.mjs';

const examples = library().cases;

// Flatten authored markup, keeping words together across inline syntax highlighting.
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const plain = (html) =>
  html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/?(?:p|li|td|th|tr|dt|dd|h[1-6]|pre|br|div|section|figure|figcaption|aside)\b[^>]*>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(
      /&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,
      (_, code) => entities[code] ?? String.fromCodePoint(Number(code.slice(1).replace(/^x/i, '0x'))),
    )
    .replace(/\s+/g, ' ')
    .trim();

const activities = new Set(['game', 'puzzles', 'break', 'daily', 'fix', 'detective', 'duels', 'mutations']);
const references = new Set(['cheatsheet', 'explorer', 'compiler', 'prints']);
const group = (page) =>
  page === 'learn' ? 'lessons' : activities.has(page) ? 'practice' : references.has(page) ? 'reference' : 'explore';
const withoutAnswers = (html) => html.replace(/<(quiz|solution|answer|svg|details)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');

export async function catalog(lang) {
  const { to } = linksFrom('search', lang);
  const records = [],
    pages = {},
    texts = {},
    english = {};
  const add = (page, anchor, title, description, keywords = '', body = '', fallback = false) => {
    const item = {
      page,
      anchor,
      title: plain(title),
      description: plain(description),
      keywords: plain(keywords),
      body: plain(body),
    };
    if (fallback) item.english = true;
    records.push(item);
  };
  for (const page of Object.keys(PAGES)) {
    if (page === 'search' || page === 'start') continue;
    const source = speaks(page, lang) ? lang : 'en';
    const t = (texts[page] = page === 'graduate' ? await certificateWords(source) : await words(page, source));
    const en = (english[page] = await words(page, 'en'));
    pages[page] = {
      title: plain(t.title),
      group: group(page),
      url: to(page),
      english: source === 'en' && lang !== 'en',
    };
    add(page, '', t.title, t.description, [page, en.title].join(' '));
  }
  const project = texts.graduate.project;
  add(
    'graduate',
    'build',
    project.title,
    project.intro,
    'RattleView ' + english.graduate.project.title,
    project.setup + ' ' + project.question,
    pages.graduate.english,
  );
  const local = sectionsOf(texts.learn);
  const originals = sectionsOf(english.learn);
  for (const [s, section] of local.entries()) {
    for (const [j, l] of section.lessons.entries()) {
      const fallback = !(lang in PSEUDO) && !fs.existsSync(path.join(ROOT, 'src/learn/lessons', lang, l.id + '.html'));
      const raw = withoutAnswers(readWords('learn', 'lessons', fallback ? 'en' : lang, l.id + '.html'));
      const goal = raw.match(/<p class="goal">([\s\S]*?)<\/p>/)?.[1] ?? section.about;
      const heads = Array.from(raw.matchAll(/<h[23]>(.*?)<\/h[23]>/gs), (m) => m[1]).join(' ');
      const orig = originals[s].lessons[j];
      add(
        'learn',
        l.id,
        fallback ? orig.title : l.title,
        (fallback ? english.learn : texts.learn).lesson.goal(goal),
        [l.id.replaceAll('-', ' '), section.title, orig.title, heads].join(' '),
        raw,
        fallback,
      );
    }
  }
  const parts = buildParts(texts.cheatsheet, () => ''),
    aliases = searchWords(texts.cheatsheet);
  for (const [id, t] of Object.entries(texts.cheatsheet.parts)) {
    const content = withoutAnswers(parts[id])
      .replace(/<header>[\s\S]*?<\/header>/, ' ')
      .replace(/<button [^>]*class="copy"[^>]*>.*?<\/button>/gs, ' ')
      .replaceAll('</b>', '</b> ');
    const a = aliases[id];
    const first = content.match(/<div><dt>(.*?)<\/dt><dd>(.*?)<\/dd>/s);
    const preview = first ? first[1] + ' · ' + first[2] : content;
    add(
      'cheatsheet',
      id,
      t.title,
      preview,
      [english.cheatsheet.parts[id].title, a.first, a.also, ...a.rows].join(' '),
      content,
    );
  }
  for (const [id, r] of Object.entries(texts.puzzles.script.rounds))
    add('puzzles', id, r.name, r.wish, english.puzzles.script.rounds[id].name);
  for (const [id, r] of Object.entries(texts.break.script.rounds)) {
    for (const page of ['break', 'fix'])
      add(page, id, r.name, r.job, english.break.script.rounds[id].name, r.rules.join(' '));
  }
  for (const [id, r] of Object.entries(texts.detective.script.files))
    add('detective', id, r.name, r.story, english.detective.script.files[id].name);
  for (const [id, r] of Object.entries(texts.cinema.films))
    add('cinema', id, r.title, r.topic, id, r.captions.join(' '));
  for (const [id, r] of Object.entries(texts.world.islands)) add('world', id, r.name, r.goal, id);
  for (const exhibit of exhibits) {
    const t = texts.museum.cases[exhibit.id];
    add(
      'museum',
      shareHash({ id: exhibit.id, value: exhibit.start, fixed: false }).slice(1),
      t.name,
      t.history,
      t.topic + ' ' + t.title,
    );
  }
  for (const { id, about, files, tool } of examples) {
    add(
      'explorer',
      id,
      texts.explorer.names[id] ?? id,
      texts.explorer.summaries?.[id] ?? about,
      [id.replaceAll('-', ' '), tool, english.explorer.names[id] ?? '', ...files.flatMap((f) => f.samples)].join(' '),
    );
    // The files are already plain source. Preserve comparisons, generics and operators.
    records.at(-1).body = files
      .filter((f) => /\.(?:rt|antt|rs|stderr)$/.test(f.path))
      .map((f) => f.path + ' ' + f.code)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const home = await words('start', speaks('start', lang) ? lang : 'en');
  pages.start = {
    title: plain(home.projects.heading),
    group: 'explore',
    url: to('start'),
    english: !speaks('start', lang),
  };
  add(
    'start',
    'projects',
    home.projects.heading,
    home.projects.more,
    'Awesome Rattle GitHub ' + featured.map((r) => r.name + ' ' + r.repo).join(' '),
    featured.map((r) => home.projects[r.key]).join(' '),
  );
  return { pages, records };
}

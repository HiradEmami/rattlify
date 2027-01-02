// The course, learn/index.html: one page with an overview and all lessons. Its script shows one of them at a time.
import fs from 'node:fs';
import path from 'node:path';
import {
  ICON,
  about,
  credit,
  ROOT,
  fonts,
  htmlTag,
  languageMenu,
  languageStyle,
  languages,
  linksFrom,
  olderDark,
  read,
  readWords,
  speaks,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { PSEUDO } from '../shared/pseudo.mjs';
import { signsInCode } from './code-look.mjs';
import { overview, sideList } from './home.mjs';
import { bookDownloads } from '../books/downloads.mjs';
import { lessonArticle, readLesson } from './lesson.mjs';
import { sectionsOf } from './lessons.mjs';

// The version of Rattle that the course is about. Lessons link to its files with href="repo:rattle/docs/GUIDE.md".
export const REPOSITORY = 'https://github.com/anthropics/rattle';
export const VERSION = '3237c1496bb7566637d2bacf51c67d8c984d4e56';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';

// The parts of the script share their functions: in the page they stand in one function, in this order
const SCRIPTS = ['tools', 'looks', 'goals', 'pages', 'quiz', 'copy', 'canyon', 'square', 'start'];

const exists = (lang, id) =>
  lang in PSEUDO || fs.existsSync(path.join(ROOT, 'src', 'learn', 'lessons', lang, `${id}.html`));

// All lessons as HTML. A lesson that nobody has translated yet stands there in English, with a note.
export async function lessonsOf(lang, text, sections) {
  const list = sections.flatMap((section) => section.lessons);
  const english = lang === 'en' ? text : await words('learn', 'en');
  const project = speaks('graduate', lang) && (await words('graduate', lang)).project;
  const attributes = (language) => {
    const { tag = language, dir = 'ltr' } = languages()[language] ?? {};
    return ` lang="${tag}" dir="${dir}"`;
  };
  let questions = 0;
  const questionName = () => `q${++questions}`;

  const articles = list.map((lesson, i) => {
    const translated = exists(lang, lesson.id);
    const file = readWords('learn', 'lessons', translated ? lang : 'en', `${lesson.id}.html`);
    let content;
    try {
      content = readLesson(file, translated ? text : english, questionName);
    } catch (error) {
      throw new Error(`lessons/${translated ? lang : 'en'}/${lesson.id}.html: ${error.message}`);
    }
    const marks = translated ? {} : { foreign: attributes('en'), own: attributes(lang) };
    const byline = credit('learn', lang, lesson.id);
    if (lesson.id === 'next-steps' && project) {
      const url = linksFrom('learn', lang).to('graduate', '#build');
      content.body += `\n<p${marks.own ?? ''}><a href="${url}"><strong>${project.title} · <bdi>RattleView</bdi></strong></a></p>`;
    }
    return lessonArticle({ lesson, before: list[i - 1], after: list[i + 1], content, text, byline, ...marks });
  });
  return articles.join('\n\n');
}

// href="repo:…" is a file of Rattle, href="page:puzzles" another page of this site
function fillLinks(html, lang) {
  const { to } = linksFrom('learn', lang);
  return html
    .replaceAll('href="repo:"', `href="${REPOSITORY}/tree/${VERSION}"`)
    .replaceAll('href="repo:', `href="${REPOSITORY}/blob/${VERSION}/`)
    .replace(/href="page:(\w+)"/g, (_, page) => `href="${to(page)}"`);
}

// The maths signs in the code come from two fonts: ℕ and ℤ from STIX alone, because in Fira Code their double strokes run
// together at this size
function allFonts(html, lang) {
  const signs = signsInCode(html);
  const signFont = (family, text) =>
    `https://fonts.googleapis.com/css2?family=${family}&amp;text=${encodeURIComponent(text)}&amp;display=swap`;
  const addresses = [
    signFont('Fira+Code:wght@500', signs.replace(/[ℕℤ]/g, '')),
    signFont('STIX+Two+Math', signs),
    FONTS,
  ];
  // Every call brings the same two lines that open the connection. Once is enough.
  const lines = addresses.flatMap((address) => fonts(address, lang).split('\n'));
  return [...new Set(lines)].join('\n');
}

function styles(text, lang) {
  const ownFonts = languages()[lang].fonts?.text ?? [];
  const letters = ownFonts.map((name) => `"${name}"`).join(',');
  const forPlain = `--overview:${JSON.stringify(text.bar.overview)}${letters && `;--letters:${letters}`}`;
  const canyon = read('learn', 'style/canyon.css').trim();
  const plain = read('learn', 'style/plain.css').trim();
  return `<style data-look="canyon">
${canyon}
${olderDark(canyon)}
</style>
<style data-look="plain" media="not all">
${plain}
:root{${forPlain}}
</style>
<style>
${read('learn', 'style/code.css').trim()}
${read('shared', 'compiler.css').trim()}
${read('learn', 'style/citation.css').trim()}
${read('books', 'downloads.css').trim()}
</style>`;
}

function script(text) {
  const figures = read('shared', 'canyon.mjs')
    .replace(/^export const startAgain = [\s\S]*?^};\n/m, '') // only for pages that are drawn while building
    .replace(/^export /gm, '');
  const parts = SCRIPTS.map((name) => read('learn', `script/${name}.js`));
  return `<script>
(() => {
${[wordsForScript({ title: text.title, ...text.script }), figures, ...parts].join('\n')}
})();
</script>`;
}

const ICON_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"></svg>'; // script/looks.js draws into it

const bar = ({ bar: words, script }, lessons) => `<header class="bar">
<button type="button" class="menu" aria-expanded="false" aria-controls="lessons">${words.menu}</button>
<a class="brand" href="#home" aria-label="${words.brandSpoken}"><span>${words.brand}</span></a>
<p class="progress"><span data-progress>${words.lessons(lessons)}</span><span class="track" aria-hidden="true"><i></i></span></p>
<button type="button" class="look">${ICON_SVG}<span>${script.plain}</span></button>
<button type="button" class="theme">${ICON_SVG}<span>${script.dark}</span></button>
</header>`;

export default async function build(lang) {
  const text = await words('learn', lang);
  const sections = sectionsOf(text);
  const lessonCount = sections.flatMap((section) => section.lessons).length;
  const lessons = await lessonsOf(lang, text, sections);
  const exercises = lessons.split('<section class="try">').length - 1;

  const main = `<main id="main">
<!-- Course overview -->
${overview({ text, sections, exercises, languageMenu: languageMenu('learn', lang, text.language), byline: credit('learn', lang), books: bookDownloads(lang, text) })}

${lessons}
</main>`;

  const page = `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('learn', lang, text)}
${ICON}
${allFonts(main, lang)}
${styles(text, lang)}${languageStyle(lang)}
<script>
${read('learn', 'script/before-drawing.js').trim()}
</script>
</head>
<body>
<a class="skip" href="#main">${text.bar.skip}</a>
${bar(text, lessonCount)}

<div class="frame">
<nav id="lessons" class="side" aria-label="${text.bar.menu}">
<!-- universal search -->
${sideList(sections)}
</nav>

${main}
</div>
${script(text)}
</body>
</html>
`;
  return fillLinks(page, lang);
}

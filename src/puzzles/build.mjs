// The puzzles: eight rounds with the lazy helper. rounds.js has the puzzles, helper.js the rules, page.js the page.
import { lessons } from '../learn/lessons.mjs';
import { LAZY } from '../shared/figures.mjs';
import {
  ICON,
  about,
  credit,
  fonts,
  htmlTag,
  languageMenu,
  languageStyle,
  linksFrom,
  olderDark,
  read,
  speaks,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { ROUNDS } from './rounds.js';
import { drawScene } from './scene.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500&display=swap';

const css = (file) => read('puzzles', `css/${file}.css`);

// The files become one script, without import and export: a browser loads modules only from a server, and this page
// should also work if somebody opens it straight from a folder.
const script = ['rounds.js', 'helper.js', 'write.js', 'page.js']
  .map((file) => read('puzzles', file))
  .map((code) => code.replace(/^import [^;]+;\n/gm, '').replace(/^export /gm, ''))
  .join('\n');

// The lessons that the puzzles lead to: { ensures: { section: 3, title: '…', href: '…' } }
async function lessonLinks(lang) {
  const all = await lessons(speaks('learn', lang) ? lang : 'en');
  const { to } = linksFrom('puzzles', lang);
  const wanted = new Set(ROUNDS.map((round) => round.lesson).concat('marks')); // marks: at the end
  const links = [...wanted].map((id) => {
    const lesson = all.find((one) => one.id === id);
    if (!lesson) throw new Error(`The course has no lesson ${id}`);
    return [id, { section: lesson.part, title: lesson.title, href: to('learn', '#' + id) }];
  });
  return Object.fromEntries(links);
}

export default async function build(lang) {
  const text = await words('puzzles', lang);
  const challenge = speaks('break', lang) ? await words('break', lang) : null;
  const { end, footer } = text;
  const { to } = linksFrom('puzzles', lang);
  const colours = css('colours');

  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('puzzles', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>
${colours}${olderDark(colours, true)}
${LAZY}
${css('page')}${css('picture')}${css('screens')}</style>${languageStyle(lang)}
<script>
${read('puzzles', 'head.js')}</script>
</head>
<body>
<main>
<div class="top">
<h1>${text.heading}</h1>
<p class="how">${text.how}</p>
<div class="way"><ol class="planks" aria-label="${text.puzzles}"></ol><p class="count"></p></div>
<noscript><p>${text.noScript}</p></noscript>
</div>
<section class="wish" aria-labelledby="name"><h2 id="name" tabindex="-1"></h2><p id="wish"></p></section>
<section class="stage" data-mood="asleep" aria-label="${text.answer}">
<div class="bubble"><p></p></div>
${drawScene()}
<div class="board"></div>
</section>
<form>
<div class="deal"></div>
<fieldset aria-describedby="about"><legend id="ask"></legend><p class="about own" id="about"></p><div class="cards"></div></fieldset>
<div class="dock"><button class="go"></button></div>
</form>
<section class="over"><h2 id="end-name" tabindex="-1">${text.script.end.title}</h2><p>${end.text}</p>
<div class="row"><a class="button first" href="${to('learn')}">${end.course}</a><a class="button" href="${to('bridge')}">${end.bridge}</a><button type="button" class="again">${end.again}</button></div><ol class="recap"></ol></section>
<footer><p class="fair">${footer.fair}</p><p class="others"><a href="${to('game')}">${footer.game}</a> <a href="${to('start')}">${footer.start}</a>${challenge ? ` <a href="${to('break')}">${challenge.title}</a>` : ''}</p>${languageMenu('puzzles', lang, text.language)}</footer>
</main>
<p class="sr" role="status" id="say"></p>
<script>
${wordsForScript(text.script)}
const LESSONS = ${JSON.stringify(await lessonLinks(lang))};

${script}</script>
${credit('puzzles', lang)}
</body>
</html>
`;
}

// Builds the cheat sheet. The code is in data/parts.mjs, the words are in text/<language>.mjs.
import { lessons } from '../learn/lessons.mjs';
import { inLanguage, smallPicture, smallSheet } from '../prints/files.mjs';
import { butte, cloud, sun, walker } from '../shared/figures.mjs';
import * as site from '../shared/site.mjs';
import { pdfFile } from './files.mjs';
import { buildGroups, buildList, buildParts, lessonsUsed, searchWords } from './parts.mjs';

const RATTLE = 'https://github.com/anthropics/rattle';
const LICENSE = `${RATTLE}/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/LICENSE`;

const SCRIPTS = ['helpers.js', 'search.js', 'list.js', 'copy.js', 'paper.js'];
const readAll = (files) => files.map((file) => site.read('cheatsheet', file)).join('\n');

/* Fonts */

const googleFont = (family) => `https://fonts.googleapis.com/css2?family=${family}&display=swap`;
const laterStylesheet = (href) =>
  `<link rel="stylesheet" media="print" onload="this.media='all'" href="${href}">\n<noscript><link rel="stylesheet" href="${href}"></noscript>`;

// Google leaves signs such as ≡ out of the usual files, so they are asked for one by one. Only what stands in code
// counts, and no letters of real languages: a comment in Japanese comes in another font.
function signFonts(html) {
  const code = [...html.matchAll(/<(code|b)\b[^>]*>(.*?)<\/\1>/gs)]
    .map((match) => match[2].replace(/<[^>]+>/g, ''))
    .join('');
  const isSign = (letter) => letter === 'λ' || (letter.codePointAt(0) > 0x2100 && /\p{Script=Common}/u.test(letter));
  const signs = [...new Set(code)].filter(isSign).sort().join('');
  // ℕ and ℤ come from STIX alone: in Fira Code their double strokes run together
  return [
    googleFont(`Fira+Code:wght@500&text=${encodeURIComponent(signs.replace(/[ℕℤ]/g, ''))}`),
    googleFont(`STIX+Two+Math&text=${encodeURIComponent(signs)}`),
  ];
}

/* Pictures */

const HOUSE =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.500 11 12 4l8.500 7M6 9.500V20h12V9.500"/></svg>';

// Two posts and a rope between them
const ROPE =
  '<svg viewBox="0 0 480 260" preserveAspectRatio="none" aria-hidden="true"><g class="posts" stroke-linecap="round"><path d="M14 256V16M466 256V16" stroke="#8a5220" stroke-width="13"/><path d="M17.500 256V20M469.500 256V20" stroke="#6b3b14" stroke-width="4"/></g><path class="rope" d="M14 36Q240 88 466 36" fill="none" stroke="#7a4a1e" stroke-width="3" vector-effect="non-scaling-stroke"/><g class="posts" stroke="#ffe9b0" stroke-width="6" stroke-linecap="round"><path d="M6 36h16M458 36h16"/></g></svg>';

function canyon() {
  const back = (x, width, height) => butte(x, width, height, 4, 'var(--far)', 'var(--mid)');
  const ground = '<path d="M-3000 0H400V40H-3000z" fill="var(--near)"/>';
  const figure = `<g transform="translate(-30 6) scale(1.75)">${walker('ra')}</g>`;
  const picture = [
    sun(-128, -84, 24),
    `<g class="cloud">${cloud(-262, -112, 1)}</g>`,
    back(-250, 170, 78),
    back(-60, 200, 104),
    back(-470, 190, 60),
    butte(-150, 84, 30, 4, 'var(--mid)', 'var(--near)'),
    ground,
    figure,
  ].join('');
  const short = picture.replace(/(\d+\.\d{2})\d+/g, '$1').replace(/\n\s*/g, '');
  return `<svg class="scene" viewBox="-300 -150 340 160" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${short}</svg>`;
}

/* The page */

async function checkLessons(lang) {
  const known = (await lessons(lang)).map((lesson) => lesson.id);
  const wrong = lessonsUsed().filter((id) => !known.includes(id));
  if (wrong.length) throw new Error(`The cheat sheet links to lessons that don't exist: ${wrong.join(', ')}`);
}

export default async function build(lang) {
  await checkLessons(lang);
  const text = await site.words('cheatsheet', lang);
  const { to, asset } = site.linksFrom('cheatsheet', lang);
  const { top, bar, end, paper } = text;
  const download = asset(inLanguage((code) => pdfFile('bright', code), lang));
  const sheet = asset(inLanguage((code) => smallSheet('bright', 1, code), lang));
  const poster = asset(inLanguage((code) => smallPicture('poster', 'bright', code), lang));

  const parts = buildParts(text, (lesson) => to('learn', `#${lesson}`));
  const groups = buildGroups(text, parts);
  const license = end.license(RATTLE, LICENSE);

  const style = site.read('cheatsheet', 'style.css');
  const wordsForScript = site.wordsForScript({
    ...text.script,
    copy: text.copy,
    moreFiles: paper.moreFiles,
    search: text.search,
    hiddenWords: searchWords(text),
  });

  return `<!DOCTYPE html>
${site.htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${text.title}</title>
<meta name="description" content="${text.description}">
${site.ICON}
${site.fonts(
  googleFont('Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700'),
  lang,
)}
${signFonts(groups).map(laterStylesheet).join('\n')}
<style>
${style}
${site.olderDark(style, true)}
${site.read('cheatsheet', 'print.css')}</style>${site.languageStyle(lang)}
<script>
${site.read('cheatsheet', 'theme.js')}</script>
</head>
<body>
<header class="top">
<a class="home" href="${to('start')}" aria-label="${top.startPage}">${HOUSE}</a>
<h1>${top.heading}</h1>
<p>${top.intro}</p>
<div class="tools wash">${ROPE}
<a class="get" href="${download}" download><span class="paper"><img src="${sheet}" width="620" height="877" alt=""></span><span class="tag">${top.download}</span></a>
<a class="get more" href="${to('prints')}"><span class="paper"><img src="${poster}" width="760" height="1075" alt=""></span><span class="tag">${top.posters}</span></a></div>
${canyon()}
</header>
<div class="desk">
<div class="side">
<div class="tools bar" role="search"><label><input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${bar.example}"><span class="word">${bar.find}</span></label><button type="button" id="open" aria-expanded="false" aria-controls="parts">${bar.parts}</button></div>
<nav id="parts" aria-label="${bar.parts}">${buildList(text)}</nav>
</div>
<div class="sheet">
<div id="none" hidden><p></p><button type="button">${bar.showEverything}</button></div>
<p id="near" hidden>${bar.closest}</p>
<p class="found" aria-hidden="true"></p>
<main>
${groups}
<p class="credit">${license} ${paper.unofficial}</p>
</main>
</div>
</div>
<footer class="end">
<p>${end.unofficial}</p>
<p>${license}</p>
<p class="start"><a href="${to('start')}">${end.startPage}</a></p>${site.languageMenu('cheatsheet', lang, text.languages)}
</footer>
<p class="sr" role="status" id="say"></p>
<script>
'use strict';
{
${wordsForScript}

${readAll(SCRIPTS)}}
</script>
</body>
</html>
`;
}

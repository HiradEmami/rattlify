// The start page: a first screen with four pictures that lead to the pages, and below it how Rattle works.
import { lessons } from '../learn/lessons.mjs';
import { compilerNotice } from '../shared/compiler.mjs';
import { bookDownloads } from '../books/downloads.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { passportLink } from '../passport/card.mjs';
import { spotlight } from './spotlight/build.mjs';
import { appLinks } from '../offline/manifest.mjs';
import { certificateWords } from '../graduate/course.mjs';
import { startAgain } from '../shared/figures.mjs';
import {
  ICON,
  about,
  credit,
  fonts,
  htmlTag,
  languageMenu,
  languageStyle,
  languages,
  linksFrom,
  olderDark,
  read,
  speaks,
  words,
  wordsForScript,
  toScript,
} from '../shared/site.mjs';
import { treeButton } from './christmas.mjs';
import { EXAMPLE } from './example.mjs';
import { fitHeading, fitTiles, isWordy } from './fit.mjs';
import { projects } from './projects.mjs';
import { bridgeAtNight, guide, host, noticeBoard, stampedeAtNoon, stepsAtDusk, sunrise } from './scenes.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';
// The sign ≡ is not in the part of Fira Code that a browser loads for English
const FONT_FOR_SAME =
  '<link rel="stylesheet" media="print" onload="this.media=\'all\'" href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@700&text=%E2%89%A1&display=swap">';

const css = (file) => read('start', `css/${file}.css`);

const profile = 'https://github.com/HiradEmami';
const repository = `${profile}/rattlify`;
const icon = (shape) =>
  `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shape}</svg>`;
const globe = icon('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>');
const star = icon(
  '<path fill="#ffc633" stroke="#ffc633" d="m12 2 3 6.6 7.1.9-5.3 5 .9 7.1-5.7-3.5-6.1 3.5 1.2-7.1-5.2-5L9 8.6Z"/>',
);
const follow = icon('<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M19 7v6m-3-3h6"/>');
const branch = icon(
  '<circle cx="6" cy="5" r="3"/><circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M6 8v8m12-8c0 6-12 2-12 8"/>',
);

function shortcuts(lang, text) {
  const choices = languageMenu('start', lang, text.language, 'choices');
  const picker = choices
    ? `<details class="picker">
<summary aria-label="${text.language} · ${languages()[lang].name}">${globe}<bdi>${languages()[lang].name}</bdi></summary>
${choices}
</details>`
    : '';
  return `<div class="shortcuts">${picker}<a class="repository" href="${repository}" aria-label="${text.community.star}" title="${text.community.star}" dir="ltr">${branch}GitHub${star}</a><!-- universal search -->${treeButton(text.christmas)}</div>`;
}

// One of the four pictures. hour: its colours, and the id of its title
const tile = ({ hour, href, title, about, short, go, picture }) => `<section class="way ${hour}">
<h2 id="${hour}">${title}</h2>
<p>${about}</p><p class="s">${short}</p>
<a href="${href}" aria-labelledby="${hour}-go ${hour}"><span class="button" id="${hour}-go">${go}</span></a>
${picture}
</section>`;

const step = ({ title, text }, i) =>
  `<li><b class="n" aria-hidden="true">${i + 1}</b><span><strong>${title}</strong> ${text}</span></li>`;

export default async function build(lang) {
  const text = await words('start', lang);
  const course = await words('learn', speaks('learn', lang) ? lang : 'en');
  const extra = speaks('start/spotlight', lang) ? await words('start/spotlight', lang) : null;
  const { first, tiles, introduction, script } = text;
  const { to } = linksFrom('start', lang);
  const numberOfLessons = (await lessons(speaks('learn', lang) ? lang : 'en')).length;
  const pages = [
    'xray',
    'playground',
    'mutations',
    'museum',
    'duels',
    'academy',
    'daily',
    'break',
    'fix',
    'detective',
    'passport',
    'explorer',
    'compiler',
  ];
  const translated = {};
  for (const key of pages) if (speaks(key, lang)) translated[key] = await words(key, lang);
  const titles = Object.fromEntries(Object.entries(translated).map(([key, t]) => [key, t.title]));
  const tour = extra && pages.every((key) => translated[key]) ? extra : null;
  // Optional activities never block an existing tour.
  const headlines = [];
  if (speaks('graduate', lang)) {
    const certificate = await certificateWords(lang);
    translated.graduate = certificate;
    titles.graduate = certificate.title;
    titles.project = certificate.project.title;
    headlines.push(['project', certificate.project.question]);
    headlines.push(['graduate', certificate.description]);
  }
  for (const key of ['eggs', 'studio', 'world', 'cinema', 'offline']) {
    if (!speaks(key, lang)) continue;
    const activity = await words(key, lang);
    translated[key] = activity;
    titles[key] = activity.title;
    headlines.push([key, activity.headline ?? activity.description]);
  }
  const card = (key) => {
    const t = translated[key];
    if (t && key === 'passport') return passportLink(to, t);
    return t
      ? `<a class="break-game ${key}-game" href="${to(key)}">${badgeArt(key)}<span><strong>${t.title}</strong>${t.description}</span><b>${t.open ?? t.play}</b></a>`
      : '';
  };
  const group = (list, heading) => {
    const cards = list.map(card).filter(Boolean);
    return cards.length
      ? `${heading ? `<h2 class="group-title">${heading}</h2>` : ''}<div class="activities">${cards.join('\n')}</div>`
      : '';
  };
  const fourTiles = [
    { hour: 'night', href: to('bridge'), ...tiles.bridge, picture: bridgeAtNight() },
    { hour: 'noon', href: to('game'), ...tiles.game, picture: stampedeAtNoon() },
    {
      hour: 'dusk',
      href: to('learn'),
      title: tiles.course.title,
      about: tiles.course.about(numberOfLessons),
      short: tiles.course.short(numberOfLessons),
      go: script.learn,
      picture: stepsAtDusk(),
    },
    { hour: 'gold', href: to('cheatsheet'), ...tiles.cheatsheet, picture: noticeBoard() },
  ];

  // The English header and guide use the same two clipping paths as the first tile.
  if (lang === 'en') startAgain();
  const hasOwnTitleFont = !!languages()[lang].fonts;

  const bulletin = tour
    ? spotlight(tour, { ...titles, projects: tour.projects }, to, tile, hasOwnTitleFont, headlines)
    : '';
  const guides = tour
    ? `<nav class="guides"><a href="${to('compiler')}">${badgeArt('compiler')}${tour.checks}</a><a href="${to('explorer')}">${badgeArt('explorer')}${titles.explorer}</a></nav>`
    : '';
  const colours = css('colours');
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('start', lang, text)}
${ICON}${translated.offline ? appLinks(linksFrom('start', lang).asset) : ''}
${fonts(FONTS, lang)}
${FONT_FOR_SAME}
<style>
${colours}${olderDark(colours, true)}
${css('base')}${css('introduction')}${css('first-screen')}${css('community')}${css('projects')}${css('christmas')}${tour ? css('spotlight') : ''}${read('shared', 'compiler.css')}${read('books', 'downloads.css')}</style>${languageStyle(lang)}
<script>
${read('start', 'head.js')}</script>
</head>
<body>
<main>
<div class="first${tour ? ' touring' : ''}${isWordy(fourTiles) ? ' wordy' : ''}">
<header class="top dawn">
${shortcuts(lang, text)}
<div class="sky">${sunrise()}<h1${fitHeading(first.heading, hasOwnTitleFont)}>${first.heading}</h1>${host()}</div>
<div class="ground"><p>${first.about} <a href="#compiler">${tour ? tour.build : first.compiler}</a></p>
<div class="go"><a class="button" href="${to('bridge')}">${first.bridge}</a><a class="how" href="#how">${first.how}</a></div></div>
</header>
${bulletin}
<div class="ways"${fitTiles(fourTiles, hasOwnTitleFont)}>
${fourTiles.map(tile).join('\n')}
</div>
</div>
<section class="more" id="how">
<h2>${introduction.heading}</h2>
<div class="intro">
<ol>
${introduction.steps.map(step).join('\n')}
</ol>
<figure class="try">${guide()}<figcaption>src/lib.rt <small>${introduction.example}</small></figcaption><pre><code>${EXAMPLE}</code></pre>
<div class="build"><p role="status">${script.proved}</p><b class="n" aria-hidden="true">3</b><button type="button">${script.breakIt}</button></div></figure>
</div>
${compilerNotice(course.home.compiler, guides)}
${bookDownloads(lang, course)}
${group(['world', 'studio', 'eggs', 'graduate', 'xray', 'playground', 'mutations', 'museum', 'duels', 'academy', 'cinema', 'offline'], tour?.activities)}
<p class="where">${introduction.where({ bridge: to('bridge'), game: to('game'), puzzles: to('puzzles') })}</p>
${group(['daily', 'break', 'fix', 'detective', 'passport'], tour?.games)}
${projects(text.projects)}
<aside class="community">
<p>${text.community.invite}</p>
<div><a href="${repository}">${star}${text.community.star}</a><a href="${profile}">${follow}<span>${text.community.follow}</span></a></div>
</aside>
</section>
</main>
<footer><p>${text.footer}</p>${languageMenu('start', lang, text.language)}</footer>
<script>
${wordsForScript(script)}
${read('start', 'page.js')}
${tour ? `${read('start', 'spotlight/page.js')}\nrunTour(${toScript(tour.controls)});` : ''}</script>
${credit('start', lang)}
</body>
</html>
`;
}

// The page where you pick a poster, a desk mat, a mouse pad or a sheet of paper, and download it.
// The files themselves are drawn by draw.mjs (npm run build:prints) and have to be there first: this page says how big
// they are. If a print isn't drawn in a language yet, the page in that language takes the English one.
import fs from 'node:fs';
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
  words,
} from '../shared/site.mjs';
import { CORD, HOUSE, KEYBOARD, ROPE, canyon } from './drawings.mjs';
import { STYLES, find, inLanguage, printFile, sheetFile, smallPicture, smallSheet } from './files.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';
const REPOSITORY = 'https://github.com/anthropics/rattle';
const LICENSE = `${REPOSITORY}/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/LICENSE`;

// A size such as 42 × 59.4 cm stays on one line
const keepSizesTogether = (html) =>
  html.replace(/(\p{N}) × (?=\p{N})/gu, '$1\u00a0×\u00a0').replace(/(×\u00a0\p{N}[\p{N}.,٫]*) (?=\p{L})/gu, '$1\u00a0');

// How big a file is, the way people write it in that language: 0.4 MB, 0,4 Mo
function sizeOf(file, lang) {
  const megabytes = fs.statSync(find(file)).size / 1e6;
  const precision = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
  // ICU 78 moves MB before fractional values below 1 in Hebrew. Keep all print sizes in the same LTR order.
  if (lang === 'he') return `${new Intl.NumberFormat(lang, precision).format(megabytes)} MB`;
  const format = { style: 'unit', unit: 'megabyte', ...precision };
  return new Intl.NumberFormat([lang, 'en'], format).format(megabytes);
}

// Width and height of a WebP picture. They are at the beginning of its "VP8 " part, with 14 bits for each.
function dimensions(file) {
  const webp = fs.readFileSync(find(file));
  const start = webp.indexOf('VP8 ');
  if (start < 0) throw new Error(`${file} is another kind of WebP`);
  return { width: webp.readUInt16LE(start + 14) & 0x3fff, height: webp.readUInt16LE(start + 16) & 0x3fff };
}

export default async function build(lang) {
  const text = await words('prints', lang);
  const { to, asset } = linksFrom('prints', lang);
  const theme = read('prints', 'theme.css');

  // nameIn: a function from files.mjs that says what the file is called in a language
  const picture = (nameIn, alt, { lazy = false } = {}) => {
    const file = inLanguage(nameIn, lang);
    const { width, height } = dimensions(file);
    const loading = lazy ? ' loading="lazy"' : '';
    return `<img src="${asset(file)}" width="${width}" height="${height}" alt="${alt}"${loading}>`;
  };

  const button = (nameIn, format, print) => {
    const file = inLanguage(nameIn, lang);
    const size = sizeOf(file, lang);
    const kind = format === 'PNG' ? 'button second' : 'button';
    const label = text.button(format, print, size);
    return `<a class="${kind}" href="${asset(file)}" download aria-label="${label}"><b>${format}</b> <small>${size}</small></a>`;
  };

  // The list of one kind of print: every style with its picture and its buttons
  const list = (what, show, buttons) =>
    STYLES[what]
      .map(
        (style) =>
          `<li class="${style}"><div class="show">${show(style)}</div><h3>${text.styles[style]}</h3><div class="files">${buttons(style)}</div></li>`,
      )
      .join('\n');
  const pdfAndPng = (what, names) => (style) =>
    button((lang) => printFile(what, style, 'pdf', lang), 'PDF', names[style]) +
    button((lang) => printFile(what, style, 'png', lang), 'PNG', names[style]);

  // One of the four small prints on the line at the top. It leads to its part of the page.
  const onTheLine = (what, place, nameIn) =>
    `<a class="get ${place}" href="#${what}"><span class="paper">${picture(nameIn, '')}</span><span class="tag">${text.top.labels[what]}</span></a>`;

  const { poster, 'desk-mat': deskMat, 'mouse-pad': mousePad, sheet, how, end } = text;

  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('prints', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>
${theme}${olderDark(theme, true)}
${read('prints', 'page.css')}</style>${languageStyle(lang)}
<script>
${read('prints', 'theme.js')}</script>
</head>
<body>
<header class="top">
<a class="home" href="${to('start')}" aria-label="${text.top.home}">${HOUSE}</a>
<h1>${text.title}</h1>
<p>${text.top.intro}</p>
<p class="help"><a href="#how">${text.top.how}</a></p>
<nav class="wash" aria-label="${text.top.prints}">${ROPE}
${onTheLine('poster', 'p1', (lang) => smallPicture('poster', 'bright', lang))}
${onTheLine('desk-mat', 'p2', (lang) => smallPicture('desk-mat', 'dark', lang))}
${onTheLine('mouse-pad', 'p3', (lang) => smallPicture('mouse-pad', 'bright', lang))}
${onTheLine('sheet', 'p4', (lang) => smallSheet('bright', 1, lang))}</nav>
${canyon()}
</header>
${keepSizesTogether(`<main>
<section class="wall" id="poster">
<h2>${poster.title}</h2>
<p class="about">${poster.about}</p>
<ul class="list posters">
${list(
  'poster',
  (style) => CORD + picture((lang) => smallPicture('poster', style, lang), poster.pictures[style]),
  pdfAndPng('poster', poster.names),
)}
</ul>
</section>
<section class="desk" id="desk-mat">
<h2>${deskMat.title}</h2>
<p class="about">${deskMat.about}</p>
<ul class="list mats">
${list(
  'desk-mat',
  (style) =>
    picture((lang) => smallPicture('desk-mat', style, lang), deskMat.pictures[style], { lazy: true }) + KEYBOARD,
  pdfAndPng('desk-mat', deskMat.names),
)}
</ul>
<h2 class="two" id="mouse-pad">${mousePad.title}</h2>
<p class="about">${mousePad.about}</p>
<ul class="list pads">
${list(
  'mouse-pad',
  (style) => picture((lang) => smallPicture('mouse-pad', style, lang), mousePad.pictures[style], { lazy: true }),
  pdfAndPng('mouse-pad', mousePad.names),
)}
</ul>
</section>
<section id="sheet">
<h2>${sheet.title}</h2>
<p class="about">${sheet.about}</p>
<ul class="list sheets">
${list(
  'sheet',
  (style) =>
    picture((lang) => smallSheet(style, 1, lang), sheet.pictures[style], { lazy: true }) +
    picture((lang) => smallSheet(style, 2, lang), sheet.secondPage, { lazy: true }),
  (style) => button((lang) => sheetFile(style, lang), 'PDF', sheet.names[style]),
)}
</ul>
</section>
<section class="how" id="how">
<h2>${how.title}</h2>
<ol>
<li><b>${how.home.title}</b><p>${how.home.text}</p></li>
<li><b>${how.copyShop.title}</b>${how.copyShop.text}</li>
<li><b>${how.online.title}</b>${how.online.text}</li>
</ol>
<p class="about">${how.colours}</p>
</section>
</main>`)}
<footer class="end">
<p>${end.unofficial}</p>
<p>${end.code(REPOSITORY, LICENSE)}</p>
<p class="go"><a href="${to('cheatsheet')}">${end.cheatSheet}</a><a href="${to('start')}">${end.start}</a></p>${languageMenu('prints', lang, text.language)}
</footer>
<script>
${read('prints', 'theme-changes.js')}</script>
${credit('prints', lang)}
</body>
</html>
`;
}

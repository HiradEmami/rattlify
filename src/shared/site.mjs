// What every page builder needs: where things are, the words of a language, links between the pages, fonts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { LANGUAGES } from './languages.mjs';
import { plural } from './plural.mjs';
import { PSEUDO, pseudo, pseudoHtml } from './pseudo.mjs';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
// BUILD_TO is for tests: they build into a folder of their own
export const SITE = path.resolve(ROOT, process.env.BUILD_TO || 'site');

// A mirror can change ADDRESS for sharing. Credits still point to the source, including from offline files.
const ORIGINAL = 'https://hirademami.github.io/rattlify/';
export const ADDRESS = ORIGINAL;
const CONTENT = 'https://github.com/HiradEmami/rattlify/blob/main/LICENSE-CONTENT.md';
const CC = 'https://creativecommons.org/licenses/by/4.0/';
const AUTHOR = 'HiradEmami';
const COPYRIGHT = `© 2026 ${AUTHOR}`;

// The pages, in the order they are built, and their folders on the site
export const PAGES = {
  learn: 'learn/',
  cheatsheet: 'cheatsheet/',
  start: '',
  game: 'game/',
  puzzles: 'puzzles/',
  break: 'break/',
  daily: 'daily/',
  fix: 'fix/',
  detective: 'detective/',
  passport: 'passport/',
  prints: 'prints/',
  bridge: 'bridge/',
  xray: 'xray/',
  playground: 'playground/',
  mutations: 'mutations/',
  museum: 'museum/',
  duels: 'duels/',
  academy: 'academy/',
  explorer: 'explorer/',
  compiler: 'compiler/',
  cinema: 'cinema/',
  offline: 'offline/',
  world: 'world/',
  graduate: 'graduate/',
  studio: 'studio/',
  search: 'search/',
  eggs: 'eggs/',
};

// BUILD_LANGS=en,xx builds only these. xx and xr are not real languages, see pseudo.mjs.
export const languages = () => {
  const all = { ...LANGUAGES, ...PSEUDO };
  const wanted = process.env.BUILD_LANGS?.split(',') ?? Object.keys(LANGUAGES);
  return Object.fromEntries(wanted.map((lang) => [lang, all[lang]]));
};

const textFile = (page, lang) => path.join(ROOT, 'src', page, 'text', `${lang}.mjs`);

// Is this page translated already?
export const speaks = (page, lang) => lang in PSEUDO || fs.existsSync(textFile(page, lang));

// All words of a page in one language: the default export of src/<page>/text/<lang>.mjs
export async function words(page, lang) {
  if (!(lang in PSEUDO)) return (await import(pathToFileURL(textFile(page, lang)))).default;
  return pseudo((await import(pathToFileURL(textFile(page, 'en')))).default);
}

// A file next to the page's builder, such as read('learn', 'canyon.css')
export const read = (page, file) => fs.readFileSync(path.join(ROOT, 'src', page, file), 'utf8').replace(/\r\n/g, '\n');

// A piece of HTML that belongs to a language, such as a lesson: src/<page>/<folder>/<lang>/<file>
export const readWords = (page, folder, lang, file) =>
  lang in PSEUDO ? pseudoHtml(read(page, `${folder}/en/${file}`)) : read(page, `${folder}/${lang}/${file}`);

const folderOf = (page, lang) => (lang === 'en' ? '' : lang + '/') + PAGES[page];

export function credit(page, lang, id = '') {
  const source = ORIGINAL + folderOf(page, lang) + (id ? '#' + id : '');
  return `<div class="byline" dir="ltr"><a class="original" href="${source}">Rattlify</a> <a class="author" href="${CONTENT}">${COPYRIGHT}</a> <a href="${CC}" rel="license">CC BY 4.0</a></div>`;
}
const relative = (from, to) => path.posix.relative('/' + from, '/' + to) || '.';

// Links from one page. They all end in index.html, so that the site also works straight from a folder, without a server.
export function linksFrom(page, lang) {
  const here = folderOf(page, lang);
  return {
    // to('learn', '#requires'): the page in the same language, or in English as long as nobody has translated it
    to: (other, hash = '') =>
      path.posix.join(relative(here, folderOf(other, speaks(other, lang) ? lang : 'en')), 'index.html') + hash,
    // asset('prints/rattle-poster-bright.pdf'): a file that all languages share
    asset: (file) => relative(here, file),
    // the same page in another language
    inLanguage: (other) => path.posix.join(relative(here, folderOf(page, other)), 'index.html'),
  };
}

// The other languages of a page, or nothing as long as there is only one
export function languageMenu(page, lang, label, className = 'languages') {
  const all = Object.entries(languages()).filter(([other]) => speaks(page, other));
  if (all.length < 2) return '';
  const { inLanguage } = linksFrom(page, lang);
  return `<nav class="${className}" aria-label="${label}">${all
    .map(([other, { name, dir, tag = other }]) =>
      other === lang
        ? `<span lang="${tag}" dir="${dir}" aria-current="true">${name}</span>`
        : `<a lang="${tag}" hreflang="${tag}" dir="${dir}" href="${inLanguage(other)}">${name}</a>`,
    )
    .join(' ')}</nav>`;
}

// The picture that chats and social networks show with a link. src/share/draw.mjs draws it.
// The words in it are English on every page, and so is its description.
export const SHARED_PICTURE = {
  file: 'share.png',
  width: 1280,
  height: 640,
  alt: 'Rattlify in big letters, with five little figures on top of them. Below it says: Learn Rattle in your browser',
};

// The name of a page and what it is about, for the browser, for search engines, and for everybody who shares the link
export const about = (page, lang, { title, description }) => `<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="${AUTHOR}">
<meta name="copyright" content="${COPYRIGHT} · Rattlify text and illustrations · CC BY 4.0">
<meta name="dcterms.source" content="${ORIGINAL}${folderOf(page, lang)}">
<link rel="license" href="${CONTENT}">
<link rel="canonical" href="${ADDRESS}${folderOf(page, lang)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Rattlify">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ADDRESS}${folderOf(page, lang)}">
<meta property="og:image" content="${ADDRESS}${SHARED_PICTURE.file}">
<meta property="og:image:width" content="${SHARED_PICTURE.width}">
<meta property="og:image:height" content="${SHARED_PICTURE.height}">
<meta property="og:image:alt" content="${SHARED_PICTURE.alt}">
<meta name="twitter:card" content="summary_large_image">`;

// What stands in the <html> tag
export const htmlTag = (lang) => {
  const { dir, tag = lang } = languages()[lang];
  return `<html lang="${tag}"${dir === 'rtl' ? ' dir="rtl"' : ''}>`;
};

const menuStyle = read('shared', 'languages.css') + read('shared', 'credit.css');

// All pages share the menu's touch targets. Some languages also need their own fonts.
export const languageStyle = (lang) => {
  const { fonts } = languages()[lang];
  if (!fonts) return `<style>${menuStyle}</style>`;
  const list = (names) => [...names.map((name) => `"${name}"`), 'system-ui', 'sans-serif'].join(',');
  const head = list(['Bagel Fat One', ...fonts.title]);
  const text = list(['Atkinson Hyperlegible Next', ...fonts.text]);
  return `<style>${menuStyle}:root{--head:${head};--text:${text}}</style>`;
};

// The page doesn't wait for the fonts: it draws at once, and they come in when they are there.
export const fonts = (href, lang = 'en') => {
  const own = languages()[lang].fonts?.google;
  // an address with text= loads only a few signs for the code
  if (own && !href.includes('text=')) href = href.replace('&display=swap', `&${own}&display=swap`);
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" media="print" onload="this.media='all'" href="${href}">
<noscript><link rel="stylesheet" href="${href}"></noscript>`;
};

// Browsers from before spring 2024 don't know light-dark(). They get the dark half of it as a rule of its own, for screens only.
export const olderDark = (css, followSystem) => {
  const part = '((?:[^(),]|\\([^()]*\\))+)';
  const dark = [...css.matchAll(new RegExp(`(--[\\w-]+):\\s*light-dark\\(\\s*${part},\\s*${part}\\)`, 'g'))]
    .map((m) => `${m[1]}:${m[3].trim()}`)
    .join(';');
  if (!dark) throw new Error('no light-dark() found');
  const system = `@media screen and (prefers-color-scheme:dark){:root:not([data-theme]){${dark}}}`;
  return `@supports not (color:light-dark(#000,#fff)){@media screen{:root[data-theme=dark]{${dark}}}${followSystem ? system : ''}}`;
};

// Words for a script in the page: toScript({ go: 'Go!', left: (n) => `${n} left` }) is JavaScript code.
// The functions in the text files may use plural() and nothing else from outside.
export const toScript = (value) => {
  if (typeof value === 'function') return `(${value})`;
  if (Array.isArray(value)) return `[${value.map(toScript).join(', ')}]`;
  if (value && typeof value === 'object') {
    const pairs = Object.entries(value).map(
      ([key, v]) => `${/^[a-z]\w*$/i.test(key) ? key : JSON.stringify(key)}: ${toScript(v)}`,
    );
    return `{\n${pairs.join(',\n')}\n}`;
  }
  return JSON.stringify(value).replace(/<\//g, '<\\/');
};
// In the page's script all words are in T
export const wordsForScript = (text) => `${plural}
const T = ${toScript(text)};`;

export function write(page, lang, html) {
  const file = path.join(SITE, folderOf(page, lang), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`${path.relative(ROOT, file).replace(/\\/g, '/')}  ${Math.round(html.length / 1000)} KB`);
}

// The small picture in the browser's tab
export const ICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -66 60 60'%3E%3Cpath d='M-17-30a17 17 0 0 1 34 0v9a11 11 0 0 1-11 11h-12a11 11 0 0 1-11-11z' fill='%23d01c6e'/%3E%3Ccircle cx='3' cy='-31' r='6' fill='%23fff'/%3E%3Ccircle cx='14' cy='-31' r='5' fill='%23fff'/%3E%3Ccircle cx='5' cy='-30' r='3' fill='%231b0a24'/%3E%3Ccircle cx='15' cy='-30' r='3' fill='%231b0a24'/%3E%3Cpath d='M-12-45C-13-58-6-64 0-60c6-4 13 2 13 15z' fill='%23c49a5b'/%3E%3Cpath d='M-12-49h25v5h-25z' fill='%23551040'/%3E%3Cpath d='M-26-44q26-7 53 0-26 7-53 0z' fill='%23b1854a'/%3E%3C/svg%3E">`;

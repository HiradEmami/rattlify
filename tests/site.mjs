// The whole site, every page in every language. node tests/site.mjs checks everything, node tests/site.mjs disk one part:
//   files   the files themselves: names, sizes, and nothing in them that leads to somebody's computer
//   server  every page from a server, where the site stands in a subfolder as on GitHub Pages
//   disk    every page opened straight from the disk, with the internet cut off
// parts: files server disk
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import { CASES } from '../src/detective/cases.js';
import { ROUNDS as CONTRACTS } from '../src/break/rounds.js';
import { ROUNDS } from '../src/puzzles/rounds.js';
import { decode as decodeTrace } from '../src/xray/model.js';
import { encode } from '../src/playground/links.js';
import { exhibits } from '../src/museum/model.js';
import { islands } from '../src/world/model.js';
import { caseNames } from '../scripts/cases.mjs';
import { ADDRESS, PAGES, SITE, languages, speaks } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const ACTIVITIES = ['break', 'daily', 'fix', 'detective', 'passport', 'graduate', 'studio', 'search', 'eggs'];
const MEGABYTE = 1024 * 1024;
const isFontServer = (url) => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url);

// All files of the site, such as 'fr/game/index.html'
const FILES = fs
  .readdirSync(SITE, { recursive: true })
  .map((file) => file.replaceAll('\\', '/'))
  .filter((file) => fs.statSync(path.join(SITE, file)).isFile())
  .sort();
const HTML_FILES = FILES.filter((file) => file.endsWith('.html'));

// 'fr/game/index.html' is the page game in fr, and 'game/index.html' the same page in English
function whatIs(file) {
  const [first] = file.split('/');
  const language = first in languages() ? first : 'en';
  const folder = file.slice(language === first ? first.length + 1 : 0, -'index.html'.length);
  const page = Object.keys(PAGES).find((name) => PAGES[name] === folder);
  return { language, page };
}

// Places that only the scripts of a page know: puzzles/index.html#order opens that puzzle, but no element has this id
const KNOWN_BY_SCRIPTS = {
  world: islands.map((island) => island.id),
  puzzles: ROUNDS.map(({ id }) => id),
  break: CONTRACTS.map(({ id }) => id),
  fix: CONTRACTS.map(({ id }) => id),
  detective: CASES.map(({ id }) => id),
  explorer: caseNames(),
};

// ---------- the files ----------

// Addresses that work only on the computer where the site was built. The course has an example with /home/you.
const SOMEBODYS_COMPUTER = /localhost|127\.0\.0\.1|file:\/\/|[A-Z]:[\\/]+Users[\\/]|\/Users\/\w+|\/home\/(?!you\b)\w+/i;

// The text of a PDF is packed in many small parts
function unpackPdf(file) {
  const bytes = fs.readFileSync(file);
  const raw = bytes.toString('latin1');
  const parts = [raw];
  for (const { 0: word, index } of raw.matchAll(/(?<!end)stream\r?\n/g)) {
    const start = index + word.length;
    try {
      parts.push(zlib.inflateSync(bytes.subarray(start, raw.indexOf('endstream', start))).toString('latin1'));
    } catch {} // not packed, or a picture
  }
  return parts.join('\n');
}

function files({ is }) {
  for (const file of FILES) {
    const full = path.join(SITE, file);
    const size = fs.statSync(full).size;
    // .nojekyll tells GitHub Pages something just by being there
    is(`${file} is not empty`, size > 0 || file === '.nojekyll');
    is(`${file} is smaller than 50 MB`, size < 50 * MEGABYTE, `${Math.round(size / MEGABYTE)} MB`);
    // GitHub Pages leaves out such files
    is(`no name in ${file} starts with _`, !file.split('/').some((name) => name.startsWith('_')));

    if (!/\.(html|pdf)$/.test(file)) continue;
    const content = file.endsWith('.pdf') ? unpackPdf(full) : fs.readFileSync(full, 'utf8');
    const found = content.match(SOMEBODYS_COMPUTER);
    is(`${file} has no address of somebody's computer`, !found, found?.[0]);
  }
  is('the address of the site ends with a slash', ADDRESS.endsWith('/'), ADDRESS);
  // Protect the complete activity collection while allowing a new language
  // to start with a single page. Keep new standalone translations under test too.
  const collection = 'en nl fr es pt ru ar fa ko ja zh de it id tr pl vi ur hi bn th uk el he ms fil sw mr ta te'.split(
    ' ',
  );
  if (!process.env.BUILD_LANGS) {
    for (const lang of collection) is(lang + ' is registered', Object.hasOwn(languages(), lang));
  }
  for (const lang of Object.keys(languages())) {
    const prefix = lang === 'en' ? '' : lang + '/';
    for (const page of ACTIVITIES) {
      if (collection.includes(lang)) is(lang + ' supports ' + page, speaks(page, lang));
      if (speaks(page, lang)) is(lang + ' built ' + page, FILES.includes(prefix + PAGES[page] + 'index.html'));
    }
  }
  for (const [page, folder] of Object.entries(PAGES)) {
    is(`the page ${page} is there in English`, HTML_FILES.includes(`${folder}index.html`));
  }
}

// ---------- what a page must have ----------

// These functions run in the page
async function describePage() {
  const shown = (element) => element.checkVisibility();
  const content = (name) => document.querySelector(`meta[name=${name}]`)?.content ?? '';
  const share = (name) => document.querySelector(`meta[property="og:${name}"]`)?.content ?? '';
  const start = (element) => element.outerHTML.slice(0, 100);
  // The puzzles put the name of the open puzzle into document.title. Whoever loads a shared link sees only the file.
  const file = await (await fetch(location.pathname)).text();
  return {
    language: document.documentElement.lang,
    direction: document.documentElement.dir || 'ltr',
    title: document.title,
    description: content('description'),
    viewport: content('viewport'),
    titleInFile: new DOMParser().parseFromString(file, 'text/html').title,
    share: {
      title: share('title'),
      description: share('description'),
      picture: share('image'),
      size: `${share('image:width')} x ${share('image:height')}`,
      alt: share('image:alt'),
      address: share('url'),
      card: content('twitter\\:card'),
    },
    // the course has a heading for every lesson, and shows one lesson
    headings: [...document.querySelectorAll('h1')].filter(shown).length,
    smallLanguageLinks: [...document.querySelectorAll('.languages a')]
      .filter(shown)
      .filter((link) => {
        const { width, height } = link.getBoundingClientRect();
        return width < 44 || height < 44;
      })
      .map(start),
    // a picture needs no text of its own inside a link that has one
    withoutAlt: [...document.images]
      .filter((image) => !image.alt.trim() && !image.closest('a')?.textContent.trim())
      .filter((image) => !image.closest('[aria-hidden=true]'))
      .map(start),
    places: [...document.querySelectorAll('[id]')].map(({ id }) => id),
    links: [...document.querySelectorAll('[href], [src]')]
      .filter((element) => !element.closest('svg') && element.tagName !== 'BASE')
      .map((element) => ({
        to: element.getAttribute('href') ?? element.getAttribute('src'),
        // the menu of languages says in which language a page is
        language: element.closest('.languages') ? element.hreflang : '',
      })),
    // links that a script shows later, such as the one to a lesson when a puzzle is solved
    laterLinks: [...document.scripts].flatMap((script) => script.text.match(/[\w./-]*index\.html(#[\w-]+)?/g) ?? []),
  };
}
// Pictures further down are loaded when somebody comes there. Here all of them are, and those that can't be are listed.
async function brokenPictures() {
  const pictures = [...document.images];
  for (const picture of pictures) picture.loading = 'eager';
  const loaded = (picture) =>
    picture.decode().then(
      () => '',
      () => picture.src,
    );
  return (await Promise.all(pictures.map(loaded))).filter(Boolean);
}

// What a chat or a social network shows when somebody shares the link
function checkShare(is, file, { titleInFile, description, share }) {
  is(`${file}: shares its title`, share.title === titleInFile, share.title);
  is(`${file}: shares its description`, share.description === description, share.description);
  const address = ADDRESS + file.slice(0, -'index.html'.length);
  is(`${file}: shares its address`, share.address === address, share.address);
  is(`${file}: shares a large picture`, share.card === 'summary_large_image', share.card);
  is(`${file}: the shared picture has a text`, share.alt.trim(), share.alt);
  // others load the picture from outside, so they need its whole address
  const picture = share.picture.startsWith(ADDRESS) ? share.picture.slice(ADDRESS.length) : '';
  const there = FILES.includes(picture);
  is(`${file}: the shared picture is on the site`, there, share.picture);
  if (!there) return;
  const png = fs.readFileSync(path.join(SITE, picture));
  const size = `${png.readUInt32BE(16)} x ${png.readUInt32BE(20)}`;
  is(`${file}: the size of the shared picture`, share.size === size, `${share.size}, but it is ${size}`);
  is(`${file}: the shared picture is small enough for a chat`, png.length < 300 * 1024, png.length);
}

function checkHead(is, file, about) {
  const { language } = whatIs(file);
  const tag = languages()[language].tag ?? language;
  is(`${file}: the language is ${tag}`, about.language === tag, about.language);
  is(`${file}: the direction of the language`, about.direction === languages()[language].dir, about.direction);
  is(`${file}: a title`, about.title.trim().length > 3, about.title);
  is(`${file}: a description`, about.description.trim().length > 20, about.description);
  is(`${file}: fits to the width of a phone`, about.viewport.includes('width=device-width'), about.viewport);
  is(`${file}: one main heading`, about.headings === 1, about.headings);
  is(`${file}: language links are at least 44 by 44`, !about.smallLanguageLinks.length, about.smallLanguageLinks);
  is(`${file}: all pictures have a text`, !about.withoutAlt.length, about.withoutAlt);
}

// Every link inside the site leads to a file, and to a place that is there. That also works without a server.
function checkLinks(is, file, pages) {
  const { links, laterLinks } = pages[file];
  const { page, language: current } = whatIs(file);
  if (ACTIVITIES.includes(page)) {
    const expected = Object.entries(languages())
      .filter(([lang]) => lang !== current && speaks(page, lang))
      .map(([lang, entry]) => entry.tag ?? lang)
      .sort();
    const offered = links
      .map((link) => link.language)
      .filter(Boolean)
      .sort();
    is(file + ' offers every other translation', offered.join() === expected.join(), offered.join());
  }
  for (const { to, language } of [...links, ...laterLinks.map((to) => ({ to }))]) {
    if (/^(https:|data:|mailto:)/.test(to)) continue;
    const link = `${file}: the link ${to}`;
    const relative = !/^([a-z]+:|\/)/i.test(to);
    is(`${link} is relative`, relative);
    if (!relative) continue;

    const [address, place] = to.split('#').map(decodeURIComponent);
    const target = address ? path.posix.join(path.posix.dirname(file), address) : file;
    is(`${link} leads to a file`, FILES.includes(target), target);
    if (place && pages[target]) {
      const places = [...pages[target].places, ...(KNOWN_BY_SCRIPTS[whatIs(target).page] ?? [])];
      const targetPage = whatIs(target).page;
      const trace = (targetPage === 'xray' || targetPage === 'playground') && decodeTrace('#' + place);
      const exhibit =
        page === 'museum' &&
        targetPage === 'playground' &&
        '#' + place === encode({ mode: 'museum', a: exhibits[0].start, b: 0, code: exhibits[0].code[0] });
      is(`${link} leads to a place that is there`, places.includes(place) || (trace && trace.index === 0) || exhibit);
    }
    if (language) {
      is(`${link} leads to a page in ${language}`, pages[target]?.language === language, target);
      if (ACTIVITIES.includes(page)) is(link + ' stays on the same activity', whatIs(target).page === page, target);
    }
  }
}

// ---------- every page in a browser ----------

// Opens all pages, one after the other. use(file) does something with the page that is open
async function openAll({ is, go, run, size, listen, logs }, root, use) {
  const asked = new Map(); // everything that the page loads, by the number of the request
  const failed = new Set();
  listen(({ method, params }) => {
    if (method === 'Network.requestWillBeSent') asked.set(params.requestId, params.request.url);
    const wrong = method === 'Network.responseReceived' && params.response.status >= 400;
    const lost = method === 'Network.loadingFailed' && !params.canceled;
    if (wrong || lost) failed.add(asked.get(params.requestId) ?? '');
  });
  await size(1360, 850);
  for (const file of HTML_FILES) {
    asked.clear();
    failed.clear();
    logs.length = 0;
    await go(root + file, 200);
    await run(`new Promise((done) => document.readyState === 'complete' ? done() : addEventListener('load', done))`);
    const broken = await run(`(${brokenPictures})()`);
    await use(file);

    const mistakes = logs.filter((line) => /^(EXCEPTION|error|assert)/.test(line));
    is(`${file}: no mistakes in the console`, !mistakes.length, mistakes);
    is(`${file}: all pictures are there`, !broken.length, broken);
    // not the fonts, because a computer may be offline
    const lost = [...failed].filter((url) => url.startsWith(root));
    is(`${file}: everything it asks for is there`, !lost.length, lost);
    const others = [...asked.values()].filter((url) => {
      // a browser asks for the icon by itself if a page has none
      return /^http/.test(url) && !url.startsWith(root) && !isFontServer(url) && !url.endsWith('/favicon.ico');
    });
    is(`${file}: asks no other servers, only for fonts`, !others.length, [...new Set(others)]);
  }
}

async function server(browser) {
  const { is, run, site } = browser;
  const pages = {};
  await openAll(browser, site, async (file) => {
    pages[file] = await run(`(${describePage})()`);
    checkHead(is, file, pages[file]);
    checkShare(is, file, pages[file]);
  });
  for (const file of HTML_FILES) checkLinks(is, file, pages);
}

// One small thing on each page, to see that its scripts work without a server and without the internet
const TRY = {
  eggs: () =>
    document.querySelectorAll('#collection button.card').length === 6 && !document.getElementById('collection').hidden,
  search: () =>
    !document.querySelector('#engine').hidden &&
    !!document.querySelector('.hit[href*="learn/index.html#first-contract"]'),
  studio: () =>
    !document.querySelector('#desk').hidden &&
    document.querySelectorAll('#editor button[aria-pressed=true]').length === 6,
  graduate: () =>
    !document.querySelector('#desk').hidden &&
    !!document.querySelector('#certificate') &&
    document.querySelector('#pdf').disabled,
  world: () => !document.querySelector('#world').hidden && document.querySelectorAll('[data-island]').length === 5,
  offline: () => {
    const language = document.querySelector('#where').value;
    const lesson = document.querySelector('#shelf a[data-page="learn"]');
    const root = document.documentElement.lang === 'en' ? '../' : '../../';
    const folder = language === 'en' ? '' : language + '/';
    return (
      !document.querySelector('#local').hidden &&
      !!language &&
      lesson.href === new URL(root + folder + 'learn/index.html', location.href).href
    );
  },
  cinema: () => {
    document.querySelector('[data-film="bridge"]').click();
    document.querySelector('#next').click();
    return document.querySelector('#seek').value === '6' && document.querySelector('#stage svg.bridge') !== null;
  },
  academy: () => {
    document.querySelector('#share').click();
    return document.querySelector('#sheet').open && document.querySelector('#link').value.includes('academy/#a1/');
  },
  explorer: () => {
    const box = document.querySelector('#query');
    box.value = 'rust-moved-value';
    box.dispatchEvent(new Event('input'));
    return (
      document.querySelector('#case-id').textContent === 'rust-moved-value' &&
      document.querySelector('#steps').textContent.includes('E0382')
    );
  },
  compiler: () => {
    document.querySelector('#another').click();
    return document.querySelector('output').textContent === '10';
  },
  duels: () => {
    document.querySelector('[data-side="1"]').click();
    document.querySelector('#start').click();
    return (
      document.querySelector('main').dataset.phase === 'play' &&
      document.querySelector('#game .input code').textContent.includes('(') &&
      document.querySelectorAll('[data-pick]').length === 3
    );
  },
  museum: () => {
    const status = document.querySelector('#status');
    const broken = status.dataset.kind === 'fail';
    document.querySelector('#fix').click();
    return broken && status.dataset.kind === 'skip' && !!document.querySelector('.changed');
  },
  mutations: () => {
    document.querySelector('#mutate').click();
    document.querySelector('[data-pick="1"]').click();
    return (
      document.querySelector('main').dataset.phase === 'answer' &&
      document.querySelector('#evidence code').textContent.includes('250')
    );
  },
  playground: () => {
    document.querySelector('#apply').click();
    return (
      document.querySelector('#code').value.includes('≤ 256') && document.querySelector('#result').textContent === '255'
    );
  },
  xray: () => {
    document.querySelector('#witness').click();
    document.querySelector('#next').click();
    return (
      document.querySelector('.live').dataset.kind === 'blocked' &&
      document.querySelector('.line.on').dataset.number === '2'
    );
  },
  passport: () => {
    document.querySelector('#share').click();
    return document.querySelector('#sheet').open && document.querySelector('textarea').value.includes('passport/#v1-');
  },
  detective: () => {
    document.querySelector('#run').click();
    return document.querySelectorAll('#evidence tr').length === 2;
  },
  fix: () => {
    document.querySelector('#share').click();
    return document.querySelector('dialog').open && document.querySelector('textarea').value.includes('fix/#');
  },
  daily: () => {
    document.querySelector('#share').click();
    return document.querySelector('dialog').open && document.querySelector('textarea').value.includes('daily/#');
  },
  break: () => {
    document.querySelector('#values button').click();
    document.querySelector('#check').click();
    return document.body.dataset.result === 'failed';
  },
  learn: () => document.querySelectorAll('article.lesson').length === 65,
  cheatsheet: () => {
    const search = document.querySelector('.tools input');
    search.value = 'zzzz';
    search.dispatchEvent(new Event('input'));
    const nothing = document.querySelector('.found').textContent;
    search.value = 'loop';
    search.dispatchEvent(new Event('input'));
    const loops = document.querySelector('.found').textContent;
    search.value = 'u8';
    search.dispatchEvent(new Event('input'));
    return loops !== nothing && document.querySelector('.found').textContent !== nothing;
  },
  start: () => {
    const answer = document.querySelector('.build p');
    const before = answer.textContent;
    document.querySelector('.try button').click();
    return answer.textContent !== before;
  },
  game: () => {
    document.querySelector('[data-act=play]').click();
    return document.querySelector('#card h2').textContent.length > 3;
  },
  puzzles: () => {
    document.querySelectorAll('.card')[0].click();
    document.querySelectorAll('.card')[1].click();
    document.querySelector('.go').click();
    return document.querySelector('.board h3').textContent.length > 3;
  },
  prints: () => document.images.length === 17,
  bridge: () => !!document.title && document.querySelectorAll('#cards .card').length === 5,
};

async function disk(browser) {
  const { is, run, cdp } = browser;
  await cdp('Network.setBlockedURLs', { urls: ['http://*', 'https://*'] });
  await openAll(browser, pathToFileURL(SITE).href + '/', async (file) => {
    const { page } = whatIs(file);
    is(`${file} belongs to a page`, page);
    if (!page) return;
    const works = await run(`(${TRY[page]})()`).catch((mistake) => mistake.message);
    is(`${file} works without the internet`, works === true, works);
  });
}

const PARTS = { files, server, disk };
const asked = process.argv[2];
if (asked && !(asked in PARTS)) {
  throw new Error(`There is no part ${asked}. The parts are ${Object.keys(PARTS).join(', ')}.`);
}
await test(asked ? `site ${asked}` : 'site', async (browser) => {
  for (const name of asked ? [asked] : Object.keys(PARTS)) await PARTS[name](browser);
});

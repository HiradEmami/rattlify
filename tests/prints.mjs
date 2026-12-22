// parts: sizes files use languages
// The page with the posters, desk mats, mouse pads and sheets, and every file behind its buttons.
//   node tests/prints.mjs          everything
//   node tests/prints.mjs sizes    only a part: sizes, files, use or languages
// It needs Poppler to look into the PDFs, see src/prints/poppler.mjs.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { PRINTS, designPage } from '../src/prints/designs.mjs';
import { ROOT, SITE, languages, speaks, words } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';
import { countCodeColours, tellsAboutComputer, textOf, whiteAtEdges } from './lib/prints-pictures.mjs';

const WINDOWS = [
  [320, 568],
  [344, 882],
  [360, 640],
  [390, 844],
  [430, 932],
  [600, 960],
  [667, 375],
  [700, 900],
  [701, 900],
  [768, 1024],
  [860, 700],
  [861, 700],
  [1024, 768],
  [1080, 800],
  [1081, 800],
  [1180, 820],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1300],
];

// What each file has to be: the paper in millimetres, its pages, and how many tables of the cheat sheet are on it
const FILES = {
  poster: { width: 420, height: 594, pages: 1, tables: 10 },
  'desk-mat': { width: 900, height: 400, pages: 1, tables: 15 },
  'mouse-pad': { width: 235, height: 197, pages: 1, tables: 4 },
  'cheat-sheet': { width: 210, height: 297, pages: 2, tables: 15 },
};
const DOTS_PER_METRE = 11811; // 300 for each inch

const round = (value) => Math.round(value * 10) / 10;

// ---- Every window size ----

// These run in the page. A line of text is measured itself, because its box can be much wider.
const MEASURE = `
  const boxOf = (element) => {
    if (!element.matches('h1, p')) return element.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  };
  const touch = (a, b) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;`;

const OUTSIDE_MARGINS = `(() => {
  const about = document.querySelector('.about').getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const margin = document.dir === 'rtl' ? width - about.right : about.left;
  const right = width - margin;
  return [...document.querySelectorAll('.button, .show, .help a')]
    .filter((element) => {
      const box = element.getBoundingClientRect();
      return box.left < margin - 8 || box.right > right + 8;
    })
    .map((element) => element.textContent);
})()`;

const ON_THE_FIGURE = `(() => {
  ${MEASURE}
  const figure = document.querySelector('.scene > g:last-of-type').getBoundingClientRect();
  return [...document.querySelectorAll('.top h1, .top p, .top .paper, .top .tag')]
    .filter((element) => touch(boxOf(element), figure))
    .map((element) => element.textContent);
})()`;

// How far each print hangs below the line, and whether the labels are in order
const THE_LINE = `(() => {
  ${MEASURE}
  const rope = document.querySelector('.rope');
  const toScreen = rope.getScreenCTM();
  const points = Array.from({ length: 600 }, (_, i) =>
    rope.getPointAtLength((rope.getTotalLength() * i) / 599).matrixTransform(toScreen),
  );
  const ropeAt = (x) => points.reduce((best, p) => (Math.abs(p.x - x) < Math.abs(best.x - x) ? p : best)).y;
  const line = document.querySelector('.wash').getBoundingClientRect();
  const prints = [...document.querySelectorAll('.wash .get')];
  const labels = prints.map((print) => print.querySelector('.tag').getBoundingClientRect());
  const end = document.querySelector('.top').getBoundingClientRect().bottom;
  return {
    below: prints.map((print) =>
      Math.round(line.top + print.offsetTop - ropeAt(line.left + print.offsetLeft + print.offsetWidth / 2)),
    ),
    labelsTouch: labels.some((label, i) => i > 0 && touch(label, labels[i - 1])),
    labelsOutside: labels.some((label) => label.left < 0 || label.right > innerWidth || label.bottom > end - 4),
  };
})()`;

async function testSizes(browser) {
  for (const lang of Object.keys(languages())) {
    if (!speaks('prints', lang)) continue;
    const prefix = lang === 'en' ? '' : lang + '/';
    const go = (url, ms) => browser.go(prefix + url, ms);
    const is = (name, ...args) => browser.is(lang + ' ' + name, ...args);
    const tools = { ...browser, go, is };
    await testWindows(tools, lang);
    await testSheetsInARow(tools);
    await testHouse(tools, lang);
  }
}

async function testWindows({ is, go, size, run, audit }, lang) {
  for (const [width, height] of WINDOWS) {
    for (const scheme of ['light', 'dark']) {
      const name = `${width}x${height} ${scheme}`;
      await size(width, height, scheme);
      await go('prints/', 300);
      await audit(`${lang} ${name}: everything can be read and hit`);

      const outside = await run(OUTSIDE_MARGINS);
      is(`${name}: pictures and buttons keep the margins`, !outside.length, outside);

      const onFigure = await run(ON_THE_FIGURE);
      is(`${name}: nothing lies on the figure`, !onFigure.length, onFigure);

      const line = await run(THE_LINE);
      const hanging = line.below.length === 4 && line.below.every((distance) => distance > -9 && distance < 12);
      is(`${name}: the prints hang on the line`, hanging && !line.labelsTouch && !line.labelsOutside, line);
      if (lang === 'en' && width === 320) {
        const margins = await run(`(() => {
          const label = document.querySelector('.p4 .tag');
          const gaps = ['sans-serif', 'Verdana', 'DejaVu Sans', 'system-ui'].map((font) => {
            label.style.fontFamily = font;
            return document.documentElement.clientWidth - label.getBoundingClientRect().right;
          });
          label.style.removeProperty('font-family');
          return gaps;
        })()`);
        is(
          `${name}: the sheet label fits with fallback fonts`,
          margins.every((gap) => gap >= 0),
          margins,
        );
      }
    }
  }
}

async function testSheetsInARow({ is, go, size, run }) {
  for (const [width, height] of [
    [561, 800],
    [768, 1024],
    [860, 700],
    [861, 700],
    [1024, 768],
  ]) {
    await size(width, height);
    await go('prints/', 300);
    const sheets = await run(`[...document.querySelectorAll('.sheets .show')].map((show) => ({
      top: Math.round(show.getBoundingClientRect().top),
      pictures: [...show.querySelectorAll('img')].map((img) => Math.round(img.getBoundingClientRect().width)).filter(Boolean),
    }))`);
    const oneRow = sheets.length === 3 && sheets.every((sheet) => sheet.top === sheets[0].top);
    const bigEnough = sheets.every(({ pictures }) => pictures.length && pictures.every((wide) => wide > 70));
    is(`${width}: three sheets in one row`, oneRow && bigEnough, sheets);
  }
}

// The round button at the top that leads to the start page
async function testHouse({ is, go, size, run, click, wait }, lang) {
  const home = lang === 'en' ? 'Start page' : (await words('prints', lang)).top.home;
  const title = lang === 'en' || !speaks('start', lang) ? 'Meet Rattle' : (await words('start', lang)).title;
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1366, 768],
    [1920, 1080],
  ]) {
    await size(width, height);
    await go('prints/', 250);
    const house = await run(`(() => {
      ${MEASURE}
      const house = document.querySelector('.home').getBoundingClientRect();
      const around = { left: house.left - 4, right: house.right + 4, top: house.top - 2, bottom: house.bottom + 2 };
      return {
        width: house.width,
        height: house.height,
        onScreen: house.left >= 8 && house.top >= 8 && house.bottom < innerHeight / 3,
        touching: [...document.querySelectorAll('.top h1, .top p, .wash .get, .scene > g:last-of-type')]
          .filter((element) => element.getClientRects().length && touch(boxOf(element), around))
          .map((element) => element.outerHTML.slice(0, 40)),
        name: document.querySelector('.home').getAttribute('aria-label'),
      };
    })()`);
    const bigEnough = house.width >= 44 && house.height >= 44;
    const free = house.onScreen && !house.touching.length;
    is(`${width}: the house stands free`, bigEnough && free && house.name === home, house);
  }
  await click('.home');
  await wait(400);
  is('the house leads to the start page', (await run('document.title')) === title);
}

// ---- The files behind the buttons ----

async function testFiles({ is, go, size, run, site }) {
  await size(1366, 800);
  await go('prints/', 600);
  const page = await run(`(async () => {
    const images = [...document.images];
    for (const image of images) {
      image.loading = 'eager';
      await image.decode().catch(() => {});
    }
    const shapeOf = (width, height) => width / height;
    const onTheLine = (image) => !!image.closest('.wash');
    return {
      count: images.length,
      broken: images
        .filter((i) => !i.naturalWidth || Math.abs(shapeOf(i.naturalWidth, i.naturalHeight) - shapeOf(i.width, i.height)) > 0.02)
        .map((image) => image.src),
      withoutWords: images.filter((image) => !image.alt && !onTheLine(image)).length,
      labelled: images.filter((image) => onTheLine(image) && !image.alt && image.closest('a').textContent.trim()).length,
      buttons: [...document.querySelectorAll('.button')].map((button) => ({
        href: button.getAttribute('href'),
        text: button.textContent,
        name: button.getAttribute('aria-label'),
      })),
    };
  })()`);
  const { buttons, ...pictures } = page;
  const allThere = pictures.count === 17 && !pictures.broken.length;
  is('all pictures are there, and have words', allThere && !pictures.withoutWords && pictures.labelled === 4, pictures);

  const ownNames = new Set(buttons.map((button) => button.name)).size === 17;
  const sameStart = buttons.every(({ text, name }) => name.startsWith(text.split(' ')[0]));
  is('seventeen buttons, each with a name of its own', buttons.length === 17 && ownNames && sameStart, buttons);

  const tables = await tablesOfTheCheatSheet({ go, run });
  is('fifteen tables to compare with', tables.length === 15, tables.length);

  for (const { href, name } of buttons) {
    const file = path.posix.join('prints', href);
    const answer = await fetch(site + file, { method: 'HEAD' });
    is(`${file}: is there`, answer.status === 200, answer.status);
    await testFile({ is, file, name, tables });
  }
  await testDesigns({ is });
}

// The words of each table, without what is only for screens: [{ title, words: ['requires { P }', …] }, …]
async function tablesOfTheCheatSheet({ go, run }) {
  await go('cheatsheet/');
  return run(`[...document.querySelectorAll('.block:not(#signs-to-copy)')].map((table) => ({
    title: table.querySelector('h2').textContent,
    words: [...table.querySelectorAll('dt code, dd, .note, .check li, .l > span, figcaption span')].map((element) => {
      const copy = element.cloneNode(true);
      for (const hidden of copy.querySelectorAll('.scr')) hidden.remove();
      return copy.textContent;
    }),
  }))`);
}

async function testFile({ is, file, name, tables }) {
  const place = path.join(SITE, file);
  const wanted = FILES[Object.keys(FILES).find((kind) => file.includes(kind))];
  const data = fs.readFileSync(place);
  is(`${file}: its size is on the button`, name.endsWith(`${(data.length / 1e6).toFixed(1)} MB`), name);

  const isPlain = file.includes('plain');
  const isSheet = file.includes('cheat-sheet');
  if (!isPlain && !isSheet) {
    const white = whiteAtEdges(place);
    is(
      `${file}: colour up to the edge`,
      Object.values(white).every((percent) => percent < 5),
      white,
    );
  }

  const { green, box, lilac } = countCodeColours(place);
  const colours = isPlain ? !green && !box : green > 30 && box > 300 && lilac > 10;
  is(`${file}: code has the colours of the page, or few of them if it is plain`, colours, { green, box, lilac });

  if (file.endsWith('.png')) testPicture({ is, file, data, wanted });
  else testPdf({ is, file, place, data, wanted, tables });
}

function testPicture({ is, file, data, wanted }) {
  const dots = { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  const inDots = (mm) => (mm / 25.4) * 300;
  const rightSize =
    Math.abs(dots.width - inDots(wanted.width)) < 6 && Math.abs(dots.height - inDots(wanted.height)) < 6;
  const perMetre = data.readUInt32BE(data.indexOf('pHYs') + 4);
  is(`${file}: 300 dots per inch, and it says so`, rightSize && perMetre === DOTS_PER_METRE, { ...dots, perMetre });
}

function testPdf({ is, file, place, data, wanted, tables }) {
  const raw = data.toString('latin1');
  const [, ...points] = raw.match(/\/MediaBox ?\[0 0 ([\d.]+) ([\d.]+)\]/);
  const [width, height] = points.map((value) => (value / 72) * 25.4);
  const rightPaper = Math.abs(width - wanted.width) < 0.6 && Math.abs(height - wanted.height) < 0.6;
  is(`${file}: the paper is ${wanted.width} × ${wanted.height} mm`, rightPaper, [round(width), round(height)]);

  const pages = raw.match(/\/Type ?\/Page\b(?!s)/g)?.length;
  is(`${file}: ${wanted.pages} of paper`, pages === wanted.pages, String(pages));
  is(`${file}: says nothing about the computer it was made on`, !tellsAboutComputer(place));

  // A PDF breaks lines and words in other places, so all spaces go before the comparison
  const bare = (text) => text.normalize('NFKC').replace(/[\s\u00ad\f]+/g, '');
  const text = bare(textOf(place));
  const printed = tables.filter(({ title }) => text.includes(bare(title)));
  is(
    `${file}: has ${wanted.tables} tables`,
    printed.length === wanted.tables,
    printed.map((table) => table.title),
  );
  const missing = printed.flatMap((table) => table.words.filter((words) => !text.includes(bare(words))));
  is(`${file}: says the same as the cheat sheet`, !missing.length, missing.slice(0, 5));
}

// The pages that the prints are drawn from
async function testDesigns({ is }) {
  for (const name of Object.keys(PRINTS)) {
    const design = await designPage(name, 'en');
    is(`${name}: nothing on it is only for screens`, !/In words:|class="(scr|copy)"/.test(design));
  }
}

// ---- What people do on the page ----

async function testUse({ is, go, size, run, click, key, cdp, wait, audit }) {
  await size(1366, 800);
  await testDownloads({ is, go, click, cdp, wait });

  await go('cheatsheet/');
  await go('prints/', 500);
  const way = [];
  for (let i = 0; i < 6; i++) {
    await key('Tab');
    way.push(await run(`document.activeElement.getAttribute('href')`));
  }
  const expected = '../index.html #how #poster #desk-mat #mouse-pad #sheet';
  is('Tab goes to the house, then to the parts of the page', way.join(' ') === expected, way);

  for (const id of ['mouse-pad', 'sheet', 'desk-mat', 'poster', 'how']) {
    await run(`scrollTo({ top: 0, behavior: 'instant' })`);
    await click(`.top a[href="#${id}"]`);
    await wait(900);
    const part = await run(`(() => {
      const { top, bottom } = document.getElementById('${id}').getBoundingClientRect();
      const below = document.documentElement.scrollHeight - scrollY - innerHeight;
      return { top, bottom, window: innerHeight, below };
    })()`);
    // the last part can't go up to the top, but then all of it is on the screen
    const atTheEnd = part.below < 2 && part.top >= 0 && part.bottom <= part.window;
    is(`the link at the top jumps to ${id}`, Math.abs(part.top) < 14 || atTheEnd, part);
  }

  await click('.end .go a');
  await wait(400);
  is('the end of the page leads to the cheat sheet', (await run('document.title')) === 'Rattle cheat sheet');
  await click('.tools .more');
  await wait(400);
  is('and the cheat sheet leads back', (await run('document.title')) === 'Rattle for your wall and your desk');

  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('prints/');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  await audit('without JavaScript, everything can be read and hit');
}

async function testDownloads({ is, go, click, cdp, wait }) {
  const folder = path.join(ROOT, '.work', 'prints-test-downloads');
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(folder, { recursive: true });
  await cdp('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: folder });
  await go('prints/', 500);
  for (const href of [
    'rattle-poster-dark.pdf',
    'rattle-mouse-pad-bright.png',
    'rattle-desk-mat-dark.png',
    '../cheatsheet/rattle-cheat-sheet.pdf',
  ]) {
    const original = path.join(SITE, 'prints', href);
    const download = path.join(folder, path.basename(href));
    await click(`.button[href="${href}"]`);
    for (let i = 0; i < 50 && !fs.existsSync(download); i++) await wait(100);
    await wait(150);
    const complete = fs.existsSync(download) && fs.statSync(download).size === fs.statSync(original).size;
    is(`a click downloads ${path.basename(href)}`, complete);
  }
  fs.rmSync(folder, { recursive: true, force: true });
}

// ---- Other languages ----

// The page in a pretend language (xr, see src/shared/pseudo.mjs), as if only the bright poster had been drawn in it
async function testLanguages({ is }) {
  const folder = path.join(ROOT, '.work', 'prints-test-site');
  const translated = ['rattle-poster-bright-xr.pdf', 'poster-bright-xr.webp'];
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(path.join(folder, 'prints'), { recursive: true });
  for (const file of translated) {
    fs.copyFileSync(path.join(SITE, 'prints', file.replace('-xr', '')), path.join(folder, 'prints', file));
  }

  const env = { ...process.env, BUILD_TO: folder, BUILD_LANGS: 'en,xr' };
  execFileSync(process.execPath, ['scripts/build.mjs', 'prints', 'cheatsheet'], { cwd: ROOT, env });
  const html = fs.readFileSync(path.join(folder, 'xr', 'prints', 'index.html'), 'utf8');
  const sheet = fs.readFileSync(path.join(folder, 'xr', 'cheatsheet', 'index.html'), 'utf8');
  is('the cheat sheet uses the translated poster', sheet.includes('src="../../prints/poster-bright-xr.webp"'));
  is('the sheet preview still falls back to English', sheet.includes('src="../../prints/sheet-bright-1.webp"'));
  fs.rmSync(folder, { recursive: true, force: true });

  const links = [...html.matchAll(/(?:href|src)="([^"]+\.(?:pdf|png|webp))"/g)].map(([, link]) => link);
  const inThatLanguage = [...new Set(links.filter((link) => link.includes('-xr')))].sort();
  const expected = translated.map((file) => `../../prints/${file}`).sort();
  is('a file in that language comes first', inThatLanguage.join() === expected.join(), inThatLanguage);

  const others = links.filter((link) => !link.includes('-xr'));
  const there = others.every((link) => fs.existsSync(path.join(SITE, 'xr', 'prints', link)));
  is('the English file comes where there is no other', others.length > 20 && there, others);
}

const PARTS = { sizes: testSizes, files: testFiles, use: testUse, languages: testLanguages };
const asked = process.argv[2];
if (asked && !PARTS[asked])
  throw new Error(`There is no part ${asked}. The parts are ${Object.keys(PARTS).join(', ')}.`);

await test(asked ? `prints ${asked}` : 'prints', async (tools) => {
  await tools.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  for (const part of asked ? [PARTS[asked]] : Object.values(PARTS)) await part(tools);
});

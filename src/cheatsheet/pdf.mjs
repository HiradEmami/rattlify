// Makes the A4 sheets to download, in three styles and every language: npm run build:pdf
// Only some of them: npm run build:pdf -- dark fr
// It needs Chrome (see scripts/chrome.mjs) and the internet, because the fonts come from Google.
import fs from 'node:fs';
import path from 'node:path';
import { openChrome, wait } from '../../scripts/chrome.mjs';
import { startServer } from '../../scripts/server.mjs';
import { SKY, startAgain } from '../shared/figures.mjs';
import { SITE, languages, linksFrom, read, speaks, words, write } from '../shared/site.mjs';
import build from './build.mjs';
import { PDF_STYLES, pdfFile } from './files.mjs';

const STYLESHEETS = {
  bright: ['sheet.css', 'colours.css'],
  dark: ['sheet.css', 'colours.css', 'dark.css'],
  plain: ['sheet.css', 'plain.css'],
};
const MOON = SKY[4].match(/<path d="([^"]+)"/)[1];

// The sheet is one piece of paper. If the words of a language need more room, the letters get smaller until it fits.
const PAGES = 2;
const ZOOM = { biggest: 4, smallest: 2.8, step: 0.1 };

const buildPage = async (lang) => {
  startAgain();
  write('cheatsheet', lang, await build(lang));
};

// 19 December 2026. In English it is written as in Europe, because everybody understands that.
const today = (lang) =>
  new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric' });

async function openPage({ cdp, run }, url) {
  await cdp('Page.navigate', { url });
  // A stylesheet with fonts is there when its media is "all" (see fonts() in shared/site.mjs)
  const isReady = `document.readyState === 'complete' && [...document.querySelectorAll('head > link[rel=stylesheet]')].every((link) => link.media === 'all')`;
  for (let tries = 0; tries < 100; tries++) {
    await wait(100);
    if (await run(isReady)) return;
  }
  throw new Error('The fonts did not come. Is there a connection to the internet?');
}

const countPages = (pdf) => pdf.toString('latin1').match(/\/Type ?\/Page\b(?!s)/g).length;

async function print({ cdp, run }, zoom) {
  await run(`document.documentElement.style.setProperty('--zoom', ${zoom})`);
  const { data } = await cdp('Page.printToPDF', {
    preferCSSPageSize: true,
    printBackground: true,
    scale: 1 / ZOOM.biggest,
    generateDocumentOutline: true,
    generateTaggedPDF: true,
  });
  return Buffer.from(data, 'base64');
}

async function printToFit(browser) {
  let zoom = ZOOM.biggest;
  let pdf = await print(browser, zoom);
  while (countPages(pdf) > PAGES && zoom > ZOOM.smallest) {
    zoom = +(zoom - ZOOM.step).toFixed(2);
    pdf = await print(browser, zoom);
  }
  return { pdf, size: Math.round((zoom / ZOOM.biggest) * 100) };
}

// The browser writes two things into the file that need a correction. Nothing may move in it, so what comes in has to be
// as long as what goes out.
function correct(pdf) {
  const sameLength = (before, after) => after.padEnd(before.length);
  const text = pdf
    .toString('latin1')
    // its own long name as the program that made the file
    .replace(/\/Creator \((?:\\.|[^\\)])*\)/, (before) =>
      sameLength(before, '/Creator (Unofficial Rattle cheat sheet)'),
    )
    // the title of a part that starts a column is twice in its bookmark: TacticsTactics
    .replace(/\/Title \((.+)\1\)/g, (before, title) => sameLength(before, `/Title (${title})`))
    // the same for titles with other letters than English has, which stand there as numbers
    .replace(/\/Title <FEFF((?:[0-9A-F]{4})+)\1>/g, (before, title) => sameLength(before, `/Title <FEFF${title}>`));
  return Buffer.from(text, 'latin1');
}

async function makePdf(browser, server, style, lang) {
  const { title, parts, paper } = await words('cheatsheet', lang);
  const address = linksFrom('cheatsheet', 'en').inLanguage(lang);
  await openPage(browser, new URL(address, `${server.url}cheatsheet/`).href);

  const options = {
    css: STYLESHEETS[style].map((file) => read('cheatsheet', `pdf/${file}`)).join('\n'),
    words: { ...paper, madeOn: paper.madeOn(today(lang)) },
    signsTitle: parts['signs-to-copy'].title,
    moon: style === 'dark' ? MOON : '',
    screenColours: style !== 'plain',
  };
  await browser.run(`${read('cheatsheet', 'pdf/page.js')}\npreparePdf(${JSON.stringify(options)})`);

  const { pdf, size } = await printToFit(browser);
  const file = pdfFile(style, lang);
  fs.mkdirSync(path.dirname(path.join(SITE, file)), { recursive: true });
  fs.writeFileSync(path.join(SITE, file), correct(pdf));

  const pages = countPages(pdf);
  console.log(`${file}  “${title}”  ${Math.round(pdf.length / 1000)} KB, ${pages} pages, letters at ${size}%`);
  if (pages > PAGES) {
    console.log(`  This is too long for one sheet of paper. Make the longest texts in text/${lang}.mjs shorter.`);
    process.exitCode = 1;
  }
}

const asked = process.argv.slice(2);
const translated = Object.keys(languages()).filter((lang) => speaks('cheatsheet', lang));
const unknown = asked.filter((word) => !PDF_STYLES.includes(word) && !translated.includes(word));
if (unknown.length) throw new Error(`What is ${unknown.join(', ')}? Styles: ${PDF_STYLES}. Languages: ${translated}.`);
const chosen = (all) => (asked.some((word) => all.includes(word)) ? all.filter((word) => asked.includes(word)) : all);

const server = await startServer();
const browser = await openChrome({ profile: 'cheatsheet-pdf' });
try {
  for (const lang of chosen(translated)) {
    await buildPage(lang);
    for (const style of chosen(PDF_STYLES)) await makePdf(browser, server, style, lang);
    // The button on the page leads to the PDF in its language, as soon as there is one
    if (lang !== 'en') await buildPage(lang);
  }
} finally {
  await browser.close();
  server.close();
}

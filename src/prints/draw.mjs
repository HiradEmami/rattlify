// Draws the prints: the PDF and the PNG to download, and the small pictures that the page shows.
//   npm run build:prints                           everything, in every language that has the words for it
//   npm run build:prints -- poster-dark            only this one, in every language
//   npm run build:prints -- poster-dark sheets fr  only these, only in French
// "sheets" makes the small pictures of the A4 sheets. Their PDFs have to be there already: npm run build:pdf
// Afterwards run npm run build -- prints, because the page says how big the files are.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { openChrome, wait } from '../../scripts/chrome.mjs';
import { ROOT, SITE, languages, read, speaks } from '../shared/site.mjs';
import { DESIGNS, PRINTS, designPage } from './designs.mjs';
import { STYLES, find, printFile, sheetFile, smallPicture, smallSheet } from './files.mjs';
import { withDotsPerInch } from './png.mjs';
import { poppler } from './poppler.mjs';

const WORK = path.join(ROOT, '.work', 'prints');
const MM_PER_INCH = 25.4;
const SCREEN = 96; // dots per inch, as CSS counts them
const PRINTER = 300;
// Chrome puts letters and lines on a grid that is too coarse for paper. So the page is laid out four times as big, and
// the picture and the PDF make it small again.
const ZOOM = 4;
const SHEET_PICTURE = { width: 620, height: 877 };

const inches = (mm) => mm / MM_PER_INCH;
const megabytes = (file) => `${(file.length / 1e6).toFixed(1)} MB`;

function save(file, data) {
  const place = path.join(SITE, file);
  fs.mkdirSync(path.dirname(place), { recursive: true });
  fs.writeFileSync(place, data);
}

// What was asked for: names of prints, "sheets", and codes of languages, in any order
function readArguments(asked) {
  const names = [...Object.keys(PRINTS), 'sheets'];
  const langs = Object.keys(languages());
  const wrong = asked.find((word) => !names.includes(word) && !langs.includes(word));
  if (wrong) {
    throw new Error(`There is no ${wrong}. The prints are ${names.join(', ')}, and the languages ${langs.join(', ')}.`);
  }
  const some = (list) => {
    const chosen = list.filter((word) => asked.includes(word));
    return chosen.length ? chosen : list;
  };
  return { names: some(names), langs: some(langs) };
}

const setWindow = (chrome, width, height, deviceScaleFactor = 1) =>
  chrome.cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile: false });

async function openFile(chrome, file) {
  await chrome.cdp('Page.navigate', { url: pathToFileURL(file).href });
  while ((await chrome.run('document.readyState')) !== 'complete') await wait(100);
  await wait(300);
}

async function drawPrint(chrome, name, lang) {
  const { what, style } = PRINTS[name];
  const { width, height, columns, pairs, biggest, picture } = DESIGNS[what];

  // You can open this page in a browser too, but only fitTables() gives the letters their size
  const page = path.join(WORK, `${name}-${lang}.html`);
  fs.mkdirSync(WORK, { recursive: true });
  fs.writeFileSync(page, await designPage(name, lang));

  const paper = { width: Math.round(inches(width) * SCREEN), height: Math.round(inches(height) * SCREEN) };
  const big = { width: paper.width * ZOOM, height: paper.height * ZOOM };
  await setWindow(chrome, big.width, big.height);
  await openFile(chrome, page);
  await chrome.run(`document.documentElement.style.zoom = ${ZOOM}`);
  const options = JSON.stringify({ columns, pairs, biggest });
  const { points, fits, tooWide } = await chrome.run(`${read('prints', 'fit.js')}\nfitTables(${options})`);
  if (!fits) throw new Error(`${name} (${lang}): the tables don’t fit on the paper, not even with tiny letters`);
  if (tooWide.length) console.warn(`${name} (${lang}): too wide for its place: ${tooWide.join(' / ')}`);

  // scale: 1 is a picture with as many pixels as the paper has on a screen
  const photo = async (scale, options) => {
    await setWindow(chrome, big.width, big.height, scale / ZOOM);
    return finishedPhoto(chrome, { ...options, clip: { x: 0, y: 0, ...big, scale: 1 } });
  };
  const png = withDotsPerInch(await photo(PRINTER / SCREEN), PRINTER);
  const small = await photo(picture / paper.width, { format: 'webp', quality: 82 });
  const pdf = await printPdf(chrome, width, height);

  save(printFile(what, style, 'png', lang), png);
  save(printFile(what, style, 'pdf', lang), pdf);
  save(smallPicture(what, style, lang), small);
  console.log(`${name} (${lang}): letters of ${points} points, PDF ${megabytes(pdf)}, PNG ${megabytes(png)}`);
}

// Chrome draws a big picture in pieces, and a photo that comes too early has a white hole where a piece is missing.
// So it takes photos until two in a row are the same.
async function finishedPhoto(chrome, options) {
  let before;
  for (let i = 0; i < 20; i++) {
    await wait(200);
    const photo = await chrome.photo(options);
    if (before?.equals(photo)) return photo;
    before = photo;
  }
  throw new Error('Chrome draws something else every time');
}

async function printPdf(chrome, width, height) {
  const { data } = await chrome.cdp('Page.printToPDF', {
    paperWidth: inches(width),
    paperHeight: inches(height),
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    scale: 1 / ZOOM,
    printBackground: true,
    generateTaggedPDF: true, // for screen readers
  });
  const pdf = Buffer.from(data, 'base64').toString('latin1');
  const pages = pdf.match(/\/Type ?\/Page\b(?!s)/g).length;
  if (pages !== 1) throw new Error(`The PDF has ${pages} pages instead of one`);

  // Chrome writes its own long name into the file. Here comes something useful instead, just as long, because
  // a PDF counts its bytes.
  const creator = pdf.match(/\/Creator \((?:\\.|[^\\)])*\)/)[0];
  const ours = '/Creator (Unofficial Rattle cheat sheet)'.padEnd(creator.length);
  return Buffer.from(pdf.replace(creator, ours), 'latin1');
}

async function drawSheets(chrome, lang) {
  for (const style of STYLES.sheet) {
    const pdf = find(sheetFile(style, lang));
    if (!pdf) {
      console.warn(`sheets (${lang}): site/${sheetFile(style, lang)} isn’t there yet. Make it with npm run build:pdf`);
      continue;
    }
    // Poppler makes a big picture of each side, and Chrome makes it small: that is sharper than a small one at once
    const picture = `sheet-${style}-${lang}`;
    fs.mkdirSync(WORK, { recursive: true });
    poppler('pdftoppm', ['-r', 200, '-png', pdf, path.join(WORK, picture)]);
    for (const side of [1, 2]) {
      const { width, height } = SHEET_PICTURE;
      const page = path.join(WORK, 'sheet.html');
      fs.writeFileSync(
        page,
        `<!DOCTYPE html>
<style>body { margin: 0 } img { display: block; width: ${width}px; height: ${height}px }</style>
<img src="${picture}-${side}.png">`,
      );
      await setWindow(chrome, width, height);
      await openFile(chrome, page);
      await chrome.run('document.images[0].decode()');
      save(smallSheet(style, side, lang), await finishedPhoto(chrome, { format: 'webp', quality: 80 }));
    }
    console.log(`sheet-${style} (${lang}): two small pictures`);
  }
}

const { names, langs } = readArguments(process.argv.slice(2));
// A print needs the words of this page and the tables of the cheat sheet
const hasWords = (lang) => speaks('prints', lang) && speaks('cheatsheet', lang);
const without = langs.filter((lang) => !hasWords(lang));
if (without.length)
  console.log(`Not drawn, because the prints or the cheat sheet aren’t translated: ${without.join(', ')}`);

const chrome = await openChrome({ profile: 'draw-prints', args: ['--hide-scrollbars'] });
try {
  for (const lang of langs.filter(hasWords)) {
    for (const name of names) {
      if (name === 'sheets') await drawSheets(chrome, lang);
      else await drawPrint(chrome, name, lang);
    }
  }
} finally {
  await chrome.close();
}

// The files on the page with the prints: what they are called, and where they are.
// A print in another language has the code of the language at the end: rattle-poster-bright-fr.pdf
import fs from 'node:fs';
import path from 'node:path';
import { pdfFile } from '../cheatsheet/files.mjs';
import { ROOT, SITE } from '../shared/site.mjs';

// What there is to print, and in which styles. "sheet" is the cheat sheet itself, on A4.
export const STYLES = {
  poster: ['bright', 'dark', 'plain'],
  'desk-mat': ['bright', 'dark'],
  'mouse-pad': ['bright', 'dark'],
  sheet: ['bright', 'dark', 'plain'],
};

const ending = (lang) => (lang === 'en' ? '' : `-${lang}`);

// format: pdf or png
export const printFile = (what, style, format, lang) => `prints/rattle-${what}-${style}${ending(lang)}.${format}`;

// The A4 sheets are made by the cheat sheet, so it says where they are: sheetFile('dark', 'fr')
export const sheetFile = pdfFile;

// The small pictures on the page. A sheet has two, one for each side of the paper.
export const smallPicture = (what, style, lang) => `prints/${what}-${style}${ending(lang)}.webp`;
export const smallSheet = (style, side, lang) => `prints/sheet-${style}-${side}${ending(lang)}.webp`;

// Where a finished file is on this computer, or undefined. A test that builds into a folder of its own
// still finds the files of the real site.
export const find = (file) =>
  [SITE, path.join(ROOT, 'site')].map((site) => path.join(site, file)).find((place) => fs.existsSync(place));

// The file in this language, or in English as long as nobody has drawn it: inLanguage((lang) => sheetFile('dark', lang), 'fr')
export function inLanguage(nameIn, lang) {
  const file = [nameIn(lang), nameIn('en')].find(find);
  if (!file)
    throw new Error(`site/${nameIn('en')} is missing. Make it first: npm run build:pdf, then npm run build:prints`);
  return file;
}

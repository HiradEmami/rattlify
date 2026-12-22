// The poster, the mouse pad and the desk mat: what is on them and where. designs.css says how it looks, landscape.mjs
// draws what is behind the words, and draw.mjs makes the files.
// The tables come from the finished cheat sheet, so a print always says the same as the page.
import cheatSheet from '../cheatsheet/build.mjs';
import { htmlTag, languageStyle, read, words } from '../shared/site.mjs';
import { STYLES } from './files.mjs';
import { landscape, placesOf } from './landscape.mjs';

const far = (x, width, height) => ({ x, width, height });
const near = (x, width, height) => ({ x, width, height, near: true });

const POSTER_MOUNTAINS = {
  ground: 196,
  scale: 1,
  list: [far(-60, 200, 92), far(112, 150, 64), far(250, 210, 104), near(30, 110, 36), near(196, 96, 44)],
};
const MOUSE_PAD_MOUNTAINS = {
  ground: 185,
  scale: 0.46,
  list: [far(-54, 202.5, 56), far(175.5, 162, 44), far(318.6, 229.5, 64), near(81, 108, 22), near(445.5, 94.5, 26)],
};
const DESK_MAT_MOUNTAINS = {
  ground: 366,
  scale: 1.1,
  list: [
    far(-60, 200, 74),
    far(150, 160, 52),
    far(300, 240, 84),
    far(560, 180, 56),
    far(690, 200, 78),
    near(100, 90, 26),
    near(470, 120, 34),
    near(650, 90, 30),
  ],
};

// width, height: the paper, in millimetres, as all numbers in "behind"
// tables: which parts of the cheat sheet, by their id, in this order
// columns: how many. The tables go where they fit best; with pairs they stand two by two, each as high as its neighbour.
// biggest: letters of the tables never get bigger than this, in points. How big they really are: see fit.js
// picture: how many pixels wide the small picture for the page is
// dark (in "starry"): no star in these places [left, top, right, bottom], because there are words, or the moon
export const DESIGNS = {
  poster: {
    width: 420,
    height: 594,
    tables: [
      'one-function-three-files',
      'promises',
      'marks-above-a-function',
      'names-in-a-contract',
      'what-a-contract-sees',
      'saying-it-in-logic',
      'antt-the-language-of-specs',
      'rattle-asks-for-a-proof-here',
      'tactics',
      'before-you-call-it-done',
    ],
    columns: 3,
    biggest: 14,
    picture: 760,
    behind: {
      light: { x: 312, y: 44, radius: 17 },
      clouds: [
        { x: 196, y: 34, scale: 0.62 },
        { x: 398, y: 78, scale: 0.8 },
      ],
      starry: {
        throws: 90,
        height: 176,
        dark: [[18, 36, 272, 112], [18, 126, 194, 156], [284, 18, 342, 72], ...placesOf(POSTER_MOUNTAINS)],
      },
      mountains: POSTER_MOUNTAINS,
      layers: [194, 300, 396, 492],
      ra: { x: 349, ground: 199, scale: 2 },
    },
  },
  'mouse-pad': {
    width: 235,
    height: 197,
    tables: ['promises', 'names-in-a-contract', 'saying-it-in-logic', 'marks-above-a-function'],
    columns: 2,
    pairs: true,
    biggest: 10,
    picture: 760,
    behind: {
      light: { x: 153, y: 161, radius: 5.5 },
      starry: {
        throws: 200,
        height: 176,
        dark: [
          [9, 9, 226, 150],
          [9, 150, 88, 180],
          [140, 149, 168, 173],
        ],
      },
      mountains: MOUSE_PAD_MOUNTAINS,
      layers: [183.5],
      ra: { x: 212, ground: 186, scale: 0.55 },
    },
  },
  'desk-mat': {
    width: 900,
    height: 400,
    tables: 'all',
    columns: 7,
    biggest: 13,
    picture: 1368,
    behind: {
      light: { x: 640, y: 296, radius: 14 },
      starry: {
        throws: 420,
        height: 345,
        dark: [[14, 14, 886, 264], [14, 280, 170, 328], [612, 270, 668, 322], ...placesOf(DESK_MAT_MOUNTAINS)],
      },
      mountains: DESK_MAT_MOUNTAINS,
      layers: [364],
      ra: { x: 222, ground: 367, scale: 1.5 },
    },
  },
};

// Every print by its name: { 'poster-bright': { what: 'poster', style: 'bright' }, … }
export const PRINTS = Object.fromEntries(
  Object.keys(DESIGNS).flatMap((what) => STYLES[what].map((style) => [`${what}-${style}`, { what, style }])),
);

// The cheat sheet in one language: its fonts, and its tables by their id. It is built once for all prints.
const sheets = new Map();
function sheetIn(lang) {
  if (!sheets.has(lang)) sheets.set(lang, cheatSheet(lang).then(takeApart));
  return sheets.get(lang);
}

const PART = /<section class="block" id="([^"]+)"><header><h2>(.*?)<\/h2>.*?<\/header>([\s\S]*?)<\/section>/g;
const COPY_BUTTON = /<button type="button" class="copy"[^>]*>[^<]*<\/button>/g;
const ONLY_FOR_SCREENS = /<span class="scr" hidden>.*?<\/span>/g; // signs in words, for a screen reader
const FONTS = /<link rel="stylesheet" media="print"[^>]* href="([^"]+)"/g;

function takeApart(sheet) {
  const tables = {};
  for (const [, id, title, inside] of sheet.matchAll(PART)) {
    const table = inside.replace(COPY_BUTTON, '').replace(ONLY_FOR_SCREENS, '');
    if (/class="(copy|scr)"/.test(table)) throw new Error(`There is still something for screens in the table ${id}`);
    tables[id] = `<section class="block" id="${id}"><h2>${title}</h2>${table}</section>`;
  }
  delete tables['signs-to-copy']; // nobody can copy from paper
  const fonts = [...sheet.matchAll(FONTS)].map(([, href]) => `<link rel="stylesheet" href="${href}">`).join('\n');
  return { tables, fonts };
}

// One print as a page of its own, for draw.mjs
export async function designPage(name, lang) {
  const { what, style } = PRINTS[name];
  const design = DESIGNS[what];
  const text = (await words('prints', lang)).onThePrints[what];
  const { tables, fonts } = await sheetIn(lang);

  const wanted = design.tables === 'all' ? Object.keys(tables) : design.tables;
  const missing = wanted.find((id) => !tables[id]);
  if (missing) throw new Error(`The cheat sheet has no table ${missing}`);

  // The drawing is a millimetre bigger than the paper, so that no white line shows at its edge
  const { width, height } = design;
  const drawing = `<svg class="behind" viewBox="0 0 ${width + 1} ${height + 1}" aria-hidden="true">${landscape(design, design.behind)}</svg>`;

  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<title>${text.title}</title>
${fonts}
<style>
${read('prints', 'designs.css')}</style>${languageStyle(lang)}
</head>
<body>
<div class="paper ${what}" data-style="${style}" style="--width: ${width}mm; --height: ${height}mm">
<div class="page">
${drawing}
<h1>Rattle</h1>
${text.promise ? `<p class="promise">${text.promise}</p>` : ''}
<p class="fine-print">${text.finePrint}</p>
<div class="tables">${wanted.map((id) => tables[id]).join('')}</div>
</div>
</div>
</body>
</html>
`;
}

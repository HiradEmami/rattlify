// "Five languages, one bridge": the page where five programming languages meet a plank that is missing.
// page.mjs has the markup, text/ the words, style.css and screens.css the looks, script/ everything that moves.
import * as site from '../shared/site.mjs';
import { main } from './page.mjs';
import { OTHERS } from './samples.mjs';

// All scripts share one scope and run in this order
const SCRIPTS = [
  'tools', // small helpers and the list of the five languages
  'sound',

  // the drawings
  'walker',
  'canyon',

  // the bridge at the top of the page
  'poses', // where a walker is at which second
  'scenes', // the five scenes, and how to put a pose into them
  'crossing', // sends the walkers off and keeps them moving
  'planks', // the six buttons, and sliding along them
  'swipe', // small screens: one scene at a time
  'framing', // fits the scenes into the window and starts them
  'eyes', // everybody watches your finger

  // the parts below it
  'counter',
  'judge',
  'stars',
  'when',
  'price',
  'pick',
  'flick', // phones: scrolling comes to rest at the beginning of a part
];

// Of all words only those that the scripts use: T.bridge.found in a script takes found from the part bridge
const wordsFor = (scripts, text) => {
  const used = {};
  for (const [place, part, name] of scripts.matchAll(/\bT\.(\w+)\.(\w+)/g)) {
    const words = text[part]?.[name];
    if (!words) throw new Error(`${place} is missing in the texts of the bridge page`);
    (used[part] ??= {})[name] = words;
  }
  return used;
};

const FONTS = 'https://fonts.googleapis.com/css2';

// Languages whose letters are not in the page's own fonts bring fonts along
const moreFonts = (lang) => {
  const { fonts } = site.languages()[lang];
  return fonts ? `\n<link rel="stylesheet" href="${FONTS}?${fonts.google}&display=swap">` : '';
};

export default async function build(lang) {
  const text = await site.words('bridge', lang);
  const startPage = site.linksFrom('bridge', lang).to('start');
  const menu = site.languageMenu('bridge', lang, text.language);
  const scripts = SCRIPTS.map((name) => site.read('bridge', `script/${name}.js`)).join('\n');

  // The first two font files have only the few mathematical signs that the samples of code need
  return `<!DOCTYPE html>
${site.htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${text.title}</title>
<meta name="description" content="${text.description}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}?family=Fira+Code:wght@500&text=%E2%84%95%E2%89%A1%CE%BB%E2%86%92&display=swap">
<link rel="stylesheet" href="${FONTS}?family=STIX+Two+Math&text=%E2%86%A6%E2%A6%83%E2%A6%84%F0%9D%93%81&display=swap">
<link rel="stylesheet" href="${FONTS}?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap">${moreFonts(lang)}
<style>
${site.read('bridge', 'style.css')}
${site.read('bridge', 'screens.css')}</style>${site.languageStyle(lang)}
</head>
<body>
${main(text, startPage, menu)}

<script>
{
${site.wordsForScript(wordsFor(scripts, text))}
const SAMPLES = ${site.toScript(OTHERS)};

${scripts}}
</script>
</body>
</html>
`;
}

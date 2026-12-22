// Builds the page of the game Stampede! from its parts:
//   text/en.mjs   all words, for translators
//   page.mjs      the markup, and scenery.mjs its pictures
//   colours.css, style.css
//   script/       the game itself, in files with one job each
import { read, olderDark, linksFrom, toScript, words, wordsForScript } from '../shared/site.mjs';
import { drawIcons, drawLazyHelper, drawRa, drawSky } from './scenery.mjs';
import { pageHtml } from './page.mjs';

// The files of the script stand one after the other in the page, as if they were one file. So they share all names.
// tools.js has to be the first and main.js the last, because it starts the game.
const SCRIPT = [
  'tools', // short names, numbers and luck
  'difficulty', // every number that makes the game easy or hard
  'rules', // the rules on the signs
  'saved', // what the browser remembers
  'view', // where things are, day and night, fonts
  'state', // what is going on at this moment
  'sending', // who comes next
  'taps', // what the player does
  'moving', // what happens while time goes by
  'effects', // dust, confetti and words that fly up
  'finale', // the big stampede
  'journey', // the steps of a game, from wave to wave
  'draw', // one picture
  'draw-place', // the road and the bridge
  'draw-runners',
  'code', // code with colours
  'sound', // sounds and music
  'page', // the sign, Ra and the points
  'cards',
  'main', // buttons, taps, keys and the clock
];

export default async function build(lang) {
  const text = await words('game', lang);
  const links = linksFrom('game', lang);
  const pictures = { lazyHelper: drawLazyHelper(), sky: drawSky(), ra: drawRa(), icons: drawIcons() };
  const script = [
    wordsForScript(text.script),
    `const LINKS = ${toScript({ learn: links.to('learn') })};`,
    `const LAZY_SVG = ${toScript(pictures.lazyHelper)};`,
    ...SCRIPT.map((file) => read('game', `script/${file}.js`)),
  ].join('\n');
  new Function(script); // stops the build if there is a slip in it

  const colours = read('game', 'colours.css');
  const style = `${colours}${olderDark(colours, true)}\n${read('game', 'style.css')}`;
  return pageHtml({ lang, text, links, pictures, style, script });
}

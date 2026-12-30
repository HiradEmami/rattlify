// The markup of the page. Everything that changes while the game runs is filled in by script/page.js and script/cards.js.
import { ICON, about, credit, fonts, htmlTag, languageMenu, languageStyle } from '../shared/site.mjs';
import { oneLine } from './scenery.mjs';

const GOOGLE = 'https://fonts.googleapis.com/css2?family=';
const MAIN_FONTS = `${GOOGLE}Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap`;
// From two more fonts the page loads only the few signs that it needs: 0123456789+,? on the runners, and ≢≡≤× in the rules.
const FEW_SIGNS = [
  `${GOOGLE}Nunito:wght@900&text=0123456789%2B,%3F%20&display=swap`,
  `${GOOGLE}STIX+Two+Math&text=%E2%89%A2%E2%89%A1%E2%89%A4%C3%97&display=swap`,
];
const lateStylesheet = (href) => `<link rel="stylesheet" media="print" onload="this.media='all'" href="${href}">`;

export function pageHtml({ lang, text, links, pictures, style, script }) {
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${about('game', lang, text)}
${ICON}
${fonts(MAIN_FONTS, lang)}
${FEW_SIGNS.map(lateStylesheet).join('\n')}
<style>
${style}</style>${languageStyle(lang)}
<script>
${THEME_SCRIPT}</script>
</head>
<body>
<div class="sky" aria-hidden="true">${pictures.sky}</div>
<canvas role="img" aria-label="${text.labels.canvas}"></canvas>
<div id="sign"></div>
<div id="steps" aria-hidden="true"></div>
${barHtml(lang, text, links, pictures.icons)}
${titleHtml(text)}
${footHtml(text, links)}
${raHtml(text, pictures.ra)}
<div id="card" role="dialog" aria-labelledby="card-name" hidden></div>
${noScriptHtml(text.noScript, links)}
<script>
${script}</script>
</body>
</html>
`;
}

// The theme that somebody has chosen in the course. It is set before anything is drawn, so that nothing flashes.
const THEME_SCRIPT = `document.documentElement.classList.add('js');
try {
  const theme = JSON.parse(localStorage.getItem('learn-rattle.theme'));
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {}
`;

// The bar at the top: pause, planks, points and sound. On the first screen a way home instead of pause, and the languages.
const barHtml = (lang, text, links, icons) =>
  oneLine(`<div id="bar">
    <a id="home" class="round" href="${links.to('start')}" aria-label="${text.startPage}">${icons.home}</a>
    <button type="button" id="pause" class="round" data-act="pause" aria-label="${text.labels.pause}">${icons.pause}</button>
    <div id="planks" role="img"></div>
    <div class="points"><span id="mult" hidden></span><span id="score"></span></div>
    <button type="button" id="mute" class="round" data-act="mute" aria-label="${text.script.sound}" aria-pressed="true">${icons.sound}</button>
    ${languagesHtml(lang, text.language, icons.globe)}
  </div>`);

// A round button that opens the list of languages. There is no room for a long row of names on a small phone.
function languagesHtml(lang, label, icon) {
  const menu = languageMenu('game', lang, label);
  return (
    menu &&
    `<details id="languages"><summary class="round" aria-label="${label}">${icon}</summary><div class="game-menu">${menu}${credit('game', lang)}</div></details>`
  );
}

const titleHtml = (text) => `<main id="title">
<h1>Stampede!</h1>
<p>${text.intro}</p>
<button type="button" class="button first big" data-act="play">${text.play}</button>
${oneLine(`<div class="row">
  <button type="button" data-act="slow" class="plain switch" aria-pressed="false">${text.script.slower}</button>
  <button type="button" data-act="straight" id="straight" class="plain" hidden>${text.endlessRounds}</button>
</div>`)}
<p id="best"></p>
</main>`;

const footHtml = (text, links) =>
  oneLine(`<nav id="foot" aria-label="${text.labels.otherPages}">
    <a href="${links.to('puzzles')}">${text.puzzles}</a>
    <a href="${links.to('start')}">${text.startPage}</a>
  </nav>`);

// Ra with the proof she is writing. She is the button, and what she says stands next to her.
const raHtml = (text, ra) =>
  oneLine(`<div id="ra">
    <p id="say" role="status" hidden></p>
    <button type="button" id="prove" data-act="prove" aria-disabled="true">
      ${ra}<b>${text.script.prove.button}</b><span id="stamps" aria-hidden="true"></span>
    </button>
  </div>`);

const noScriptHtml = (text, links) =>
  oneLine(`<noscript>
    <h1>Stampede!</h1>
    <p>${text.why}</p>
    <p><a href="${links.to('start')}">${text.link}</a></p>
  </noscript>`);

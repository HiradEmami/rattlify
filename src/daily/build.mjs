import {
  ADDRESS,
  ICON,
  PAGES,
  about,
  credit,
  fonts,
  htmlTag,
  languageMenu,
  languageStyle,
  languages,
  linksFrom,
  olderDark,
  read,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { icon } from '../break/scene.mjs';
import { vault, badge } from './scene.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';
const css = read('shared', 'activity.css') + read('daily', 'style.css');
const inline = (folder, file) => read(folder, file).replace(/^export /gm, '');

export default async function build(lang) {
  const { to } = linksFrom('daily', lang);
  const text = await words('daily', lang);
  const t = text.script;
  const menu = languageMenu('daily', lang, text.language);
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.daily;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('daily', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try { const mode = JSON.parse(localStorage.getItem('learn-rattle.theme')); if (mode) document.documentElement.dataset.theme = mode; } catch {}
</script>
</head>
<body>
<header>
<div class="wrap">
<div class="toolbar">
<a class="home" href="${to('start')}" aria-label="${text.home}" title="${text.home}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${text.language} · ${languages()[lang].name}">${icon('globe')}<bdi>${languages()[lang].name}</bdi></summary>${menu}</details>` : ''}
<button id="share" aria-haspopup="dialog" hidden>${icon('share')}<span></span></button>
</div>
<div class="hero"><div><h1>${text.title}</h1><p>${text.description}</p></div>${vault()}</div>
</div>
</header>
<noscript><p class="wrap">${text.noScript}</p></noscript>
<main class="wrap" hidden>
<div class="day">
<span>${badge('calendar')}<time></time></span>
<span>${badge('flame')}${text.streak} <bdi id="streak"></bdi></span>
<span>${badge('clock')}${text.next} <bdi id="timer" dir="ltr"></bdi></span>
</div>
<p class="note" id="target" hidden><strong>${t.target}</strong> <bdi id="beat"></bdi></p>
<p class="note" id="archive" hidden>${t.practice} <button id="today">${t.today}</button></p>
<p class="note" id="unknown" hidden>${t.unknown}</p>
<p class="note" id="temporary" hidden>${t.noSave}</p>
<div class="desk">
<section class="paper" aria-labelledby="jobTitle">
<h2 id="jobTitle">${text.job}</h2>
<p id="job"></p>
<div class="inputs" dir="ltr"><code>a = <b id="a"></b></code><code>b = <b id="b"></b></code></div>
<h2>${text.rules}</h2>
<ol id="promises"></ol>
<button id="hint">${icon('hint')}${text.hint}</button>
<p id="clue" tabindex="-1" hidden></p>
</section>
<section class="safe" id="play" aria-labelledby="pick">
<div class="readout"><code dir="ltr">return <b id="number">?</b></code><span>${text.score} <bdi id="tries"></bdi></span></div>
<h2 id="pick">${text.pick}</h2>
<div id="keys" dir="ltr"></div>
<button class="primary" id="submit">${badge('key')}${text.submit}</button>
<p id="message" tabindex="-1" role="status"></p>
</section>
<section class="safe" id="win" aria-labelledby="unlocked" hidden tabindex="-1">
<h2 id="unlocked">${t.won}</h2>
<div class="pair" dir="ltr"><code id="winner"></code><code id="correct"></code></div>
<p id="why"></p>
<div class="fix"><strong>${text.stronger}</strong><code id="fix" dir="ltr"></code></div>
<div id="tiles" aria-hidden="true"></div>
<p id="stats"></p>
<button class="primary" aria-haspopup="dialog" id="share-win">${icon('share')}${t.result}</button>
</section>
</div>
<footer><a href="${to('break')}">${text.more} ${icon('back')}</a></footer>
</main>
<dialog aria-labelledby="sheet-title">
<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form>
<h2 id="sheet-title"></h2>
<p>${t.private}</p>
<textarea dir="auto" rows="5" readonly aria-labelledby="sheet-title" spellcheck="false"></textarea>
<div class="actions"><button class="primary" data-copy>${t.copy}</button><button data-send hidden>${icon('share')}${t.send}</button></div>
<p role="status"></p>
</dialog>
<script>
${wordsForScript(t)}
const ONLINE=${JSON.stringify(online)};
const TITLE=${JSON.stringify(text.title)};
const SCORE=${JSON.stringify(text.score)};
${inline('shared', 'results.js')}
${inline('daily', 'rounds.js')}
${read('daily', 'page.js')}
</script>
${credit('daily', lang)}
</body>
</html>
`;
}

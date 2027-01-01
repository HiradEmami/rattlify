import {
  ADDRESS,
  ICON,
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
import { prepare } from './prepare.mjs';
import { icon, scene } from './art.mjs';
import { levels } from './game.js';
const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('mutations', 'style.css');
const inline = (file) =>
  read('mutations', file)
    .replace(/^import \{[^}]*\} from '\.\/game\.js';\n/gm, '')
    .replace(/^export /gm, '');
export default async function build(lang) {
  const t = await words('mutations', lang);
  const { to } = linksFrom('mutations', lang);
  const menu = languageMenu('mutations', lang, t.language);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'mutations/';
  const close = `<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('mutations', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header>
${scene}
<div class="wrap">
<div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary title="${t.language}" aria-label="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>
<button id="share" aria-label="${t.share}">${icon('link')}<span>${t.share}</span></button>
</div></div>
<div class="intro"><h1>${t.title}</h1><p>${t.intro}</p></div>
</div></header>
<noscript><p class="wrap">${t.noScript}</p></noscript>
<main class="wrap" hidden>
<p id="message" hidden role="status"></p>
<div class="board">
<div class="bar">
<div class="modes" role="group" aria-label="${t.mode}">
<button id="practice">${icon('practice')}${t.practice}</button>
<button id="survival">${icon('heart')}${t.survival}</button>
</div>
<div class="levels" role="group" aria-label="${t.difficulty}">
${levels.map((level, i) => `<button data-level="${i}"><i aria-hidden="true">${'<b></b>'.repeat(i + 1)}</i>${t.levels[level]}</button>`).join('')}
</div>
<div id="health" hidden><b></b><span role="img">${icon('heart').repeat(3)}</span></div>
</div>
<div class="work">
<section class="source" dir="ltr">
<div class="file">${icon('code')}<bdi></bdi><span id="badge"></span></div>
<div id="listing">
<code id="signature"></code>
<div id="lines"></div>
<code id="body"></code>
</div>
</section>
<section class="challenge">
<div class="round"><strong id="round"></strong><div id="dots" aria-hidden="true"></div></div>
<div class="copy" aria-live="polite" aria-atomic="true">
<h2 id="title"></h2>
<p id="goal"></p>
</div>
<div id="prompt">
<h3>${icon('eye')}${t.ready}</h3>
<p>${t.study}</p>
</div>
<div id="hunt" hidden>
<div id="timer" hidden><span>${icon('clock')}<b></b></span><div><i></i></div></div>
<p id="bonus">${t.bonus}</p>
</div>
<div id="evidence" hidden aria-live="polite">
<h3>${icon('flask')}<span>${t.test}</span><code dir="ltr"></code></h3>
<p>${t.was}<b id="before"></b></p>
<p>${t.now}<b id="after"></b></p>
</div>
<button class="primary" id="mutate">${icon('bolt')}${t.mutate}</button>
<button class="secondary" id="test">${icon('flask')}${t.getTest}</button>
<button class="primary" id="next"><span></span>${icon('next')}</button>
<a id="lab" href="${to('playground')}" target="_blank" rel="noopener">${icon('code')}${t.lab} ↗</a>
</section>
</div>
<section id="final" hidden>
<div class="medal">${icon('trophy')}</div>
<h2 tabindex="-1"></h2>
<p></p>
<b></b>
<div id="marks" aria-hidden="true"></div>
<div class="end-actions"><button class="secondary" id="replay">${icon('reset')}${t.replay}</button>
<button class="primary" id="new">${icon('bolt')}${t.new}</button>
<button class="secondary" id="send">${icon('link')}${t.shareResult}</button></div>
</section>
<div class="stats">
<div class="score">${icon('star')}<strong id="points"></strong></div>
<div class="best">${icon('trophy')}<b></b></div>
<button id="rules">${icon('help')}${t.rules}</button>
</div>
</div>
<div class="foot"><p id="tip"></p><p>${t.scope}</p></div>
</main>
<dialog id="guide" aria-labelledby="guide-title"><div class="heading"><h2 id="guide-title">${t.rules}</h2>${close}</div>
${t.how.map(([title, text]) => `<h3>${title}</h3><p>${text}</p>`).join('')}
</dialog>
<dialog id="sheet" aria-labelledby="share-title"><div class="heading"><h2 id="share-title"></h2>${close}</div>
<p id="notice"></p>
<textarea id="link" dir="ltr" readonly rows="3" aria-labelledby="share-title"></textarea>
<button id="copy" class="primary">${icon('link')}<span>${t.copy}</span></button></dialog>
${credit('mutations', lang)}
<script>
'use strict';
${wordsForScript({ ...t, address, deck: prepare(), icons: { check: icon('check'), close: icon('close') } })}
${inline('game.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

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
import { deck } from './deck.mjs';
import { outcomes } from './model.js';
import { icon, portrait, arena } from './art.mjs';
const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('duels', 'style.css');
const inline = (file) =>
  read('duels', file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');
export default async function build(lang) {
  const t = await words('duels', lang);
  const { to } = linksFrom('duels', lang);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'duels/';
  const menu = languageMenu('duels', lang, t.language);
  const close = `<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('duels', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header>
<div class="wrap">
<div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary title="${t.language}" aria-label="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>
<button id="rules" aria-label="${t.help}">${icon('help')}<span>${t.help}</span></button>
</div></div>
<div class="headline"><h1>${t.title}</h1><p>${t.intro}</p></div>
</div></header>
<noscript><p class="wrap">${t.noScript}</p></noscript>
<main class="wrap" hidden>
<p id="bad" role="status" hidden>${t.bad}</p>
<div id="match" class="board">
<div class="arena">
${arena}
<div class="banners" dir="ltr" role="group" aria-label="${t.choose}">
${t.characters.map((name, i) => `<button data-side="${i}" dir="auto"><i>${icon('check')}${icon('trophy')}</i><span>${name}</span></button>`).join('')}
</div></div>
<div id="standings" dir="ltr" hidden>${t.characters.map(() => `<div><strong dir="auto"></strong><small dir="auto"></small><bdi></bdi></div>`).join('')}</div>
<div class="summary">
<div class="info" aria-live="polite">
<h2 id="title" tabindex="-1"></h2>
<p id="detail"></p>
</div>
<div class="actions">
<button class="gold" id="start"><span></span>${icon('next')}</button>
<button class="gold" id="send" hidden>${icon('link')}<span></span></button>
<button class="outline" id="hand" hidden>${icon('device')}${t.pass}</button>
<button class="outline" id="card" hidden>${icon('card')}${t.card}</button>
</div>
</div>
</div>
<div class="under">
<button id="review" hidden>${icon('book')}${t.review}</button>
<button id="new" hidden>${icon('reset')}${t.rematch}</button>
</div>
<div id="game" class="board" hidden>
<div class="scorebar">
<div id="turn">${portrait(0)}${portrait(1)}<strong></strong></div>
<div class="center"><b id="round"></b><span id="dots" aria-hidden="true"></span></div>
<div class="time" aria-label="${t.clock}">${icon('clock')}<bdi id="time" role="timer"></bdi></div>
</div>
<div class="round">
<section class="editor" dir="ltr" aria-live="polite" aria-atomic="true">
<div class="file">${icon('code')}<b></b></div>
<pre><code></code></pre>
<div class="input"><span dir="auto">${t.call}</span><code></code></div>
</section>
<section class="options">
<h2>${t.predict}</h2>
${outcomes.map((key, i) => `<button data-pick="${key}"><kbd>${i + 1}</kbd><span>${t.answers[key]}<small>${t.reasons[key]}</small></span></button>`).join('\n')}
</section>
</div>
<div id="tips"></div>
</div>
<p class="foot"></p>
</main>
<dialog id="guide" aria-labelledby="guide-title">
<div class="heading"><h2 id="guide-title">${t.help}</h2>${close}</div>
${t.guide.map(([a, b]) => `<h3>${a}</h3><p>${b}</p>`).join('\n')}
</dialog>
<dialog id="sheet" aria-labelledby="share-title">
<div class="heading"><h2 id="share-title"></h2>${close}</div>
<p id="notice"></p>
<textarea id="link" dir="ltr" readonly rows="3" aria-labelledby="share-title"></textarea>
<button id="copy" class="gold">${icon('link')}<span>${t.copy}</span></button>
</dialog>
<dialog id="recap" aria-labelledby="review-title">
<div class="heading"><h2 id="review-title">${t.review}</h2>${close}</div>
<div id="record" aria-live="polite">
<div class="pager"><button id="prev" aria-label="${t.previous}">${icon('back')}</button><strong></strong><button id="next" aria-label="${t.next}">${icon('next')}</button></div>
<div class="editor" dir="ltr"><pre><code></code></pre><div class="input"><span dir="auto">${t.call}</span><code></code></div></div>
<div class="row">${t.you}<b id="pick"></b></div>
<div class="row">${t.verdict}<b id="right"></b></div>
<p id="why"></p>
<a id="lab" href="${to('playground')}" target="_blank" rel="noopener">${t.lab} ${icon('external')}</a>
</div>
</dialog>
<dialog id="picture" aria-labelledby="picture-title">
<div class="heading"><h2 id="picture-title">${t.card}</h2>${close}</div>
<canvas id="canvas" width="1200" height="840" role="img"></canvas>
<p id="error" hidden>${t.cardError}</p>
<button id="save" class="gold">${icon('download')}${t.save}</button>
</dialog>
${credit('duels', lang)}
<script>
'use strict';
${wordsForScript({ ...t, address, deck: deck() })}
${inline('model.js')}
${inline('card.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

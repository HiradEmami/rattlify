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
import { exhibits } from './model.js';
import { icon, glyph, scene, illustration } from './art.mjs';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('museum', 'style.css');
const inline = (page, file) =>
  read(page, file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');
export default async function build(lang) {
  const t = await words('museum', lang);
  const { to } = linksFrom('museum', lang);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'museum/';
  const menu = languageMenu('museum', lang, t.language);
  const close = `<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('museum', lang, t)}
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
${scene}
<div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary title="${t.language}" aria-label="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>
<button id="share" aria-label="${t.share}">${icon('link')}<span>${t.share}</span></button>
</div></div>
<div class="intro"><h1>${t.title}</h1><p>${t.intro}</p></div>
</div></header>
<noscript><div class="wrap"><p>${t.noScript}</p>
${exhibits.map(({ id, source }) => `<h2>${t.cases[id].name}</h2><p>${t.cases[id].history}</p><a href="${source}">${t.cases[id].source}</a>`).join('\n')}</div></noscript>
<main class="wrap" hidden>
<p id="message" role="status" hidden></p>
<div class="display">
<div class="gallery" role="group" aria-label="${t.gallery}">
${exhibits.map(({ id, year }) => `<button data-id="${id}"><i>${glyph(id)}</i><span><small>${year}</small>${t.cases[id].name}</span><b hidden aria-label="${t.earned}" role="img">${icon('check')}</b></button>`).join('\n')}
</div>
<div class="hall">
<article aria-labelledby="heading">
<div class="frame">${exhibits.map((e) => illustration(e.id)).join('\n')}<span id="number"></span></div>
<div class="label">
<strong id="topic"></strong>
<h2 id="heading" tabindex="-1"></h2>
<p id="history"></p>
<a id="source" target="_blank" rel="noopener noreferrer"><span></span>${icon('launch')}</a>
</div>
</article>
<section aria-label="${t.run}">
<div class="editor">
<div class="file"><bdi>${icon('code')}<span></span></bdi>
<div id="status">${icon('alert')}${icon('check')}${icon('skip')}<span></span></div>
</div>
<pre dir="ltr"><code></code></pre>
</div>
<div class="experiment">
<div class="variable"><label for="value" id="input-label"></label><output for="value"></output></div>
<div class="track" dir="ltr">
<button id="down" aria-label="${t.decrease}">${icon('minus')}</button>
<input type="range" id="value">
<button id="up" aria-label="${t.increase}">${icon('plus')}</button>
</div>
<p id="feedback" aria-live="polite" aria-atomic="true"></p>
<div class="actions">
<button class="gold" id="fix">${icon('tools')}${icon('reset')}<span></span></button>
<a id="lab" href="${to('playground')}" target="_blank" rel="noopener">${t.playground} ${icon('launch')}</a>
<button id="reset" title="${t.reset}" aria-label="${t.reset}">${icon('reset')}</button>
</div>
</div>
</section>
</div>
<div class="rail">
<button id="ticket" aria-haspopup="dialog">${icon('ticket')}<span></span><i aria-hidden="true">${exhibits.map(() => '<b></b>').join('')}</i></button>
<p id="hint" role="status"></p>
<button id="next"><span></span>${icon('next')}</button>
</div>
</div>
<aside><p id="note"></p><p>${t.tiny}</p></aside>
</main>
<dialog id="pass" aria-labelledby="pass-title">
<div class="heading"><h2 id="pass-title">${t.ticket}</h2>${close}</div>
<div class="souvenir">
<div class="mast">${icon('museum')} Rattlify</div>
<h3>${t.title}</h3>
<div id="stamps">${exhibits.map(({ id, year }) => `<div><i>${glyph(id)}</i><strong>${year}</strong><span>${t.cases[id].name}</span></div>`).join('\n')}</div>
<p id="total"></p>
</div>
<p id="caption"></p>
${credit('museum', lang)}
<div class="end"><form method="dialog"><button>${t.revisit}</button></form><button id="print" class="gold">${icon('print')}${t.print}</button></div>
</dialog>
<dialog id="sheet" aria-labelledby="share-title">
<div class="heading"><h2 id="share-title">${t.shareTitle}</h2>${close}</div>
<p id="notice"></p>
<textarea id="link" dir="ltr" readonly rows="3" aria-labelledby="share-title"></textarea>
<button id="copy" class="gold">${icon('link')}<span>${t.copy}</span></button>
</dialog>
${credit('museum', lang)}
<script>
'use strict';
${wordsForScript({ ...t, address })}
${inline('playground', 'engine.js')}
${inline('playground', 'links.js')}
${inline('museum', 'model.js')}
${inline('museum', 'page.js')}
</script>
</body>
</html>`;
}

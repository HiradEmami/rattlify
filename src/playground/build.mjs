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
  speaks,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { report } from '../shared/compiler.mjs';
import { token } from '../xray/art.mjs';
import { starters } from './starters.mjs';
import { maxLength } from './engine.js';
import { icon, scene, bulb } from './art.mjs';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('playground', 'style.css');
const inline = (file) =>
  read('playground', file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export default async function build(lang) {
  const { to } = linksFrom('playground', lang);
  const t = await words('playground', lang);
  const mutation = await words('mutations', speaks('mutations', lang) ? lang : 'en');
  const museum = await words('museum', speaks('museum', lang) ? lang : 'en');
  const duels = await words('duels', speaks('duels', lang) ? lang : 'en');
  const catalog = starters();
  const menu = languageMenu('playground', lang, t.language);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'playground/';
  const action = (id, key, label) => `<button id="${id}" title="${label}" aria-label="${label}">${icon(key)}</button>`;
  const input = (key) =>
    `<label class="arg"><code dir="ltr"></code><input id="${key}" type="number" dir="ltr" min="0" max="255" inputmode="numeric"></label>`;
  const close = `<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('playground', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try {const mode = JSON.parse(localStorage.getItem('learn-rattle.theme')); if (mode === 'dark'||mode==='light') document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header>
${scene}
<div class="wrap">
<div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary aria-label="${t.language}" title="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>
<button id="share" aria-label="${t.share}">${icon('link')}<span>${t.share}</span></button>
</div></div>
<div class="intro"><h1>${t.title}</h1><p>${t.intro}</p></div>
</div>
</header>
<noscript><p class="wrap">${t.unsupported}</p></noscript>
<main class="wrap" hidden>
<p id="bad" role="status" hidden>${t.badLink}</p>
<div class="lab">
<div class="bar">
<div class="tabs" role="group" aria-label="${t.choose}">${Object.entries(t.groups)
    .map(([id, label]) => `<button data-group="${id}">${token(id)}<span>${label}</span></button>`)
    .join('')}</div>
<label class="variant"><select id="mode" aria-label="${t.variant}"></select>${icon('down')}</label>
</div>
<div class="bench">
<section class="editor" aria-label="${t.source}">
<div class="file">
<bdi dir="ltr">${icon('code')}src/lib.rt</bdi><span id="changed" hidden>${t.modified}</span>
<button id="reset">${icon('reset')}<span>${t.reset}</span></button>
${action('copy', 'copy', t.copy)}
${action('save', 'download', t.download)}
</div>
<div class="pad" dir="ltr">
<div class="surface">
<pre id="paint" aria-hidden="true"></pre>
<textarea id="code" autocomplete="off" autocapitalize="off" spellcheck="false" autocorrect="off" wrap="soft" maxlength="${maxLength}" aria-label="${t.source}" aria-describedby="warning" translate="no"></textarea>
</div>
</div>
<div class="keys">
<div dir="ltr" role="group" aria-label="${t.insert}">${Object.entries(t.symbols)
    .map(([key, title]) => `<button data-symbol="${key}" title="${title}" aria-label="${title}">${key}</button>`)
    .join('')}</div>
<button id="syntax">${icon('help')}${t.syntax}</button>
</div>
</section>
<section class="call">
<div class="title"><h2>${icon('flask')}${t.run}</h2><span>${t.live}</span></div>
<div class="args">${input('a')}${input('b')}${action('shuffle', 'dice', t.shuffle)}${icon('arrow')}<div class="output">${t.result}<strong id="result" dir="ltr"></strong></div></div>
<div id="steps" role="group" aria-label="${t.callHint}"></div>
<div id="error" hidden>
<h3>${icon('alert')}${t.errorTitle}</h3>
<p id="warning" role="status"></p><button id="find">${t.jump}${icon('next')}</button>
</div>
</section>
</div>
<section class="sweep" aria-live="polite" aria-atomic="true">
<span id="seal"></span>
<div class="reading"><h2 id="outcome"></h2><div id="counts"></div></div>
<div class="distribution"><div class="rail" aria-hidden="true"></div><small>${t.range}</small></div>
<button id="inspect" hidden><span></span>${icon('next')}</button>
</section>
</div>
<aside>
${bulb}<div><h2 id="prompt"></h2><p id="hint"></p></div>
<button id="apply"></button>
</aside>
<div class="note"><p>${t.scope}</p><a id="record" href="${report}" target="_blank" rel="noopener">${t.record} ↗</a><a id="original" href="${to('xray')}">${t.original}${icon('next')}</a></div>
</main>
<dialog id="guide" aria-labelledby="help"><div class="title"><h2 id="help">${t.help}</h2>${close}</div>
${t.guide.map(([title, detail]) => `<h3>${escape(title)}</h3><p>${escape(detail)}</p>`).join('')}
</dialog>
<dialog id="sheet" aria-labelledby="share-title"><div class="title"><h2 id="share-title"></h2>${close}</div>
<p id="notice"></p>
<textarea id="link" dir="ltr" readonly rows="3" aria-labelledby="share-title"></textarea>
<button id="copyLink">${icon('link')}<span>${t.copyLink}</span></button></dialog>
<div id="toast" role="status"></div>
${credit('playground', lang)}
<script>
'use strict';
${wordsForScript({ ...t, modes: { ...t.modes, mutation: mutation.draft, museum: museum.draft, duel: duels.draft }, address, catalog, icons: { check: icon('check'), alert: icon('alert'), skip: icon('skip'), flask: icon('flask') } })}
${inline('engine.js')}
${inline('links.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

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
import { examples } from './model.js';
import { listings } from './sources.mjs';
import { icon, landscape, token } from './art.mjs';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const inline = (file) =>
  read('xray', file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');
const css = read('xray', 'style.css');

export default async function build(lang) {
  const { to } = linksFrom('xray', lang);
  const t = await words('xray', lang);
  const lab = speaks('playground', lang) ? await words('playground', lang) : null;
  const source = listings();
  for (const data of Object.values(source)) {
    data.record = report + '#' + data.name;
    data.href = to('learn', '#' + data.lesson);
  }
  const tabs = Object.keys(examples)
    .map(
      (key) =>
        `<button data-example="${key}" aria-pressed="false">${token(key)}<span>${t.examples[key]}</span></button>`,
    )
    .join('');
  const input = (key) => `<div class="input-pair">
  <label for="${key}"><code dir="ltr"></code></label>
  <input type="range" min="0" max="255" id="${key}" dir="ltr">
  <input type="number" min="0" max="255" inputmode="numeric" id="${key}-value" dir="ltr">
 </div>`;
  const menu = languageMenu('xray', lang, t.language);
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('xray', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try {const mode = JSON.parse(localStorage.getItem('learn-rattle.theme')); if (mode === 'dark'||mode==='light') document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header>
<div class="sky">
${landscape()}
<div class="wrap">
<div class="top">
<a class="home" href="${to('start')}" aria-label="${t.home}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary aria-label="${t.language} · ${languages()[lang].name}" title="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" aria-label="${t.theme}" title="${t.theme}">${icon('sun')}${icon('moon')}</button>
<button id="share" title="${t.copy}">${icon('link')}${icon('check')}<span aria-live="polite">${t.copy}</span></button>
</div>
</div>
<div class="intro"><div><h1>${t.title}</h1><p>${t.intro}</p></div></div>
</div></div>
</header>
<noscript><p class="wrap">${t.noScript} <a href="${to('learn', '#three-answers')}">${t.lesson}</a></p></noscript>
<main class="wrap" hidden>
<p id="bad" role="status" hidden>${t.badLink}</p>
<div class="desk">
<div class="tabs" role="group" aria-label="${t.scenarios}">${tabs}</div>
<div class="bench">
<section class="controls">
<div class="bar"><h2>${icon('sliders')}${t.controls}</h2><button id="reset">${icon('reset')}${t.reset}</button></div>
<p id="prompt"></p>
${input('a')}${input('b')}
<div class="presets"><button id="edge"></button><button id="witness"></button></div>
<label class="select"><span>${t.select}</span><select id="mode"></select>${icon('down')}</label>
</section>
<section class="screen" aria-label="src/lib.rt">
<div class="file"><bdi dir="ltr">${icon('code')}src/lib.rt</bdi><a id="proof" target="_blank" rel="noopener" title="${t.report}"></a></div>
<pre dir="ltr"><code id="source"></code></pre>
<div class="live">
<div class="calculation" aria-live="polite" aria-atomic="true"><span id="metric"></span><strong dir="ltr" id="answer"></strong><span id="status"></span></div>
<div class="meter" dir="ltr" aria-hidden="true"><div class="rail"><span></span><span></span></div><i></i>
<div class="scale"><span>0</span><span id="mark"></span><span id="end"></span></div></div>
</div>
</section>
</div>
<section class="steps">
<div class="sequence"><button id="play" aria-label="${t.run}">${icon('play')}${icon('pause')}</button><div><span id="count"></span><div id="dots"></div></div></div>
<div class="story" aria-live="polite" aria-atomic="true"><h2 id="story-title"></h2><p id="detail"></p><code dir="ltr" id="math"></code></div>
<div class="actions"><button id="back" title="${t.prev}" aria-label="${t.prev}">${icon('back')}</button><button id="next"><span></span>${icon('next')}</button></div>
</section>
</div>
<div class="footnote"><p>${t.caption}</p>${lab ? `<a id="edit" href="${to('playground')}">${icon('code')}${lab.edit}</a>` : ''}<a id="lesson">${icon('book')}${t.lesson}${icon('next')}</a></div>
<details class="atlas">
<summary>${icon('map')}${t.map}${icon('down')}</summary>
<div class="map-body">
<div class="plot" dir="ltr"><canvas width="256" height="256" aria-hidden="true"></canvas><i></i></div>
<div class="key"><h2 id="scope"></h2><div id="legend"></div>
<p>${t.mapHint} <span id="axes"></span></p><p id="sample">${t.sample}</p></div>
</div>
</details>
</main>
<dialog id="manual"><form method="dialog"><label>${t.manual}<input readonly dir="ltr"></label><button>${t.close}</button></form></dialog>
${credit('xray', lang)}
<script>
'use strict';
${wordsForScript({ ...t, source, address: ADDRESS + (lang === 'en' ? '' : lang + '/') + 'xray/' })}
${inline('model.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

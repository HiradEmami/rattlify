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
import { icon } from '../playground/art.mjs';
import { badgeArt } from '../shared/stickers.mjs';

const css = read('studio', 'style.css');
const inline = (name) => read('studio', name + '.js').replace(/^export /gm, '');
const family =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';
const historyIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" width="21" height="21" aria-hidden="true"><path d="M4 10h10a7 7 0 0 1 7 7v2M10 4l-6 6 6 6"/></svg>`;
export default async function build(lang) {
  const t = await words('studio', lang);
  const daily = await words('daily', lang);
  const passport = await words('passport', lang);
  const { to } = linksFrom('studio', lang);
  const menu = languageMenu('studio', lang, daily.language);
  const { manual, copied } = daily.script;
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.studio;
  const tool = (name, glyph) => `<button id="${name}" title="${t[name]}" aria-label="${t[name]}">${glyph}</button>`;
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('studio', lang, { ...t, title: t.title + ' · Rattlify' })}
${ICON}
<meta name="theme-color" content="#301539">
${fonts(family, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
</head>
<body>
<header><nav class="wrap">
<a class="brand" aria-label="${daily.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<a class="book" aria-label="${passport.title}" href="${to('passport')}">${badgeArt('passport')}<span>${passport.title}</span></a>
${menu ? `<details class="picker"><summary aria-label="${daily.language}">${icon('globe')}<bdi>${languages()[lang].name}</bdi>${icon('down')}</summary>${menu}</details>` : ''}
</nav></header>
<main class="wrap">
<div class="intro">
<div class="title">${badgeArt('studio')}<h1>${t.title}</h1></div>
<div class="tools" hidden>
<button id="shuffle">${icon('dice')}${t.shuffle}</button>${tool('undo', historyIcon)}${tool('redo', historyIcon)}${tool('reset', icon('reset'))}
</div></div>
<noscript><p>${t.description} ${daily.noScript}</p></noscript>
<div id="desk" hidden>
<section class="stage" aria-label="Ra">
<div id="frame" class="checks"><img id="portrait" alt="Ra" width="512" height="512"></div>
<div class="actions">
<div class="exports">
<button id="png">${icon('download')}PNG</button>
<button id="svg">${icon('download')}SVG</button>
<button id="share">${icon('link')}<span>${t.share}</span></button></div>
<div class="local"><button id="use">${badgeArt('passport')}<span>${t.use}</span></button>${tool('remove', icon('close') + `<span>${t.remove}</span>`)}</div>
<input id="manual" hidden readonly aria-label="${t.share}" dir="ltr">
</div>
<p id="message" role="status"></p>
<span id="announcement" role="status"></span>
</section>
<div id="editor"></div>
</div>
</main>
${credit('studio', lang)}
<script>
'use strict';
${wordsForScript({ ...t, online, copied, manual, unavailable: passport.unavailable })}
${inline('model')}
${inline('drawing')}
${inline('page')}
</script></body></html>`;
}

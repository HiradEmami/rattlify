import {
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
import { icon } from '../playground/art.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { catalog } from './catalog.mjs';
import { groups } from './model.js';
import { scout, icons, lens } from './art.mjs';
const family =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';
const css = read('search', 'style.css');
export default async function build(lang) {
  const t = await words('search', lang);
  const daily = await words('daily', lang);
  const { to } = linksFrom('search', lang);
  const menu = languageMenu('search', lang, daily.language);
  const data = await catalog(lang);
  const tips = ['ensures', '&mut', 'AnTT', '≡', 'invariant'];
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('search', lang, { ...t, title: t.title + ' · Rattlify' })}
${ICON}
<meta name="theme-color" content="#301539">
${fonts(family, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
</head>
<body>
<script>if(self!==top&&window.name==='rattlify-search')document.body.classList.add('embedded');</script>
<header><nav class="wrap">
<a class="brand" aria-label="${daily.home}" href="${to('start')}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${daily.language}">${icon('globe')}<bdi>${languages()[lang].name}</bdi>${icon('down')}</summary>${menu}</details>` : ''}
<button id="close" aria-label="${daily.script.close}">${icon('close')}</button>
</nav></header>
<main>
<div class="landscape"><div class="wrap banner">
<div><h1>${t.title}</h1><p>${t.description}</p></div>${scout}
</div></div>
<noscript><div class="wrap"><p>${daily.noScript}</p><a href="${to('learn')}">${data.pages.learn.title}</a></div></noscript>
<div id="engine" class="wrap" hidden>
<div class="bar" role="search">
<div class="field">${lens}<input type="search" dir="auto" id="query" maxlength="120" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${t.placeholder}" aria-label="${t.placeholder}" aria-controls="hits" aria-keyshortcuts="Control+k Meta+k" enterkeyhint="search">
<kbd dir="ltr">Ctrl K</kbd><button id="clear" hidden aria-label="${t.clear}">${icon('close')}</button></div>
</div>
<div class="filters" role="group" aria-label="${t.results}">${groups.map((key, i) => `<button data-group="${key}" aria-pressed="${i === 0}">${t[key]} <bdi></bdi></button>`).join('')}</div>
<div class="topline"><h2 role="status" id="summary"></h2>
<div id="tips" dir="ltr">${tips.map((word) => `<button>${word.replace('&', '&amp;')}</button>`).join('')}</div></div>
<div id="hits"></div>
<div id="nothing" hidden>${badgeArt('search')}<p>${t.hint}</p><button id="suggest"></button></div>
<button id="more" hidden>${t.more} ${icon('down')}</button>
</div>
</main>
${credit('search', lang)}
${Object.entries(icons(data.pages))
  .map(([key, svg]) => `<template id="art-${key}">${svg}</template>`)
  .join('')}
<template id="hit"><a class="hit"><i></i><div><small></small><strong></strong><p></p></div>${icon('arrow')}</a></template>
<script>
'use strict';
${wordsForScript(t)}
const data=${JSON.stringify(data).replaceAll('<', '\\u003c')};
${read('search', 'model.js').replace(/^export /gm, '')}
${read('search', 'page.js')}
</script></body></html>`;
}

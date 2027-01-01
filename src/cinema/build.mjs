import {
  ADDRESS,
  ICON,
  about,
  credit,
  fonts,
  htmlTag,
  languageMenu,
  languages,
  languageStyle,
  linksFrom,
  olderDark,
  read,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { icon as basic } from '../playground/art.mjs';
import { picture } from './art.mjs';
import { films, order, duration, clock } from './reel.js';

const url =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&display=swap';
const css = read('cinema', 'style.css');
const inline = (file) => read('cinema', file).replace(/^export /gm, '');
const paths = {
  previous: 'M5 5v14m14 0L9 12l10-7z',
  next: 'M19 5v14M5 19l10-7L5 5z',
  full: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  exit: 'M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6',
  film: 'M3 4h18v16H3zM7 4v16M17 4v16M7 12h10M3 9h4M3 15h4M17 9h4M17 15h4',
  list: 'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
};
const icon = (k) =>
  paths[k]
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
    : basic(k);
const button = (id, label, pic) => `<button id="${id}" aria-label="${label}" title="${label}">${pic}</button>`;

export default async function build(lang) {
  const t = await words('cinema', lang);
  const { to } = linksFrom('cinema', lang);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'cinema/';
  const menu = languageMenu('cinema', lang, t.language);
  const lessons = Object.fromEntries(order.map((id) => [id, to('learn', '#' + films[id].lesson)]));
  const reels = order.map((id) => `<template id="reel-${id}">${picture(id)}</template>`).join('');
  const rows = order
    .map((id, i) => {
      const f = t.films[id];
      if (f.captions.length !== films[id].cues.length - 1 || f.options.length !== 3)
        throw Error('Missing film content for ' + id);
      return `<button data-film="${id}"><span class="poster">${picture(id, true)}<b dir="ltr">${clock(duration(id))}</b></span>
 <span class="info"><small>${f.topic}</small><strong>${f.title}</strong></span><i>${icon('check')}<span class="sr">${t.watched}</span></i></button>`;
    })
    .join('');
  const noScript = order
    .map(
      (id) =>
        `<article><h2>${t.films[id].title}</h2>${picture(id, true)}${t.films[id].captions.map((c) => `<p>${c}</p>`).join('')}<a href="${lessons[id]}">${t.lesson}</a></article>`,
    )
    .join('');
  return `<!doctype html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('cinema', lang, t)}
${ICON}
${fonts(url, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}</script>
</head>
<body>
<header><div class="wrap bar">
 <a class="brand" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
 <div class="tools">${menu ? `<details class="picker"><summary aria-label="${t.language}" title="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
 ${button('theme', t.theme, icon('moon') + icon('sun'))}
 <button id="share" aria-label="${t.share}" hidden>${icon('link')}<span>${t.share}</span></button></div>
</div></header>
<div class="wrap mast"><div>${badgeArt('cinema')}<h1>${t.title}</h1></div><p>${t.tagline}</p></div>
<noscript><div class="wrap stories"><p>${t.noScript}</p>${noScript}</div></noscript>
<main class="wrap" hidden>
 <p role="status" id="notice" hidden>${t.unknown}</p>
 <div class="theater">
 <section id="player" aria-labelledby="name">
 <div class="marquee"><span></span><h2 id="name" tabindex="-1"></h2><span></span></div>
 <div class="picture">
 <div id="stage" dir="ltr" aria-hidden="true"></div>
 <button id="screen" tabindex="-1" aria-label="${t.play}">${icon('play')}${icon('reset')}</button>
 <button id="take" hidden>${t.challenge}${icon('arrow')}</button>
 </div>
 <div class="caption"><b id="number" dir="ltr"></b><p id="caption" aria-live="polite" aria-atomic="true"></p></div>
 <div class="deck" dir="ltr">
 <input id="seek" type="range" min="0" max="41" value="0" step="0.1" aria-label="${t.seek}">
 <div class="buttons">
 ${button('play', t.play, icon('play') + icon('pause') + icon('reset'))}
 ${button('previous', t.previous, icon('previous'))}${button('next', t.next, icon('next'))}
 <span id="time"></span><select id="speed" title="${t.speed}" aria-label="${t.speed}">${[0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => `<option value="${n}"${n === 1 ? ' selected' : ''}>${n}×</option>`).join('')}</select>
 ${button('full', t.full, icon('full') + icon('exit'))}
 </div></div></section>
 <aside><div class="rail-title">${icon('film')}<h2>${t.lineup}</h2><span id="count" dir="ltr"></span></div>
 <div class="lineup">${rows}</div>
 <label class="still" title="${t.stillHint}"><input type="checkbox" id="still">${t.still}</label></aside>
 </div>
 <div class="extras">
 <section class="quiz">
 <h2 tabindex="-1">${t.challenge}</h2><p id="question"></p><div id="options"></div><p id="feedback" role="status"></p>
 <div class="finish"><a id="lesson" href="${lessons.outlaw}">${icon('book')}${t.lesson}</a><button id="another">${t.nextFilm}${icon('arrow')}</button></div>
 </section>
 <details class="transcript"><summary>${icon('list')}${t.timeline}${icon('down')}</summary><div id="lines"></div></details>
 </div>
</main>
<dialog id="sheet" aria-labelledby="share-title"><div class="line"><h2 id="share-title">${t.shareTitle}</h2>${button('close', t.close, icon('close'))}</div><p>${t.shareHint}</p>
 <input id="link" dir="ltr" readonly aria-label="${t.shareTitle}"><div class="line"><button id="copy">${icon('copy')}${t.copy}</button><span id="message" role="status"></span></div></dialog>
${credit('cinema', lang)}
${reels}
<script>
'use strict';
${wordsForScript({ ...t, address, lessons })}
${inline('reel.js')}
${inline('motion.js')}
${inline('page.js')}
</script></body></html>`;
}

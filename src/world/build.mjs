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
  speaks,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { sectionsOf } from '../learn/lessons.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { icon } from '../playground/art.mjs';
import { chart, ports, sailor } from './art.mjs';
import { islands } from './model.js';

const css = read('world', 'style.css');
const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&display=swap';
const inline = (name) => read('world', name + '.js').replace(/^export /gm, '');
const trips = islands.flatMap((i) => i.trips);

export async function courses(lang) {
  const { asset } = linksFrom('world', lang);
  const editions = {};
  for (const [code, { name, tag = code, dir }] of Object.entries(languages())) {
    if (!speaks('learn', code)) continue;
    const path = (page, l) => asset((l === 'en' ? '' : l + '/') + PAGES[page] + 'index.html');
    const sections = sectionsOf(await words('learn', code)).map((s) => ({
      title: s.title,
      lessons: s.lessons.map(({ id, title, minutes }) => ({ id, title, minutes })),
    }));
    const stops = {};
    for (const key of trips) {
      const available = speaks(key, code);
      const target = available ? code : 'en';
      stops[key] = { href: path(key, target), title: (await words(key, target)).title, available };
    }
    editions[code] = {
      name,
      tag,
      dir,
      sections,
      stops,
      href: path('learn', code),
      passport: path('passport', speaks('passport', code) ? code : 'en'),
      graduation: path('graduate', speaks('graduate', code) ? code : 'en'),
    };
  }
  return editions;
}

export default async function build(lang) {
  const { to } = linksFrom('world', lang);
  const t = await words('world', lang);
  const certificate = await words('graduate', speaks('graduate', lang) ? lang : 'en');
  const editions = await courses(lang);
  const first = Object.hasOwn(editions, lang) ? lang : Object.keys(editions)[0];
  const menu = languageMenu('world', lang, t.language);
  const script = { ...t, editions, first, canonical: ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.world };
  const pins = ports
    .map(
      ([x, y, u, v], i) =>
        `<button class="pin" data-island="${i}" aria-controls="panel" style="left:${x / 9}%;top:${(y + 48) / 6.2}%;--u:${u / 9}%;--v:${v / 6.2}%"><span class="plaque"><b>${i + 1}</b><span>${t.islands[islands[i].id].name}</span></span><i hidden>${icon('check')}</i></button>`,
    )
    .join('');
  const names = Object.entries(editions)
    .map(([code, l]) => `<option value="${code}" lang="${l.tag}" dir="${l.dir}">${l.name}</option>`)
    .join('');
  const simple = editions[first].sections
    .map(
      (s) =>
        `<h2>${s.title}</h2><ol>${s.lessons.map(({ id, title }) => `<li><a href="${editions[first].href}#${id}">${title}</a></li>`).join('')}</ol>`,
    )
    .join('');
  const stops = trips.map((key) => `<a data-trip="${key}" hidden>${badgeArt(key)}<span></span></a>`).join('');
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('world', lang, t)}
${ICON}
<meta name="theme-color" content="#301539">
<script>try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}</script>
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
</head>
<body>
<header><nav class="wrap">
<a class="brand" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${t.language}">${icon('globe')}</summary>${menu}</details>` : ''}
<a id="passport" aria-label="${t.passport}" href="${to('passport')}">${badgeArt('passport')}<span>${t.passport}</span></a>
<button id="theme" aria-label="${t.theme}" title="${t.theme}">${icon('moon')}${icon('sun')}</button></nav></header>
<main class="wrap">
<div class="intro"><div class="title">${badgeArt('world')}<h1>${t.name}</h1></div>
<label class="course" hidden>${icon('book')}<span>${t.course}</span><select id="edition" aria-label="${t.course}">${names}</select></label></div>
<noscript><p>${t.noScript}</p>${simple}</noscript>
<div id="world" hidden>
<div class="board">
<section class="atlas" aria-label="${t.map}">
<div class="ocean" dir="ltr">${chart()}${sailor()}
${pins}</div>
<div class="log"><div class="stats"><strong id="score"></strong><button id="return" hidden>${icon('reset')}${t.back}</button></div><div class="meter" aria-hidden="true">${islands.map(() => '<div><i></i></div>').join('')}</div>
<p id="guide">${t.intro}</p>
<a id="diploma" hidden href="${to('graduate')}">${badgeArt('graduate')}${certificate.open}</a></div></section>
<section id="panel" aria-labelledby="region">
<div class="bar"><span id="number"></span>
<button id="previous" aria-label="${t.prev}" title="${t.prev}">${icon('back')}</button>
<button id="next" aria-label="${t.next}" title="${t.next}">${icon('next')}</button></div>
<h2 id="region" aria-live="polite"></h2>
<p id="goal"></p>
<a id="resume"><span><small></small><strong></strong></span>${icon('arrow')}</a>
<div id="chapters"></div>
<h3>${t.side}</h3>
<div id="trips">${stops}</div>
<button id="copy">${icon('link')}<span aria-live="polite">${t.copy}</span></button>
<input hidden id="manual" readonly aria-label="${t.manual}">
</section>
</div>
<div class="foot"><p>${t.progressHelp} <span id="storage">${t.private}</span></p>
<a href="${to('offline')}">${badgeArt('offline')}${t.offline}</a></div>
</div></main>
${credit('world', lang)}
<script>
'use strict';
${wordsForScript(script)}
${inline('model')}
${inline('page')}
</script></body></html>`;
}

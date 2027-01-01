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
import { egg, sticker, panorama } from './art.mjs';
import { hunt } from './model.js';
import { inline } from './entry.mjs';
const css = read('eggs', 'style.css');
const family =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';
const art = (id) => `<div class="art" aria-hidden="true">${egg(id)}<div class="prize">${sticker(id)}</div></div>`;
export default async function build(lang) {
  const t = await words('eggs', lang);
  const daily = await words('daily', lang);
  const { close, copied, manual } = daily.script;
  const passport = await words('passport', lang);
  const studio = await words('studio', lang);
  const graduate = await words('graduate', lang);
  const { to } = linksFrom('eggs', lang);
  const menu = languageMenu('eggs', lang, daily.language);
  const targets = await Promise.all(
    hunt.map(async ({ page }) => {
      const text = await words(page, lang);
      return page === 'learn' ? text.sections.start.lessons['first-contract'] : text.title;
    }),
  );
  const links = hunt.map(({ page, anchor }) => to(page, anchor ? '#' + anchor : ''));
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.eggs;
  const card = ({ id }, i) => `<button type="button" class="card" id="${id}" data-egg="${id}" aria-haspopup="dialog">
 <div class="scene" aria-hidden="true"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="tick">${icon('check')}</span>${art(id)}</div>
 <div class="label"><strong>${t.names[i]}</strong><span class="state">${t.hint}</span></div></button>`;
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('eggs', lang, { ...t, title: t.title + ' · Rattlify' })}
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
<main>
<div class="sky"><div class="wrap banner">
<div class="headline"><h1>${t.title}</h1><p id="status" role="status">${t.description}</p>
<div class="progress"><bdi id="score" dir="ltr"></bdi><div class="tally" aria-hidden="true">${hunt.map(() => '<i></i>').join('')}</div></div></div>
${panorama}
</div></div>
<noscript><p class="wrap">${daily.noScript}</p></noscript>
<section class="wrap" id="collection" aria-label="${t.title}" hidden>
<p id="temporary" hidden>${t.temporary}</p>
<div class="grid">${hunt.map(card).join('')}</div>
<div class="foot">
<button id="bonus" disabled data-egg="golden" aria-haspopup="dialog">${art('golden')}<span>${t.bonus}</span></button>
<button id="share" hidden>${icon('copy')}${t.share}</button>
</div>
<p role="status" id="report"></p><textarea id="manual" hidden readonly dir="auto" aria-label="${t.share}"></textarea>
</section>
</main>
<dialog id="detail" aria-labelledby="name" aria-describedby="clue">
<form method="dialog"><button aria-label="${close}">${icon('close')}</button></form>
<div id="display" aria-hidden="true"></div>
<h2 id="name"></h2>
<p id="clue"></p>
<a id="go" class="primary"><span></span>${icon('arrow')}</a>
<a id="download" class="primary" hidden>${icon('download')}${graduate.save} SVG</a>
<a id="remix" hidden>${badgeArt('studio')}${studio.title}</a>
<button id="again" hidden>${t.hint}</button>
</dialog>
${credit('eggs', lang)}
<script>
'use strict';
${wordsForScript({ ...t, targets, links, online, studio: to('studio'), copied, manual })}
${inline('model')}
${inline('page')}
</script></body></html>`;
}

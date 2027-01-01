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
  toScript,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { icon } from '../break/scene.mjs';
import { route } from './catalog.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { stamps } from './progress.js';
import { journey, stamp, booklet } from './scene.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';
const css = read('shared', 'activity.css') + read('passport', 'style.css');
const inline = (folder, file) =>
  read(folder, file)
    .replace(/^import .*$/gm, '')
    .replace(/^export /gm, '');

export default async function build(lang) {
  const { to } = linksFrom('passport', lang);
  const text = await words('passport', lang);
  const studio = await words('studio', lang);
  const eggs = await words('eggs', lang);
  const certificate = await words('graduate', speaks('graduate', lang) ? lang : 'en');
  const daily = await words('daily', lang);
  const { close, send, copy, copied, manual, private: privacy } = daily.script;
  const menu = languageMenu('passport', lang, daily.language);
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.passport;
  const pages = ['learn', 'game', 'puzzles', 'break', 'daily', 'fix', 'detective'];
  const titles = {};
  for (const page of pages) titles[page] = (await words(page, speaks(page, lang) ? lang : 'en')).title;
  const urls = Object.fromEntries(pages.map((page) => [page, to(page)]));
  const tile = (id) => `<button type="button" class="tile" data-stamp="${id}" aria-haspopup="dialog">
 <span class="die">${stamp(id)}<span class="tick" aria-hidden="true">✓</span></span>
 <strong>${text.stamps[id].name}</strong><span class="tally"></span>
 </button>`;
  const leaf = (title, list) =>
    `<section class="leaf"><h2><i></i>${title}<i></i></h2><div class="grid">${list.map(tile).join('')}</div></section>`;
  const dismiss = `<form method="dialog"><button aria-label="${close}">${icon('close')}</button></form>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('passport', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try { const mode=JSON.parse(localStorage.getItem('learn-rattle.theme')); if(mode) document.documentElement.dataset.theme=mode; } catch {}
</script>
</head>
<body>
<header><div class="wrap">
<div class="toolbar">
<a class="home" href="${to('start')}" aria-label="${daily.home}" title="${daily.home}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${daily.language} · ${languages()[lang].name}">${icon('globe')}<bdi>${languages()[lang].name}</bdi></summary>${menu}</details>` : ''}
<button id="share" aria-label="${text.share}" aria-haspopup="dialog" hidden>${icon('share')}<span>${text.share}</span></button>
</div>
<div class="hero"><div><h1>${text.title}</h1><p id="subtitle">${text.description}</p></div>${journey()}</div>
</div></header>
<noscript><p class="wrap">${daily.noScript}</p></noscript>
<main class="wrap" hidden>
<p class="notice" id="temporary" hidden>${text.unavailable}</p>
<p class="notice" id="unknown" hidden>${text.invalid}</p>
<div class="stats">
<div class="total" role="status"><a id="mascot" hidden href="${to('studio')}" aria-label="${studio.title}"></a><span id="booklet">${booklet()}</span><strong id="whose"></strong><bdi id="count"></bdi></div>
<div class="track" aria-hidden="true">${stamps.map(() => '<i></i>').join('')}</div>
<button id="next" aria-haspopup="dialog" class="primary" hidden></button>
<a id="mine" href="${to('passport')}" class="primary" hidden>${text.mine}${icon('back')}</a>
<strong id="complete" hidden>${icon('star')}${text.complete}</strong>
<span id="tomorrow" hidden>${text.tomorrow}</span>
</div>
<div class="cover">
<div class="book">${leaf(text.front, stamps.slice(0, 6))}${leaf(text.back, stamps.slice(6))}</div>
</div>
<p class="footnote" id="note"></p>
<a class="diploma" href="${to('graduate')}">${badgeArt('graduate')}${certificate.title}</a>
<a class="diploma" href="${to('studio')}">${badgeArt('studio')}${studio.title}</a>
<a class="diploma" href="${to('eggs')}">${badgeArt('eggs')}${eggs.title}</a>
</main>
<dialog id="detail" aria-labelledby="stamp-name" aria-describedby="requirement">
${dismiss}
<div id="print" aria-hidden="true"></div>
<h2 id="stamp-name"></h2>
<p id="requirement"></p>
<strong id="status"></strong>
<p id="wait" hidden>${text.tomorrow}</p>
<a id="go" class="primary"><span></span>${icon('back')}</a>
</dialog>
<dialog id="sheet" aria-labelledby="share-title">
${dismiss}
<h2 id="share-title"></h2>
<p>${text.disclosure} ${privacy}</p>
<textarea dir="auto" rows="4" readonly aria-labelledby="share-title" spellcheck="false"></textarea>
<div class="actions"><button class="primary" data-copy>${copy}</button><button data-send hidden>${icon('share')}${send}</button></div>
<p role="status"></p>
</dialog>
<script>
${wordsForScript({ ...text, titles, copy, copied, manual })}
const ROUTE=${toScript(route)};
const URLS=${toScript(urls)};
const ONLINE=${JSON.stringify(online)};
${inline('shared', 'results.js')}
${inline('daily', 'rounds.js')}
${inline('passport', 'credit.js')}
${inline('passport', 'progress.js')}
// Keep personal art separate from the stamp snapshot and the progress store.
const mascot=(()=>{
${inline('studio', 'model.js')}
${inline('studio', 'drawing.js')}
return {key:avatarKey, show(shared){
 const link=document.querySelector('#mascot');
 const look=shared ? null : readLook();
 link.hidden=!look;
 document.querySelector('#booklet').hidden=!!look;
 if(!look){link.replaceChildren();return;}
 const img=link.querySelector('img')||new Image();
 const code=encodeLook(look);
 if(img.dataset.look===code)return;
 img.dataset.look=code;
 img.alt=link.getAttribute('aria-label');
 img.src=asImage(portrait(look));
 link.replaceChildren(img);
}};
})();
${read('passport', 'page.js')}
</script>
${credit('passport', lang)}
</body>
</html>
`;
}

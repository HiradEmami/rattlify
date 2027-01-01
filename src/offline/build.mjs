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
import { badgeArt } from '../shared/stickers.mjs';
import { bookDownloads } from '../books/downloads.mjs';
import { icon } from '../playground/art.mjs';
import { appLinks } from './manifest.mjs';
import { camp, actorStyle } from './art.mjs';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&display=swap';
const css = actorStyle + read('offline', 'style.css');
const inline = (name) => read('offline', name + '.js').replace(/^export /gm, '');
const packet = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 18C-1 16 1 7 7 8c2-7 12-5 12 2 5 1 5 8 0 8M12 11v10m-4-4 4 4 4-4"/></svg>`;
export default async function build(lang) {
  const { portableHint, ...t } = await words('offline', lang);
  const { asset, to } = linksFrom('offline', lang);
  const menu = languageMenu('offline', lang, t.language);
  const root = lang === 'en' ? '../' : '../../';
  const editions = Object.entries(languages()).filter(([code]) => Object.keys(PAGES).some((p) => speaks(p, code)));
  const routes = Object.fromEntries(
    editions.map(([code]) => [
      code,
      Object.fromEntries(
        Object.keys(t.go).map((page) => [
          page,
          {
            href: asset((code !== 'en' && speaks(page, code) ? code + '/' : '') + PAGES[page] + 'index.html'),
            local: speaks(page, code),
          },
        ]),
      ),
    ]),
  );
  const choices = editions
    .filter(([l]) => l !== 'en')
    .map(
      ([l, { tag = l, dir, name }]) =>
        `<label class="choice"><input type="checkbox" value="${l}"><span><strong lang="${tag}" dir="${dir}">${name}</strong><small>${speaks('learn', l) ? t.course : speaks('break', l) ? t.activities : t.partial}</small></span><b data-size="${l}" dir="ltr"></b></label>`,
    )
    .join('');
  const links = Object.entries(t.go)
    .map(
      ([key, title]) =>
        `<a href="${to(key)}" data-page="${key}">${badgeArt({ learn: 'academy', start: 'projects' }[key] || key)}<span>${title}</span><small hidden>${t.fallback}</small></a>`,
    )
    .join('');
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('offline', lang, t)}
${ICON}
<script>let installOffer;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installOffer=e;document.querySelector('#install')?.removeAttribute('hidden')});
try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}</script>
${appLinks(asset)}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}${read('books', 'downloads.css')}</style>${languageStyle(lang)}
</head>
<body>
<header><nav class="wrap"><a class="brand" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<span id="status" hidden></span>
${menu ? `<details class="picker"><summary aria-label="${t.language}">${icon('globe')}<span>${t.language}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button></nav>
<div class="hero wrap"><div><h1>${t.title}</h1><p>${t.intro}</p></div>${camp()}</div></header>
<main class="wrap">
<noscript><p class="note">${t.noScript}</p></noscript>
<p id="missing" class="note" role="status" hidden>${t.missing}</p>
<section class="note" id="local" hidden>${badgeArt('offline')}<div><h2>${t.local}</h2><p>${t.localHint}</p><a href="${ADDRESS}${lang === 'en' ? '' : lang + '/'}offline/">${t.web}${icon('arrow')}</a></div></section>
<p id="unsupported" role="status" class="note" hidden>${t.locked}</p>
<div class="grid">
<section id="kit" class="card" hidden>
<div class="heading">${badgeArt('offline')}<div><h2>${t.kit}</h2><p id="date"></p></div></div>
<fieldset id="choices" aria-label="${t.kit}">
<div class="row"><i>${icon('check')}</i><div><h3>${t.core}</h3><p>${t.coreHint}</p></div><b data-size="en" dir="ltr"></b></div>
<details id="extras"><summary>${icon('globe')}<strong>${t.extras}</strong><span id="selected"></span>${icon('down')}</summary>
<p>${t.extraHint}</p><div class="select"><button type="button" id="all">${t.all}</button><button type="button" id="clear">${t.clear}</button></div>
<div class="languages-list">${choices}</div></details>
<label class="row print"><input type="checkbox" id="prints"><span><strong>${t.print}</strong><small>${t.printHint}</small></span><b data-size="prints" dir="ltr"></b></label>
</fieldset>
<div class="total"><strong id="size-label">${t.total}</strong><b id="bytes" dir="ltr"></b></div>
<div class="meter" hidden><progress id="progress" max="1" value="0" aria-label="${t.saving}"></progress><span id="amount"></span></div>
<button id="save" class="main">${packet}<span>${t.save}</span></button>
<button id="cancel" class="plain" hidden>${t.cancel}</button>
<p id="feedback" role="status" aria-live="polite"></p>
<div class="manage"><button id="refresh" class="plain">${icon('reset')}${t.check}</button><button id="remove" class="plain" hidden>${t.remove}</button></div>
<small class="storage">${t.storage}</small>
</section>
<aside>
<section id="shelf" class="card"><h2>${t.library}</h2>
<label id="language" hidden>${t.savedLanguage}<select id="where">${editions.map(([l, { name, dir }]) => `<option value="${l}" dir="${dir}">${name}</option>`).join('')}</select></label>
<div class="shelf">${links}</div>
<p>${t.offlineHelp}</p></section>
<details class="card" id="install-info"><summary>${icon('download')}<strong>${t.installHeader}</strong>${icon('down')}</summary><p>${t.installHelp}</p><button id="install" hidden>${t.install}</button></details>
<section class="portable"><h3>${t.portable}</h3><p>${portableHint}</p><a href="https://github.com/HiradEmami/rattlify/releases/latest">${t.zip}${icon('arrow')}</a></section>
</aside>
</div>
${speaks('learn', lang) ? bookDownloads(lang, await words('learn', lang)) : ''}
</main>
<dialog id="confirm"><h2>${t.confirm}</h2><p>${t.confirmHint}</p><form method="dialog"><button value="cancel">${t.cancel}</button><button id="erase" value="remove">${t.remove}</button></form></dialog>
${credit('offline', lang)}
<script>
'use strict';
${wordsForScript({ ...t, root, routes, edition: lang })}
${inline('storage')}
${inline('kit')}
${inline('save')}
${inline('page')}
</script></body></html>`;
}

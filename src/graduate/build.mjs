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
import { icon } from '../playground/art.mjs';
import { badgeArt } from '../shared/stickers.mjs';
import { certificateWords, ids } from './course.mjs';
import { paper } from './art.mjs';
import { buildProject } from './project.mjs';

const css = read('graduate', 'style.css');
const inline = (name) => read('graduate', name + '.js').replace(/^export /gm, '');
const family =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&display=swap';

export default async function build(lang) {
  const { project, ...t } = await certificateWords(lang);
  const daily = await words('daily', lang);
  const passport = await words('passport', lang);
  const { to } = linksFrom('graduate', lang);
  const menu = languageMenu('graduate', lang, daily.language);
  const script = {
    ...t,
    ids,
    learn: to('learn'),
    site: ADDRESS.replace(/^https?:\/\//, '').replace(/\/$/, ''),
    unavailable: passport.unavailable,
  };
  return `<!doctype html>
${htmlTag(lang)}
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${about('graduate', lang, { ...t, title: t.title + ' · Rattlify' })}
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
<main class="wrap"><div class="title">${badgeArt('graduate')}<h1>${t.title}</h1></div>
<noscript><p>${t.description}</p><a href="${to('learn')}">${t.resume}</a></noscript>
<div id="desk" hidden>
<figure><button id="enlarge" aria-label="${t.open}" title="${t.open}" aria-haspopup="dialog"><canvas id="certificate" width="3000" height="2120" aria-hidden="true"></canvas></button>
<figcaption id="caption" class="sr"></figcaption></figure>
<aside>
<div class="row"><span>${t.goals}</span><bdi id="count"></bdi></div>
<progress id="progress" max="${ids.length}" value="0" aria-label="${t.goals}"></progress>
<p role="status" id="status"></p>
<a id="resume" class="cta" href="${to('learn')}">${t.resume}${icon('arrow')}</a>
<div class="form"><label for="learner">${t.name}</label>
<input id="learner" dir="auto" maxlength="90" autocomplete="off" spellcheck="false" autocorrect="off" aria-describedby="privacy" placeholder="${t.name}">
<small id="privacy">${t.privacy}</small></div>
<h2>${t.save}</h2>
<div class="exports">
<button id="pdf" disabled>${icon('download')}PDF</button>
<button id="png" disabled>${icon('download')}PNG</button></div>
<p id="error" hidden role="alert">${t.error}</p>
</aside>
</div>
${buildProject(project)}
<dialog id="large" aria-label="${t.title}"><form method="dialog"><button aria-label="${daily.script.close}">${icon('close')}</button></form><img alt="${t.title}"></dialog>
</main>
${credit('graduate', lang)}
<script>
'use strict';
${wordsForScript(script)}
const frame='data:image/svg+xml;charset=utf-8,${encodeURIComponent(paper).replaceAll("'", '%27')}';
${inline('model')}
${inline('pdf')}
${inline('draw')}
${inline('page')}
</script></body></html>`;
}

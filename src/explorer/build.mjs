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
import { report } from '../shared/compiler.mjs';
import { icon, scene } from './art.mjs';
import { library } from './library.mjs';
import { kind } from './model.js';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('explorer', 'style.css');
const inline = (file) => read('explorer', file).replace(/^export /gm, '');
const verification = report.slice(0, report.lastIndexOf('/') + 1);
const options = (values) =>
  Object.entries(values)
    .map(([key, title]) => `<option value="${key === 'all' ? '' : key}">${title}</option>`)
    .join('');

export default async function build(lang) {
  const t = await words('explorer', lang);
  const { to } = linksFrom('explorer', lang);
  const menu = languageMenu('explorer', lang, t.language);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + 'explorer/';
  const archive = library();
  const copy = (id, label) =>
    `<button id="${id}" title="${label}" aria-label="${label}">${icon('copy')}${icon('check')}<span role="status">${t.copy}</span></button>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('explorer', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header>
<div class="wrap">
${scene}
<div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">
${menu ? `<details class="picker"><summary title="${t.language}" aria-label="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button id="theme" title="${t.theme}" aria-label="${t.theme}">${icon('moon')}${icon('sun')}</button>
<button id="share" aria-label="${t.share}" hidden>${icon('link')}<span>${t.share}</span></button>
</div></div>
<div class="intro"><h1>${t.title}</h1><p>${t.intro(archive.cases.length)}</p></div>
</div></header>
<noscript><div class="wrap"><p>${t.noScript}</p><a href="${report}">${t.report}</a></div></noscript>
<main class="wrap" hidden>
<p id="bad" role="status" hidden>${t.badLink}</p>
<div class="library">
<aside aria-label="${t.list}">
<div class="search" role="search">
<label>${icon('search')}<input type="search" id="query" aria-label="${t.search}" placeholder="${t.placeholder}" autocomplete="off"></label>
<div class="filters">
<select id="tool" aria-label="${t.tool}">${options(t.tools)}</select>
<select id="kind" aria-label="${t.filter}">${options(t.kinds)}</select>
</div>
</div>
<div class="totals">
<button id="browse" aria-controls="cases" aria-expanded="false">${t.browse}${icon('down')}</button>
<strong id="count" role="status"></strong>
<button id="reset">${icon('reset')}${t.reset}</button>
</div>
<nav id="cases" aria-label="${t.list}">
${archive.cases.map((run) => `<a href="#${run.id}" data-case="${run.id}" data-kind="${kind(run)}"><i>${icon(kind(run))}</i><span>${t.names[run.id] ?? run.id}<small>${t.tools[run.tool]} · ${t.kind[kind(run)]}</small></span></a>`).join('\n')}
</nav>
</aside>
<section id="empty" hidden><h2>${t.none}</h2><p>${t.tryAgain}</p><button id="clear">${icon('reset')}${t.reset}</button></section>
<article aria-labelledby="name">
<div class="headline">
<span id="verdict">${icon('check')}${icon('alert')}<b></b></span>
<bdi id="case-id" dir="ltr"></bdi>
<div class="turn"><button id="previous" title="${t.previous}" aria-label="${t.previous}">${icon('back')}</button><button id="next" title="${t.next}" aria-label="${t.next}">${icon('next')}</button></div>
</div>
<h2 id="name" tabindex="-1" aria-live="polite"></h2>
<p id="summary"><strong dir="ltr" id="identity"></strong> · <span></span></p>
<p id="explain" hidden></p>
<section class="editor" aria-label="${t.source}">
<div class="files">${icon('code')}<select id="file" dir="ltr" aria-label="${t.chooseFile}"></select><bdi id="position" dir="ltr"></bdi>${copy('copy-file', t.copyFile)}</div>
<pre dir="ltr"><code id="source"></code></pre>
<div class="origin"><span id="origin"></span><a id="full">${t.full}${icon('external')}</a></div>
<p id="path-note">${t.pathNote}</p>
<p id="copy-note">${t.copyNote}</p>
</section>
<section class="results">
<h3>${icon('terminal')}${t.steps}</h3>
<div id="steps"></div>
</section>
<section class="replay">
<h3>${icon('reset')}${t.repeat}</h3>
<p>${t.prepare} <span id="setup"></span></p>
<div class="command"><code id="replay" dir="ltr"></code>${copy('copy-command', t.copyCommand)}</div>
<p class="notice">${t.warning}</p>
<a class="guide" href="${to('compiler')}">${icon('book')}${t.guide}${icon('next')}</a>
</section>
<details id="provenance">
<summary>${icon('archive')}${t.provenance}${icon('down')}</summary>
<h4>${t.notes}</h4>
<p id="about" lang="en" dir="ltr"></p>
<div id="claims"></div>
<div id="sources"></div>
<dl id="hashes"></dl>
<div class="references">
<a id="definition">${t.definition}</a>
<a id="report">${t.report}</a>
<a href="${verification}compiler/RECORD.txt">${t.record}</a>
<a href="${verification}results.json">${t.results}</a>
<a href="${verification}provenance.json">${t.provenanceFile}</a>
<a href="${verification}README.md">${t.more}</a>
</div>
</details>
</article>
</div>
</main>
<dialog id="sheet" aria-labelledby="sheet-title">
<div class="heading"><h2 id="sheet-title"></h2>
<form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form></div>
<p id="notice"></p>
<textarea id="link" dir="ltr" readonly rows="4" aria-labelledby="sheet-title"></textarea>
<button id="copy">${icon('copy')}<span>${t.copy}</span></button>
</dialog>
${credit('explorer', lang)}
<script>
'use strict';
${wordsForScript({ ...t, address, report, verification, learn: to('learn'), bridgeLink: to('bridge') })}
const archive = ${JSON.stringify(archive).replaceAll('<', '\\u003c')};
${inline('model.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

import {
  ADDRESS,
  PAGES,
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
  speaks,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { sectionsOf } from '../learn/lessons.mjs';
import { playlists, tasks } from './model.js';
import { icon, scene, sticker } from './art.mjs';

const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const css = read('shared', 'lab.css') + read('academy', 'style.css');
const inline = (file) =>
  read('academy', file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');

export default async function build(lang) {
  const t = await words('academy', lang);
  const { to } = linksFrom('academy', lang);
  const address = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.academy;
  const course = sectionsOf(await words('learn', speaks('learn', lang) ? lang : 'en')).flatMap((s) => s.lessons);
  const lessons = {};
  for (const id of Object.keys(tasks)) {
    const { title, minutes } = course.find((lesson) => lesson.id === id);
    lessons[id] = { title, minutes: minutes + 4, href: to('learn', '#' + id) };
  }
  const menu = languageMenu('academy', lang, t.language);
  const heading = (name, title) =>
    `<div class="heading"><h2 id="${name}-title">${title}</h2><form method="dialog"><button aria-label="${t.close}">${icon('close')}</button></form></div>`;
  const action = (name) => `<button data-action="${name}">${icon(name === 'remove' ? 'close' : name)}</button>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('academy', lang, t)}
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
<button id="help" class="outline" aria-haspopup="dialog" aria-label="${t.help}">${icon('help')}<span>${t.help}</span></button>
</div></div>
<div class="intro"><h1>${t.title}</h1><p>${t.intro}</p></div>
</div></header>
<noscript><div class="wrap"><p>${t.noScript}</p>
<ol>${Object.values(lessons)
    .map(({ title, href }) => `<li><a href="${href}">${title}</a></li>`)
    .join('')}</ol></div></noscript>
<main class="wrap" hidden>
<p id="bad" role="status" hidden>${t.badLink}</p>
<p id="notice" role="status" class="sr"></p>

<div id="teacher" class="desk">
<aside aria-labelledby="playlist-title">
<h2 id="playlist-title">${t.playlists}</h2>
<div id="presets">
${Object.entries(playlists)
  .map(
    ([name, ids]) =>
      `<button data-preset="${name}">${sticker(name)}<span>${t.topics[name]}<small>${t.minutes(ids.reduce((n, id) => n + lessons[id].minutes, 0))}</small></span></button>`,
  )
  .join('\n')}
</div>
<p class="fine">${t.planning}</p>
</aside>
<section aria-labelledby="assignment-title">
<div class="line"><h2 id="assignment-title" tabindex="-1">${t.assignment}</h2>
<button class="subtle" id="preview">${icon('play')}${t.preview}</button></div>
<p id="estimate" class="summary" aria-live="polite"></p>
<ol id="plan"></ol>
<button id="add" aria-haspopup="dialog">${icon('plus')}${t.add}</button>
<div class="actions">
<button id="share" class="gold" aria-haspopup="dialog">${icon('link')}${t.share}</button>
<button id="worksheet" class="outline">${icon('print')}${t.worksheet}</button>
<button id="key" class="subtle" aria-haspopup="dialog">${icon('key')}${t.key}</button>
</div>
</section>
</div>

<template id="lesson">
<li>
<span class="number" aria-hidden="true"></span>
<div><a target="_blank" rel="noopener"></a><p></p></div>
<div class="move">${action('up')}${action('down')}${action('remove')}</div>
</li>
</template>

<div class="desk" id="student" hidden>
<aside aria-labelledby="course-title">
<h2 id="course-title"></h2>
<div id="progress"><p class="summary"></p><span aria-hidden="true"><i></i></span></div>
<div id="queue"></div>
<button id="report" class="outline" aria-haspopup="dialog">${icon('report')}${t.report}</button>
</aside>
<section aria-labelledby="title">
<div class="line"><p class="summary" id="part"></p>
<a id="read" target="_blank" rel="noopener" aria-label="${t.readNewTab}">${icon('book')}${t.read}${icon('launch')}</a></div>
<h2 id="title" tabindex="-1"></h2>
<pre dir="ltr"><code></code></pre>
<div id="steps" role="group" aria-labelledby="title">
${t.steps.map((name, i) => `<button data-step="${i}"><i>${icon('check')}</i>${name}</button>`).join('')}
</div>
<h3 id="prompt" tabindex="-1"></h3>
<form id="number" autocomplete="off">
<label for="answer">${t.answer}</label>
<input id="answer" inputmode="numeric" dir="ltr" aria-describedby="prompt feedback">
<button id="check" class="gold">${icon('check')}${t.check}</button>
</form>
<div id="choices" role="group" aria-labelledby="prompt">
${[0, 1, 2].map((i) => `<button data-pick="${i}"><b>${i + 1}</b><span></span>${icon('check')}${icon('close')}</button>`).join('')}
</div>
<p id="feedback" aria-live="polite" aria-atomic="true"></p>
<button id="next" class="gold"><span></span>${icon('next')}</button>
</section>
</div>
<div id="student-tools" hidden>
<button id="edit">${icon('class')}${t.teacher}</button>
<p id="storage" role="status"></p>
<button id="reset" aria-haspopup="dialog">${icon('reset')}${t.reset}</button>
</div>
<p class="fine note">${t.disclaimer}</p>
</main>

<dialog id="guide" aria-labelledby="guide-title">${heading('guide', t.help)}
${t.guide.map(([title, p]) => `<h3>${title}</h3><p>${p}</p>`).join('')}
</dialog>
<dialog id="library" aria-labelledby="library-title">${heading('library', t.add)}
${Object.entries(playlists)
  .map(
    ([name, ids]) => `<section><h3>${t.topics[name]}</h3>
${ids.map((id) => `<button data-add="${id}">${icon('plus')}<span>${lessons[id].title}<small>${t.exercises[id].goal}</small></span><b>${t.minutes(lessons[id].minutes)}</b></button>`).join('')}</section>`,
  )
  .join('')}
</dialog>
<dialog id="sheet" aria-labelledby="share-title">${heading('share', t.share)}
<p>${t.shareNote}</p>
<p id="offline" hidden>${t.offline}</p>
<textarea id="link" rows="3" dir="ltr" readonly aria-labelledby="share-title"></textarea>
<div class="line"><button id="copy" class="gold">${icon('copy')}<span>${t.copy}</span></button>
<p id="status" role="status"></p></div>
</dialog>
<dialog id="answers" aria-labelledby="key-title">${heading('key', t.key)}
<button id="print-key" class="gold">${icon('print')}${t.printKey}</button>
<div id="solutions"></div>
</dialog>
<dialog id="record" aria-labelledby="report-title">${heading('report', t.report)}
<div id="results"></div>
<p class="fine">${t.reportNote}</p>
<div class="actions">
<button id="print-report" class="gold">${icon('print')}${t.printReport}</button>
<button id="download" class="outline">${icon('download')}${t.download}</button>
</div>
</dialog>
<dialog id="clear" aria-labelledby="reset-title">${heading('reset', t.reset)}
<p>${t.confirm}</p>
<div class="actions">
<form method="dialog"><button class="outline">${t.cancel}</button></form>
<button id="confirm" class="gold">${icon('reset')}${t.reset}</button></div>
</dialog>

<div id="paper"></div>
${credit('academy', lang)}
<script>
'use strict';
${wordsForScript({ ...t, address, lessons })}
${inline('model.js')}
${inline('paper.js')}
${inline('page.js')}
</script>
</body>
</html>`;
}

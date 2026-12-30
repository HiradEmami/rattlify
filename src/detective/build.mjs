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
import { lessons } from '../learn/lessons.mjs';
import { icon } from '../break/scene.mjs';
import { CASES } from './cases.js';
import { canyon, lens } from './scene.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';
const css = read('shared', 'activity.css') + read('detective', 'style.css');
const inline = (folder, file) => read(folder, file).replace(/^export /gm, '');

export default async function build(lang) {
  const { to } = linksFrom('detective', lang);
  const text = await words('detective', lang);
  const daily = await words('daily', lang);
  const b = (await words('break', lang)).script;
  const { used, clean, copy, copied, manual, close, send, result, target, private: privacy, noSave } = daily.script;
  const t = {
    ...text.script,
    used,
    clean,
    copy,
    copied,
    manual,
    result,
    target,
    share: b.share,
    solved: b.solved,
    run: text.run,
    observed: text.observed,
  };
  const menu = languageMenu('detective', lang, daily.language);
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.detective;
  const trail = CASES.map(({ id }, i) => `<a href="#${id}" data-case="${id}">${(i + 1).toLocaleString(lang)}</a>`).join(
    '',
  );
  const course = await lessons(lang);
  const links = CASES.map(
    ({ id, lesson }) =>
      `<a data-lesson="${id}" href="${to('learn', '#' + lesson)}" hidden>${course.find((l) => l.id === lesson).title} ${icon('back')}</a>`,
  ).join('');
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('detective', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try { const mode = JSON.parse(localStorage.getItem('learn-rattle.theme')); if (mode) document.documentElement.dataset.theme = mode; } catch {}
</script>
</head>
<body>
<header>
<div class="wrap">
<div class="toolbar">
<a class="home" href="${to('start')}" aria-label="${daily.home}" title="${daily.home}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${daily.language} · ${languages()[lang].name}">${icon('globe')}<bdi>${languages()[lang].name}</bdi></summary>${menu}</details>` : ''}
<button id="share" aria-haspopup="dialog" hidden>${icon('share')}<span></span></button>
</div>
<div class="hero"><div><h1>${text.title}</h1><p>${text.description}</p></div>${canyon()}</div>
</div>
</header>
<noscript><p class="wrap">${daily.noScript}</p></noscript>
<main class="wrap" hidden>
<div class="trail">
<nav aria-label="${text.cases}">${trail}</nav>
<div class="score">${icon('star')}${b.solved} <bdi id="progress"></bdi></div>
</div>
<p class="notice" id="target" hidden><strong>${target}</strong> <bdi id="beat"></bdi></p>
<p class="notice" id="unknown" hidden>${t.unknown}</p>
<p class="notice" id="temporary" hidden>${noSave}</p>
<div class="desk">
<section class="file" aria-labelledby="name">
<h2 id="name" tabindex="-1"></h2>
<p id="story"></p>
<table aria-labelledby="name"><thead><tr><th scope="col">${text.input}</th><th scope="col">${text.expected}</th><th scope="col">${text.observed}</th></tr></thead><tbody id="evidence"></tbody></table>
<div id="lab">
<div class="heading"><h3 id="pick">${text.choose}</h3><span>${t.tests} <bdi id="tests"></bdi></span></div>
<div id="probes" dir="ltr" role="group" aria-labelledby="pick"></div>
<button id="run">${icon('run')}<span aria-live="polite" aria-atomic="true"></span></button>
</div>
<div id="repair" hidden><code dir="ltr" id="code"></code><p id="fix"></p><div class="lesson">${links}</div></div>
</section>
<section class="board" aria-labelledby="theories">
<h2 id="theories">${text.theories}</h2>
<p class="forecast">${text.forecast} <code id="preview" dir="ltr"></code></p>
<div id="suspects" role="group" aria-labelledby="theories"></div>
<div id="investigate">
<details id="hint"><summary>${icon('hint')}${b.hint}</summary><p></p></details>
<button class="primary" id="submit">${lens()}${text.submit}</button>
<div id="feedback" role="status" tabindex="-1" hidden>
<p id="verdict"></p>
<p id="mismatch"><bdi id="example" dir="ltr"></bdi> · ${t.predicted} <bdi id="guess" dir="ltr"></bdi> · ${text.observed} <bdi id="actual" dir="ltr"></bdi></p>
</div>
</div>
<div id="win" tabindex="-1" aria-labelledby="won" hidden>
<h2 id="won">${t.solvedTitle}</h2>
<p id="score"></p>
<p id="finished" hidden>${t.finished}</p>
<div class="actions">
<button class="primary" id="share-win" aria-haspopup="dialog">${icon('share')}${result}</button>
<button id="next">${text.next}</button>
<button id="replay">${b.again}</button>
</div>
</div>
</section>
</div>
</main>
<dialog aria-labelledby="sheet-title">
<form method="dialog"><button aria-label="${close}">${icon('close')}</button></form>
<h2 id="sheet-title"></h2>
<p>${privacy}</p>
<textarea dir="auto" rows="5" readonly aria-labelledby="sheet-title" spellcheck="false"></textarea>
<div class="actions"><button class="primary" data-copy>${copy}</button><button data-send hidden>${icon('share')}${send}</button></div>
<p role="status"></p>
</dialog>
<script>
${wordsForScript(t)}
const ONLINE=${JSON.stringify(online)};
const TITLE=${JSON.stringify(text.title)};
${inline('shared', 'results.js')}
${inline('detective', 'cases.js')}
${read('detective', 'page.js')}
</script>
${credit('detective', lang)}
</body>
</html>
`;
}

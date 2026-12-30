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
import { ROUNDS } from '../break/rounds.js';
import { icon } from '../break/scene.mjs';
import { workshop, wrench } from './scene.mjs';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';
const css = read('shared', 'activity.css') + read('fix', 'style.css');
const inline = (folder, file) =>
  read(folder, file)
    .replace(/^import .*;\n/gm, '')
    .replace(/^export /gm, '');

export default async function build(lang) {
  const { to } = linksFrom('fix', lang);
  const text = await words('fix', lang);
  const before = await words('break', lang);
  const b = before.script;
  const daily = await words('daily', lang);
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
    score: daily.score,
    rounds: Object.fromEntries(
      ROUNDS.map(({ id }) => {
        const { name, job, rules, fix } = b.rounds[id];
        return [id, { name, job, rules, fix }];
      }),
    ),
  };
  const menu = languageMenu('fix', lang, before.language);
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.fix;
  const trail = ROUNDS.map(
    ({ id }, i) => `<a href="#${id}" data-round="${id}">${(i + 1).toLocaleString(lang)}</a>`,
  ).join('');
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('fix', lang, text)}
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
<a class="home" href="${to('start')}" aria-label="${before.home}" title="${before.home}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${before.language} · ${languages()[lang].name}">${icon('globe')}<bdi>${languages()[lang].name}</bdi></summary>${menu}</details>` : ''}
<button id="share" aria-haspopup="dialog" hidden>${icon('share')}<span></span></button>
</div>
<div class="hero"><div><h1>${text.title}</h1><p>${text.description}</p></div>${workshop()}</div>
</div>
</header>
<noscript><p class="wrap">${before.noScript}</p></noscript>
<main class="wrap" hidden>
<div class="trail">
<nav aria-label="${b.challenges}">${trail}</nav>
<div class="score">${icon('star')}${b.solved} <bdi id="progress"></bdi></div>
</div>
<p class="notice" id="target" hidden><strong>${target}</strong> <bdi id="beat"></bdi></p>
<p class="notice" id="unknown" hidden>${b.unknown}</p>
<p class="notice" id="temporary" hidden>${noSave}</p>
<div class="desk">
<section class="paper" aria-labelledby="name">
<h2 id="name" tabindex="-1"></h2>
<p id="job"></p>
<p class="domain">${text.domain}</p>
<h3>${b.rules}</h3>
<ul id="rules"></ul>
<div class="sample" id="sample">
<h3>${text.example}</h3>
<code id="input" dir="ltr"></code>
<div class="pair"><span>${text.allowed} <bdi id="wrong"></bdi></span><span>${text.expected} <bdi id="correct"></bdi></span></div>
</div>
<div class="sample" id="summary" hidden><h3>${b.fix}</h3><p></p></div>
<details id="hint"><summary>${icon('hint')}${b.hint}</summary><p></p></details>
</section>
<section class="editor" aria-labelledby="patch">
<div class="counter"><h2 id="patch">${text.patch}</h2><span>${daily.score} <bdi id="tries"></bdi></span></div>
<p id="choose">${text.select}</p>
<div id="options" role="group" aria-labelledby="patch" aria-describedby="choose"></div>
<button class="primary" id="test">${wrench()}${text.test}</button>
<div id="feedback" role="status" tabindex="-1" hidden>
<h3 id="verdict"></h3>
<p id="explain"></p><code dir="ltr" id="witness"></code>
<p id="remaining">${text.wrong} <bdi id="count"></bdi></p>
</div>
<div id="win" tabindex="-1" hidden aria-labelledby="won">
<h2 id="won">${t.won}</h2>
<p>${t.proof}</p>
<p class="tested">${t.tested} <bdi id="total"></bdi></p>
<div id="tiles" aria-hidden="true"></div>
<p id="stats"></p>
<p id="finished" hidden>${t.finished}</p>
<div class="actions">
<button class="primary" id="share-win" aria-haspopup="dialog">${icon('share')}${result}</button>
<button id="next">${b.next}</button>
<button id="replay">${b.again}</button>
</div>
</div>
</section>
</div>
<footer><a id="back" href="${to('break')}">${icon('back')}${before.title}</a><a href="${to('learn', '#weak-contracts')}">${b.lesson}</a></footer>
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
${inline('break', 'rounds.js')}
${inline('fix', 'repairs.js')}
${read('fix', 'page.js')}
</script>
${credit('fix', lang)}
</body>
</html>
`;
}

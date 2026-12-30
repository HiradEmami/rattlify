import { LAZY } from '../shared/figures.mjs';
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
  speaks,
  wordsForScript,
} from '../shared/site.mjs';
import { canyon, icon } from './scene.mjs';
import { ROUNDS } from './rounds.js';

const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;800&family=Bagel+Fat+One&family=Fira+Code:wght@500;700&display=swap';
const css = read('break', 'style.css');
const rules = read('break', 'rounds.js').replace(/^export /gm, '');

export default async function build(lang) {
  const { to } = linksFrom('break', lang);
  const text = await words('break', lang);
  const repair = speaks('fix', lang) ? await words('fix', lang) : null;
  const t = text.script;
  const menu = languageMenu('break', lang, text.language);
  const numbers = ROUNDS.map(({ id }, i) => {
    const n = (i + 1).toLocaleString(lang);
    return `<a href="#${id}" data-round="${id}" aria-label="${n} · ${t.rounds[id].name}">${n}</a>`;
  }).join('');
  const button = (id, label, art) => `<button id="${id}" aria-label="${label}" title="${label}">${icon(art)}</button>`;
  const online = ADDRESS + (lang === 'en' ? '' : lang + '/') + PAGES.break;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('break', lang, text)}
${ICON}
${fonts(FONTS, lang)}
<style>${LAZY}${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try { const mode = JSON.parse(localStorage.getItem('learn-rattle.theme')); if (mode) document.documentElement.dataset.theme = mode; } catch {}
</script>
</head>
<body>
<header>
<div class="wrap">
<div class="toolbar">
<a class="home" href="${to('start')}" title="${text.home}" aria-label="${text.home}">${icon('back')}Rattlify</a>
${menu ? `<details class="picker"><summary aria-label="${text.language} · ${languages()[lang].name}">${icon('globe')}<bdi>${languages()[lang].name}</bdi></summary>${menu}</details>` : ''}
<button id="share" aria-label="${t.share}" aria-haspopup="dialog" hidden>${icon('share')}<span>${t.share}</span></button>
</div>
<div class="hero"><div><h1>${text.title}</h1><p>${text.description}</p></div>${canyon(t.waiting)}</div>
</div>
</header>
<noscript><p class="wrap">${text.noScript}</p></noscript>
<main class="wrap" hidden>
<div class="trail">
<nav aria-label="${t.challenges}">${numbers}</nav>
<div class="score">${icon('star')}<span>${t.solved}</span> <bdi id="score"></bdi></div>
</div>
<p id="unknown" hidden>${t.unknown}</p>
<div class="desk">
<section class="paper" aria-labelledby="name">
<h2 id="name" tabindex="-1"></h2>
<h3>${t.goal}</h3>
<p id="job"></p>
<p class="domain">${t.domain}</p>
<h3>${t.rules}</h3>
<ul id="rules"></ul>
<details id="hint"><summary>${icon('hint')}${t.hint}</summary><p></p></details>
</section>
<section class="editor" aria-labelledby="editor-label">
<div class="tools"><h2 id="editor-label">${t.editor}</h2>${button('undo', t.undo, 'undo')}${button('clear', t.clear, 'clear')}</div>
<div class="code" dir="ltr"><code id="call"></code><code class="line"><span>return</span> <b id="expression" aria-live="polite"></b></code></div>
<p id="build">${t.build}</p><p id="compare" hidden>${t.compare}</p>
<div class="keys" dir="ltr"><div id="values"></div><div id="ops"></div></div>
<button class="primary" id="check">${icon('run')}${t.check}</button>
<p id="incomplete" role="status"></p>
</section>
</div>
<section class="result" tabindex="-1" hidden aria-labelledby="verdict">
<div class="explain"><h2 id="verdict"></h2><p id="why"></p><p class="total">${t.passed} <bdi id="count"></bdi></p></div>
<dl>
<div><dt>${t.input}</dt><dd id="input" dir="ltr"></dd></div>
<div><dt>${t.actual}</dt><dd id="actual" dir="ltr"></dd></div>
<div><dt>${t.wanted}</dt><dd id="wanted" dir="ltr"></dd></div>
</dl>
<div class="success" hidden>
<p id="finished" hidden>${t.finish}</p>
<a href="${to('learn', '#weak-contracts')}">${t.lesson}</a>
${repair ? `<a id="repair" href="${to('fix')}">${repair.fixThis}</a>` : ''}
<button id="share-win" aria-haspopup="dialog">${icon('share')}${t.share}</button>
<button id="next" class="primary"></button>
</div>
</section>
</main>
<footer class="wrap"><div class="community">${icon('people')}<h2>${text.community}</h2><span>${text.soon}</span></div></footer>
<dialog aria-labelledby="share-title">
<form method="dialog">${button('close', t.close, 'close')}</form>
<h2 id="share-title">${t.share}</h2>
<strong id="challenge"></strong>
<p>${t.shareNote}</p>
<input dir="ltr" id="url" aria-label="${t.share}" readonly>
<button class="primary" id="copy">${t.copy}</button>
<p id="notice" role="status"></p>
</dialog>
<script>
${wordsForScript(t)}
const ONLINE = ${JSON.stringify(online)};
${rules}
${read('break', 'page.js')}
</script>
${credit('break', lang)}
</body>
</html>
`;
}

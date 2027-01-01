import { readFileSync } from 'node:fs';
import {
  about,
  credit,
  fonts,
  htmlTag,
  ICON,
  languageMenu,
  languageStyle,
  languages,
  linksFrom,
  olderDark,
  read,
  words,
  wordsForScript,
} from '../shared/site.mjs';
import { compilerRelease, report } from '../shared/compiler.mjs';
import { sticker, badgeArt } from '../shared/stickers.mjs';
import { cloud, butte, walker } from '../shared/canyon.mjs';
import { icon } from '../playground/art.mjs';
import { compile } from './tiny.js';

const record = JSON.parse(readFileSync(new URL('../../verification/results.json', import.meta.url), 'utf8'));
const { repository, revision, tools } = record;
const upstream = repository + '/blob/' + revision + '/rattle/';
const repo = 'https://github.com/HiradEmami/rattlify/blob/main/';
const docs = [
  repo + 'verification/compiler/RECORD.txt',
  repo + '.github/compiler-bootstrap/README.md',
  upstream + 'bootstrap/README.md',
  upstream + 'docs/THREAT_MODEL.md',
];
const commands = [
  `git clone ${repository}.git rattle-src
cd rattle-src
git checkout --detach ${revision}
cd rattle`,
  '(cd ../antt && rustup target add x86_64-unknown-linux-musl)\n./bootstrap.sh',
  'echo hello | bazel run //tests/programs/cat',
];
const css = read('shared', 'lab.css') + read('compiler', 'style.css');
const fontURL =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Fira+Code:wght@400;600&display=swap';
const scene = () => `<svg viewBox="0 0 450 250" aria-hidden="true">
${cloud(83, 68, 1.3)}${cloud(355, 38, 1.1)}
${butte(-36, 186, 95, 238, '#ee9869', '#ae4860')}${butte(302, 177, 142, 238, '#e97776', '#a24265')}
<path d="M0 213q100-42 230 1t220-20v70H0Z" fill="#ca5456"/><path d="M0 230h450v28H0z" fill="#8e3753"/>
<g transform="translate(95 230) scale(2.4)">${walker('ra')}</g>
<g transform="translate(164 16) scale(2.1)">${sticker('compiler')}</g>
<g fill="#4a2142" stroke="#32173e" stroke-width="5"><rect x="163" y="188" width="228" height="41" rx="19" fill="#ffc939"/><path d="M184 207h187" stroke-width="14" stroke-linecap="round"/></g>
${Array.from({ length: 7 }, (_, i) => `<circle cx="${184 + i * 31}" cy="207" r="10" fill="#fff3d4" stroke="#32173e" stroke-width="5"/>`).join('')}</svg>`;

export default async function build(lang) {
  const t = await words('compiler', lang);
  const { to } = linksFrom('compiler', lang);
  const menu = languageMenu('compiler', lang, t.language);
  const sample = '2 + 3 * 4';
  const { tokens, structure, code, trace, answer } = compile(sample);
  const link = (href, label) => `<a href="${href}">${label} ${icon('link')}</a>`;
  return `<!DOCTYPE html>
${htmlTag(lang)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${about('compiler', lang, t)}
${ICON}
${fonts(fontURL, lang)}
<style>${css}${olderDark(css, true)}</style>${languageStyle(lang)}
<script>
try{const mode=JSON.parse(localStorage.getItem('learn-rattle.theme'));if(mode==='dark'||mode==='light')document.documentElement.dataset.theme=mode;}catch{}
</script>
</head>
<body>
<header><div class="wrap"><div class="top">
<a class="home" aria-label="${t.home}" href="${to('start')}">${icon('back')}Rattlify</a>
<div class="tools">${menu ? `<details class="picker"><summary aria-label="${t.language}">${icon('globe')}<span>${languages()[lang].name}</span></summary>${menu}</details>` : ''}
<button hidden id="theme" aria-label="${t.theme}" title="${t.theme}">${icon('moon')}${icon('sun')}</button></div></div>
<div class="bench"><div><h1>${t.title}</h1>
<p><strong>${t.intro}</strong> ${t.subtitle}</p>
<nav><a class="action" href="#build">${icon('code')}${t.build}</a><a href="#tiny">${t.try} ${icon('arrow')}</a></nav></div>${scene()}</div></div></header>
<main class="wrap">
<section class="story"><h2>${t.trail}</h2>
<ol>${t.stages.map(([title, text], i) => `<li><b>${t.stage} <bdi>${i}</bdi></b><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
<div class="record"><div><h3>${t.record}</h3><p>${t.jobs}</p><p>${t.caution}</p></div>
<div class="receipt"><code dir="ltr">x86-64 Linux · ${revision.slice(0, 7)}</code><code dir="ltr">${tools.rattle}</code><a class="action" href="${compilerRelease}">${icon('download')}${t.download}</a></div></div>
<nav>${docs.map((url, i) => link(url, t.sources[i])).join('')}</nav></section>
<section id="build"><h2>${t.build}</h2>
<div class="requirements"><h3>${t.system}</h3><p>${t.needs}</p><p>${t.tools}</p><strong>${t.warning}</strong><nav>${link(upstream + 'README.md#building-from-source', t.upstream)}${link('https://bazel.build/install/bazelisk', t.install)}</nav></div>
${commands
  .map(
    (cmd, i) => `<article><div><h3><bdi>${i + 1}.</bdi> ${t.commands[i][0]}</h3><p>${t.commands[i][1]}</p></div>
<div class="terminal"><pre dir="ltr"><code>${cmd.replaceAll('&', '&amp;')}</code></pre><button hidden class="copy">${icon('copy')}${t.copy}</button><span role="status"></span></div></article>`,
  )
  .join('')}
</section>
<section id="tiny"><h2>${t.tiny}</h2><p>${t.demo}</p>
<form hidden><label for="expression">${t.expression}</label><input id="expression" value="${sample}" maxlength="64" dir="ltr" autocomplete="off" spellcheck="false">
<button class="action">${icon('play')}${t.run}</button><button type="button" id="another">${icon('dice')}${t.compare}</button></form>
<p role="alert" id="error"></p>
<div id="machine"><ol>${[tokens, structure, code, trace].map((s, i) => `<li><h3>${t.explain[i][0]}</h3><p>${t.explain[i][1]}</p><pre dir="ltr">${s}</pre></li>`).join('')}</ol>
<p class="answer">${t.result} <output for="expression">${answer}</output></p></div>
<p>${t.extend}</p>${link(upstream + 'examples/exprc/README.md', t.next)}</section>
<section class="evidence">${badgeArt('explorer')}<div><h2>${t.evidence}</h2><p>${t.browse(record.cases.length)}</p><nav><a class="action" href="${to('explorer')}">${t.explore} ${icon('arrow')}</a>${link(report, t.report)}</nav></div></section>
</main>
${credit('compiler', lang)}
<script>
${wordsForScript({ invalid: t.invalid, copied: t.copied, manual: t.manual })}
${read('compiler', 'tiny.js').replace(/^export /gm, '')}
${read('compiler', 'page.js')}
</script>
</body>
</html>
`;
}

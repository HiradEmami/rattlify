// Everything between <main> and </main>, one function for each part of the page.
// Boxes that are empty here, such as #posters and #booths, are filled by the scripts.
import { compilerRelease, report } from '../shared/compiler.mjs';
import { RATTLE } from './samples.mjs';

// Where the links inside the texts lead: <a href="guide"> in a text file becomes a link to the guide
const GUIDE = 'https://github.com/anthropics/rattle/blob/main/rattle/docs/';
const ADDRESSES = {
  heartbleed: 'https://heartbleed.com/',
  guide: `${GUIDE}GUIDE.md`,
  reference: `${GUIDE}REFERENCE.md`,
  trust: `${GUIDE}THREAT_MODEL.md`,
  // what Rattle's compiler said about the programs of this page: the cases whose names start with bridge-
  checked: `${report}#bridge-big-counter`,
  compiler: compilerRelease,
};
const withLinks = (text) =>
  text.replace(/<a href="(\w+)">/g, (_, name) => `<a href="${ADDRESSES[name]}" target="_blank" rel="noopener">`);

const LOUDSPEAKER = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path class="off" d="m16 9.500 5 5m0-5-5 5"/><path class="yes" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" style="display:none"/></svg>`;

// Five walkers on five bridges, the planks to choose from, and what this means in real life
const bridge = (text, { chooseLanguage }) => `<section id="bridge">
<div class="hero">
 <header class="top pad">
  <h1>${text.title}</h1>
  <div class="lead"><p>${text.intro}</p><p>${text.rattle}</p></div>
 </header>
 <div class="ctl pad">
  <div class="bar">
   <div class="cast" id="cast" role="group" aria-label="${chooseLanguage}"></div>
   <span class="lbl" id="lbl"><b>${text.sendEveryone}</b></span>
   <div class="planks" role="group" aria-labelledby="lbl" id="planks"></div>
   <button class="snd" id="snd">${text.soundOn}</button>
  </div>
  <p class="hint">${text.hint}</p>
 </div>
 <div class="posters" id="posters"></div>
 <button class="snd ic" id="snd2" aria-label="${text.soundOn}">${LOUDSPEAKER}</button>
</div>
 <p class="sr" role="status" id="say"></p>
 <div class="fact pad"><p class="narrow" style="margin-bottom:16px">${text.rattle}</p><p>${withLinks(text.realLife)}</p></div>
</section>`;

// Two texts lie on top of each other, .bad and .good, and the page shows one of them. So nothing jumps when it changes.
const counter = (text) => `<section id="count" class="band pad">
 <div class="say split">
  <h2>${text.title}</h2>
  <div><div class="swap"><p class="bad">${text.small}</p><p class="good">${text.big}</p></div>
  <div class="row" style="margin-top:18px">
   <button class="btn" id="add">${text.add}</button>
   <button class="btn alt" id="huge">${text.tryBig}</button>
  </div></div>
 </div>
 <div class="booths" id="booths"></div><p class="sr" role="status" id="countsay"></p>
</section>`;

const judge = (text) => `<section id="judge" class="band">
 <div class="show pad">
  <div class="say">
   <h2>${text.title}</h2>
   <div class="swap"><p class="bad">${text.wrong}</p><p class="good">${text.right}</p></div>
   <div class="line"><code id="line"></code></div>
   <div class="row"><button class="btn" id="bug" aria-pressed="true">${text.withMistake}</button><button class="btn" id="fix" aria-pressed="false">${text.corrected}</button></div>
  </div>
  <svg id="cacti" viewBox="0 0 520 330" role="img" aria-label="${text.drawing}"></svg>
 </div>
 <div><div class="panel pad" id="panel"></div><div class="desk pad"><div class="swap"><p id="verdict" role="status"></p><p class="ghost" aria-hidden="true"></p></div></div></div>
</section>`;

const stars = (text) => `<section id="stars" class="band">
 <div class="pad split">
  <div class="say">
   <h2>${text.title}</h2>
   <p>${text.intro}</p>
  </div>
  <div><div class="row">
   <button class="btn" id="t1">${text.oneTest}</button>
   <button class="btn" id="t100">${text.hundredTests}</button>
   <button class="btn hot" id="prove">${text.prove}</button>
   <button class="btn" id="again" hidden>${text.again}</button>
  </div>
  <div class="gauge"><i id="gauge"></i></div><p class="stat" id="stat" role="status">${text.noTests}</p></div>
 </div>
 <div class="sky" id="sky"><canvas id="cv" role="img" aria-label="${text.drawing}"></canvas><svg class="ridge" id="ridge" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg></div>
</section>`;

const when = (text) => `<section id="when" class="band pad">
 <div class="say split"><h2>${text.title}</h2>
 <p>${text.intro}</p></div>
 <div class="when" id="table"></div>
 <div class="split note"><p>${text.others}</p>
 <p>${text.honest}</p></div>
</section>`;

const escaped = (code) => code.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const rattleParts = (text) =>
  Object.entries(RATTLE)
    .map(
      ([name, code], i) =>
        `<div class="part g${i + 1}"><pre>${escaped(code)}</pre><span>${text.parts[name]}</span></div>`,
    )
    .join('\n');
const rattleLines = Object.values(RATTLE).join('\n').split('\n').length;

const price = (text, { chooseLanguage }) => `<section id="price" class="band pad">
 <div class="say split"><h2>${text.title}</h2>
 <p>${text.intro}</p></div>
 <div class="sheets">
  <div class="left"><div class="sheet"><div class="tabs" id="tabs" role="group" aria-label="${chooseLanguage}"></div><h3 id="lines"></h3><pre id="src"></pre></div>
 <div class="figs">
  <div><span class="big">${text.hours}</span><p>${withLinks(text.hoursText)}</p></div>
  <div><span class="big">1</span><p>${text.computersText}</p></div>
  <div><span class="big">0</span><p>${text.packagesText}</p></div>
 </div>
  </div>
  <div class="sheet"><h3>${text.lines('Rattle', rattleLines)}</h3>
${rattleParts(text)}
  </div>
 </div>
</section>`;

const pick = (text) => `<section id="pick">
 <div class="band pad" style="padding-bottom:28px"><div class="say split"><h2>${text.title}</h2><p>${text.intro}</p></div></div>
 <div class="cards" id="cards"></div>
</section>`;

const footer = (text, startPage, languageMenu) => `<footer class="pad">
 <p class="start"><a href="${startPage}">${text.start}</a></p>
 <h3>${text.title}</h3>
 <ul>
${text.notes.map((note) => `  <li>${withLinks(note)}</li>`).join('\n')}
 </ul>${languageMenu}
</footer>`;

export const main = (text, startPage, languageMenu) => `<main>

${bridge(text.bridge, text)}

${counter(text.counter)}

${judge(text.judge)}

${stars(text.stars)}

${when(text.when)}

${price(text.price, text)}

${pick(text.pick)}

${footer(text.footer, startPage, languageMenu)}
</main>`;

// The overview: the first page of the course, with the bridge, the square of all inputs and the list of lessons
import { compilerNotice } from '../shared/compiler.mjs';

const box = '<span class="box" aria-hidden="true"></span>';

// The three functions that the square tests. script/square.js has the same ones.
const BODIES = [
  'if x &lt; y { y } else { x }',
  'if x &lt; y { x } else { y }',
  'if x == 201 &amp;&amp; y == 77 { 0 } else if x &lt; y { y } else { x }',
];

const bodyChoice = (code, i) => {
  const checked = i === BODIES.length - 1 ? ' checked' : '';
  return `<label><input type="radio" name="body" value="${i}"${checked}> <code>${code}</code></label>`;
};

const square = (words, picture) => `<div class="demo band" role="group" aria-label="${words.label}">
<div class="rig">
<div>
<p class="ask">${words.ask}</p>
<div class="ctl">
<fieldset><legend>${words.pick}</legend>
${BODIES.map(bodyChoice).join('\n')}
</fieldset>
<p class="act"><button type="button" data-run="some">${words.runSome}</button><button type="button" data-run="all">${words.runAll}</button></p>
<p class="say-it" aria-live="polite">${words.start}</p>
</div>
</div>
<div class="field"><canvas width="768" height="768" role="img" aria-label="${picture}"></canvas><span class="ax">${words.x}</span><span class="ay">${words.y}</span></div>
</div>
<p class="fine">${words.why}</p>
</div>`;

function sectionOfCourse({ part, hour, title, about, lessons }, words) {
  const minutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
  const items = lessons.map(
    (lesson) =>
      `<li><a href="#${lesson.id}" data-for="${lesson.id}">${box}<span>${lesson.title}</span></a> <span class="m">${words.minutes(lesson.minutes)}</span></li>`,
  );
  const summary = `<summary><span class="t">${part}. ${title}</span><span class="m">${words.size(lessons.length, minutes)}</span></summary>`;
  return `<details class="part" data-hour="${hour}">${summary}<p>${about}</p><ol>${items.join('')}</ol></details>`;
}

// The list at the side of every lesson
export function sideList(sections) {
  const items = ({ lessons }) =>
    lessons.map(({ id, title }) => `<li><a href="#${id}" data-for="${id}">${box}<span>${title}</span></a></li>`);
  return sections
    .map(
      (section) =>
        `<details class="sec"><summary><span>${section.part}. ${section.title}</span></summary><ol>${items(section).join('')}</ol></details>`,
    )
    .join('\n');
}

// data-hour: the hour of the day in the canyon, 1 to 5. data-cast: who stands in the picture, drawn by script/canyon.js.
export function overview({ text, sections, exercises, languageMenu, byline, books = '' }) {
  const { home, script } = text;
  const lessons = sections.flatMap((section) => section.lessons);
  const untried = script.square.picture(script.square.untried);
  return `<section id="home">
<div class="intro">
<div class="hero" data-hour="1">
<div class="top">
<h1 tabindex="-1">${home.title}</h1>
<div class="lead"><p>${home.rattle}</p><p>${home.course(lessons.length, exercises)}</p></div>
<p class="go"><a class="button" href="#${lessons[0].id}" data-continue>${script.start}</a></p>
${compilerNotice(home.compiler)}
</div>
<svg class="pan" aria-hidden="true"></svg>
</div>
<div class="fact"><p>${home.bridge(lessons.length)}</p></div>
${square(home.square, untried)}
</div>
<div class="wide">
<div class="cards">
<section class="card" data-hour="2"><h2>${home.learn.title}</h2>
<ul class="learn">
${home.learn.points.map((point) => `<li>${point}</li>`).join('\n')}
</ul>
<svg data-cast="ra" aria-hidden="true"></svg></section>
<section class="card" data-hour="1"><h2>${home.need.title}</h2>
<div>${home.need.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('\n')}</div>
<svg data-cast="ts py rs cc" aria-hidden="true"></svg></section>
</div>
${books}
<section class="band"><h2>${home.content.title}</h2>
<p class="fin" hidden>${home.content.allClosed}</p>
<div class="parts">
${sections.map((section) => sectionOfCourse(section, home.content)).join('\n')}
</div>
<p class="again" hidden><button type="button" data-reset>${home.content.again}</button></p>
</section>
<section class="about"><h2>${home.about.title}</h2>
<p>${home.about.text}</p>
<p class="start"><a href="page:start">${home.about.startPage}</a></p>${languageMenu}
</section>
</div>
${byline}
</section>`;
}

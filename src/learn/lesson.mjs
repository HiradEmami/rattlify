// Makes a lesson for the page out of its file in lessons/<language>/. Such a file has only words and code. Everything
// that can be worked out is added here: the header, the buttons, the frames of code and tables, the links at the end.
import { codeLook } from './code-look.mjs';

const asAttribute = (text) => text.replaceAll('"', '&quot;');

// <pre class="rattle">: the kinds of code, what the line above says if the writer gives no file, and how it is coloured
const kindsOfCode = (words) => ({
  rattle: { name: 'Rattle', look: 'code' },
  antt: { name: 'AnTT', look: 'code', antt: true },
  rust: { name: 'Rust', look: 'code' },
  bazel: { look: 'settings' },
  sh: { name: words.terminal, look: 'terminal' },
  output: { name: words.output, look: 'plain', frame: 'text', copy: false },
  error: { name: words.error, look: 'error', frame: 'text' },
  goal: { name: words.goal, look: 'plain', frame: 'text' },
  signs: { name: words.signs, look: 'plain', frame: 'text', hang: 0 },
  tree: { name: '', look: 'tree', frame: 'text' },
  json: { look: 'settings', frame: 'text' },
});

// <pre note="not compiled">: where code that isn't from the repository comes from
// What may stand in note="…" of a <pre>, and the text of the label. scripts/check-samples.mjs says which of them need
// a recorded run of the real tools behind them.
export const NOTES = {
  'not compiled': 'notCompiled',
  'runs as Rust': 'runsAsRust',
  'Rust refuses it': 'rustRefuses',
  'checked by Rattle': 'checkedByRattle',
  'checked by Rattle in context': 'checkedByRattleInContext',
  'Rattle refuses it': 'rattleRefuses',
  'checked by AnTT': 'checkedByAntt',
  'checked by AnTT in context': 'checkedByAnttInContext',
  'built by Bazel': 'builtByBazel',
};

function attributesOf(tag) {
  return Object.fromEntries([...tag.matchAll(/ ([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
}

// <pre class="rattle" file="src/lib.rt" from="rattle/docs/GUIDE.md"> becomes a panel with a line above the code
function codePanel(pre, text) {
  const [, tag, code] = pre.match(/^(<pre[^>]*>)\n?([\s\S]*?)\n?<\/pre>$/);
  const { class: kind, file, from, note } = attributesOf(tag);
  const known = kindsOfCode(text.code)[kind];
  if (!known) throw new Error(`there is no kind of code called ${kind}`);
  if (note && !NOTES[note]) throw new Error(`there is no note called ${note}`);

  let origin = '';
  if (from) origin = `<a href="repo:${from}">${text.code.fromRepository}</a>`;
  else if (note) {
    const { line, more } = text.code[NOTES[note]];
    origin = `<span class="own"${more ? ` title="${asAttribute(more)}"` : ''}>${line}</span>`;
  }
  const copy = known.copy === false ? '' : `<button type="button" class="copy">${text.script.copy}</button>`;
  const caption = `<figcaption><span>${file ?? known.name}</span>${origin}${copy}</figcaption>`;
  return `<figure class="code ${known.frame ?? kind}">${caption}${codeLook(code, known)}</figure>`;
}

// <quiz> with <question>, <right>, <wrong> and <why>. name: gives every question in the course a name of its own
function quiz(inside, isFinal, text, name) {
  const questions = inside
    .split(/(?=<question>)/)
    .filter((part) => part.trim())
    .map((part) => question(part, text, name()));
  const score = isFinal ? '<p class="score" aria-live="polite"></p>' : '';
  return `<section class="quiz"${isFinal ? ' data-final' : ''}><h2>${isFinal ? text.lesson.finalQuiz : text.lesson.quiz}</h2>
${questions.join('\n')}${score}</section>`;
}

function question(part, text, name) {
  const pieces = [...part.matchAll(/<(question|right|wrong|why)>([\s\S]*?)<\/\1>/g)];
  const only = (wanted) => {
    const found = pieces.filter(([, tag]) => tag === wanted);
    if (found.length !== 1)
      throw new Error(`a question in the quiz needs one <${wanted}>, not ${found.length}: ${part}`);
    return found[0][2];
  };
  const answers = pieces.filter(([, tag]) => tag === 'right' || tag === 'wrong');
  const labels = answers.map(
    ([, , answer], i) => `<label><input type="radio" name="${name}" value="${i}"> <span>${answer}</span></label>`,
  );
  const { check, answer } = text.lesson;
  return (
    `<form class="q" data-right="${answers.findIndex(([, tag]) => tag === 'right')}">` +
    `<fieldset><legend>${only('question')}</legend>${labels.join('\n')}</fieldset>` +
    `<div class="act"><button type="submit">${check}</button><output aria-live="polite"></output></div>` +
    `<details class="why"><summary>${answer}</summary><p><strong>${only('right')}</strong></p><p>${only('why')}</p></details>` +
    '</form>'
  );
}

// The first row of a table is its head
function table(inside, text) {
  const [head, ...rows] = inside.trim().split('\n');
  const thead = `<thead>${head.replaceAll('<th>', '<th scope="col">')}</thead>`;
  const tbody = `<tbody>${rows.join('\n')}</tbody>`;
  return `<div class="scroll" tabindex="0" role="region" aria-label="${text.lesson.table}"><table>${shortCode(thead + tbody)}</table></div>`;
}

// A short word of code in a table stays in one piece on a phone
const shortCode = (html) =>
  html.replace(/<code>([^<]*)<\/code>/g, (whole, code) => {
    const length = code.replace(/&\w+;/g, '_').length;
    return length <= 8 && !/\s/.test(code) ? `<code class="short">${code}</code>` : whole;
  });

// Everything in a lesson that isn't code. Empty lines and line breaks around tags are only there for the writer.
function markup(html, text, questionName) {
  // A hint or a solution is closed until you click, and lies on a white sheet
  const sheet = (label) => `<details><summary>${label}</summary><div class="sheet">`;
  return html
    .replace(/\n{2,}/g, '\n')
    .replace(/<quiz( final)?>([\s\S]*?)<\/quiz>/g, (_, final, inside) => quiz(inside, !!final, text, questionName))
    .replace(/<table>([\s\S]*?)<\/table>/g, (_, inside) => table(inside, text))
    .replace(/<exercise>\n/g, '<section class="try">')
    .replace(/<hint>\n/g, sheet(text.lesson.hint))
    .replace(/<solution>\n/g, sheet(text.lesson.solution))
    .replace(/<\/(?:hint|solution)>\n/g, '</div></details>')
    .replace(/<\/exercise>/g, '</section>')
    .replace(/(<(?:ul|ol|aside[^>]*)>|<p class="lead">.*<\/p>)\n/g, '$1')
    .replace(/\n(<\/(?:ul|ol)>)/g, '$1');
}

// The words of a lesson file, made into HTML for the page: { goal, body }. text is in the language of the file.
// questionName() gives every question in the course a name of its own.
export function readLesson(file, text, questionName) {
  const [, goal, rest] = file.match(/^<p class="goal">(.*)<\/p>\n([\s\S]*)$/) ?? [];
  if (!goal) throw new Error('a lesson starts with <p class="goal">…</p>');
  const body = rest
    .trim()
    .split(/(<pre[\s\S]*?<\/pre>)/)
    .map((part, i) => (i % 2 ? codePanel(part, text) : markup(part, text, questionName)))
    .join('');
  return { goal: text.lesson.goal(goal), body };
}

// The whole lesson, with its header and its footer. lesson, before and after are { id, title }; before and after are
// missing at the ends of the course. If nobody has translated the lesson, foreign says in which language it is, and
// own in which language the page is: ' lang="en" dir="ltr"' and ' lang="fa" dir="rtl"'.
export function lessonArticle({ lesson, before, after, content, text, byline, foreign = '', own = '' }) {
  const { id, part, hour, section, title } = lesson;
  const words = text.lesson;
  const where = words.section(part, section);
  const home = { id: 'home', title: words.overview };
  const link = (name, label, to) => `<a class="${name}" href="#${to.id}"><small>${label}</small>${to.title}</a>`;
  const previous = before ? link('prev', words.previous, before) : link('prev', words.backTo, home);
  const next = after ? link('next', words.next, after) : link('next', words.backTo, home);
  const note = foreign ? `<aside class="note"${own}><p>${words.notTranslated}</p></aside>\n` : '';
  return `<!-- ${where} / ${title} -->
<article id="${id}" class="lesson" data-part="${part}" data-hour="${hour}" data-title="${asAttribute(title)}"${foreign}>
<header${own}><p class="where">${where}</p>
<h1 tabindex="-1">${title}</h1>
<p class="goal"${foreign}><span class="box" aria-hidden="true"></span><span>${content.goal}</span></p></header>
<div class="citation"${own}>
${byline}
<button type="button" class="cite" aria-live="polite">${words.cite}</button>
<label><input type="checkbox" checked> ${words.credit}</label>
</div>
${note}${content.body}
<footer${own}><button type="button" class="done" data-done="${id}">${words.done}</button>
<nav aria-label="${words.links}">${previous}${next}</nav></footer>
</article>`;
}

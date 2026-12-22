// Puts the code from data/parts.mjs and the words from text/<language>.mjs together: the sixteen parts as HTML, and what
// the search knows about them.
import { GROUPS, PARTS } from './data/parts.mjs';
import { codeLines, escapeHtml, shortCode } from './highlight.mjs';

// Text with `code` in it. Short pieces of code stay on one line.
const withCode = (text) =>
  text
    .split('`')
    .map((piece, i) => {
      if (i % 2 === 0) return escapeHtml(piece);
      return `<code${piece.length < 19 ? ' class="nb"' : ''}>${escapeHtml(piece)}</code>`;
    })
    .join('');

// A row in data/parts.mjs can be only its code. Here it always is an object, with a list of codes.
const asRow = (row) => {
  const { code, ...more } = typeof row === 'string' || Array.isArray(row) ? { code: row } : row;
  return { codes: [code].flat(), ...more };
};

// Everything that data/parts.mjs names needs words in the text file, and all words there need something to explain.
function checkNames(where, names, words = {}) {
  const missing = names.filter((name) => !(name in words));
  const unknown = Object.keys(words).filter((name) => !names.includes(name));
  if (missing.length) throw new Error(`Cheat sheet, ${where}: the text file has no words for ${missing.join(', ')}`);
  if (unknown.length) throw new Error(`Cheat sheet, ${where}: the text file has too much: ${unknown.join(', ')}`);
}
function checkText(text) {
  checkNames('groups', Object.keys(GROUPS), text.groups);
  checkNames('parts', Object.keys(PARTS), text.parts);
  for (const [id, { content }] of Object.entries(PARTS)) {
    const { rows, signs, notes, captions } = text.parts[id];
    const all = (names) => content.flatMap(names).filter(Boolean);
    checkNames(
      `${id}.rows`,
      all((piece) => Object.keys(piece.rows ?? {})),
      rows,
    );
    checkNames(
      `${id}.signs`,
      all((piece) => Object.keys(piece.signs ?? {})),
      signs,
    );
    checkNames(
      `${id}.notes`,
      all((piece) => [piece.note, piece.onScreen]),
      notes,
    );
    checkNames(
      `${id}.captions`,
      all((piece) => piece.caption),
      captions,
    );
  }
}

// All parts in one language. text: the text file, lessonLink: the address of a lesson
export function buildParts(text, lessonLink) {
  checkText(text);
  let figures = 0; // every title of a figure has a number, because its button has to point at it

  const table = ({ rows, look }, words) => {
    const oneRow = ([name, row]) => {
      const { codes, wide, codeFromText } = asRow(row);
      const shown = (codeFromText ? [words.rows[name].code] : codes).map((code) =>
        // the long names of files may break after their folder
        look === 'path' ? escapeHtml(code).replace('/', '/<wbr>') : shortCode(code),
      );
      return `<div${wide ? ' class="wide"' : ''}><dt>${shown.map((code) => `<code>${code}</code>`).join(' ')}</dt><dd>${withCode(words.rows[name].says)}</dd></div>`;
    };
    return `<dl class="rows${look ? ` ${look}` : ''}">${Object.entries(rows).map(oneRow).join('')}</dl>`;
  };

  const figure = ({ file, caption, language, code }, words) => {
    const id = `file${++figures}`;
    const title = file ?? words.captions[caption];
    return `<figure><figcaption><span id="${id}">${title}</span><button type="button" class="copy" aria-describedby="${id}">${text.copy}</button></figcaption><pre><code>${codeLines(code, language)}</code></pre></figure>`;
  };

  const paragraph = ({ note, onScreen }, words) => {
    const before = onScreen ? `<span class="scr" hidden>${withCode(words.notes[onScreen])} </span>` : '';
    return `<p class="note">${before}${withCode(words.notes[note])}</p>`;
  };

  const checklist = (words) =>
    `<ul class="check">${words.checklist.map((check) => `<li>${withCode(check)}</li>`).join('')}</ul>`;

  const signButtons = ({ signs }, words) => {
    const button = ([name, sign]) =>
      `<li><button type="button"><b>${sign === '𝓁' ? shortCode(sign) : sign}</b>${words.signs[name]}</button></li>`;
    return `<ul class="signs">${Object.entries(signs).map(button).join('')}</ul>`;
  };

  const oneOf = (piece, words) => {
    if (piece.rows) return table(piece, words);
    if (piece.code) return figure(piece, words);
    if (piece.note) return paragraph(piece, words);
    if (piece.signs) return signButtons(piece, words);
    return checklist(words);
  };

  const onePart = ([id, { lesson, content }]) => {
    const words = text.parts[id];
    return `<section class="block" id="${id}"><header><h2>${words.title}</h2><a href="${lessonLink(lesson)}" aria-label="${text.lessonAbout(words.title)}">${text.lesson}</a></header>${content.map((piece) => oneOf(piece, words)).join('')}</section>`;
  };

  // In the order of the paper, because the figures are numbered that way. The groups pick them from here
  return Object.fromEntries(Object.entries(PARTS).map((part) => [part[0], onePart(part)]));
}

// The parts in their groups, as they stand on a screen
export const buildGroups = (text, parts) =>
  Object.entries(GROUPS)
    .map(
      ([id, names]) =>
        `<section class="group" id="${id}" aria-labelledby="g-${id}"><p class="name" id="g-${id}">${text.groups[id]}</p><div class="cols">${names.map((name) => parts[name]).join('\n')}</div></section>`,
    )
    .join('\n');

// The list of all parts, on the left or behind a button
export const buildList = (text) =>
  Object.entries(GROUPS)
    .map(([id, names]) => {
      const links = names.map((name) => `<li><a class="to" href="#${name}">${text.parts[name].title}</a></li>`);
      return `<div><a class="to big-to" href="#${id}">${text.groups[id]}</a><ul>${links.join('')}</ul></div>`;
    })
    .join('');

// What the search finds besides the words on the page:
// { promises: { first: '…', also: '…', rows: ['…', …] }, … }, with one text for every row, from top to bottom
export function searchWords(text) {
  const join = (...words) => words.filter(Boolean).join(' ');
  const ofPart = ([id, { signs, content }]) => {
    const words = text.parts[id];
    const table = content.find((piece) => piece.rows)?.rows ?? {};
    const rows = Object.entries(table).map(([name, row]) => join(asRow(row).signs, words.rows[name].search));
    return [id, { first: words.searchFirst ?? '', also: join(signs, words.search), rows }];
  };
  return Object.fromEntries(Object.entries(PARTS).map(ofPart));
}

export const lessonsUsed = () => Object.values(PARTS).map((part) => part.lesson);

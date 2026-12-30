import { tasks, totals } from './model.js';

// Keep the worksheet, separate key and reports in sync with the on-screen exercises.
// None of the three need an external service or a student record.
function addTo(parent, tag, text) {
  const part = document.createElement(tag);
  if (text !== undefined) part.textContent = text;
  parent.append(part);
  return part;
}

function headingFor(id, position) {
  return position + 1 + '. ' + T.lessons[id].title;
}

function exerciseSheet(ids, key) {
  const root = document.createDocumentFragment();
  ids.forEach((id, i) => {
    const task = tasks[id];
    const exercise = T.exercises[id];
    const block = addTo(root, 'section');
    addTo(block, 'h3', headingFor(id, i));
    if (key) {
      addTo(block, 'b', T.steps[0] + ' · ' + task.number);
      addTo(block, 'p', exercise.result);
      addTo(block, 'b', T.steps[1] + ' · ' + (task.choice + 1) + '. ' + exercise.choices[task.choice]);
      addTo(block, 'p', exercise.why);
    } else {
      addTo(block, 'pre', task.example).dir = 'ltr';
      addTo(block, 'p', exercise.trace + '  ________');
      addTo(block, 'p', exercise.ask);
      const list = addTo(block, 'ol');
      for (const choice of exercise.choices) addTo(list, 'li', choice);
      addTo(block, 'div', T.working).className = 'ruled';
    }
  });
  return root;
}

function reportFor(ids, state, name) {
  const summary = totals(state);
  const title = summary.done === summary.size ? T.complete : T.underway;
  const scores = ({ done, first, tries, size }) => [T.progress(done, size), T.first(first), T.tries(tries)].join(' · ');
  const root = document.createDocumentFragment();
  const header = addTo(root, 'div');
  addTo(header, 'p', name + ' · ' + new Date().toLocaleDateString(document.documentElement.lang));
  addTo(header, 'h3', title);
  addTo(header, 'p', scores(summary));
  ids.forEach((id, index) => {
    const block = addTo(root, 'section');
    addTo(block, 'h3', headingFor(id, index));
    addTo(block, 'p', scores(totals(state.slice(index * 2, index * 2 + 2))));
  });
  return root;
}

// A plain-text report can be saved on a computer without a PDF printer.
function downloadReport(report, url) {
  const source = document.querySelector('body > .byline');
  const lines = [
    T.title + ' · ' + T.report,
    ...Array.from(report.querySelectorAll('h3, p'), (el) => el.textContent),
    '',
    T.reportNote,
    url,
    '',
    ...Array.from(source.querySelectorAll('a'), (el) => el.textContent + ' ' + el.href),
  ];
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], { type: 'text/plain;charset=utf-8' }));
  link.download = 'rattlify-academy.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

// A regular flow container prints on as many sheets as needed, even from a modal.
// Keep a credit on every handout and never put answers on student worksheets.
function preparePaper(ids, mode, url) {
  const paper = document.querySelector('#paper');
  const credit = document.querySelector('body > .byline');
  const results = mode === 'report';
  const key = mode === 'key';
  paper.replaceChildren();
  const content = results ? document.querySelector('#results').cloneNode(true) : exerciseSheet(ids, key);
  const sections = [...content.children];
  const perPage = results ? 7 : key ? 3 : 2;
  for (let i = 0; i < sections.length; i += perPage) {
    const sheet = addTo(paper, 'article');
    const page = 1 + i / perPage + ' / ' + Math.ceil(sections.length / perPage);
    addTo(sheet, 'h2', [T.title, T[mode], page].join(' · '));
    if (!key && !results) {
      addTo(sheet, 'p', T.who + ' __________________________    ' + T.date + ' ____________');
      addTo(sheet, 'p', T.paperInstructions);
    }
    sheet.append(...sections.slice(i, i + perPage));
    if (results) addTo(sheet, 'p', T.reportNote);
    addTo(sheet, 'small', url).dir = 'ltr';
    sheet.append(credit.cloneNode(true));
  }
}

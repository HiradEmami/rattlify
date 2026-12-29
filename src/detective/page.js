const $ = (sel) => document.querySelector(sel);
const all = (sel) => [...document.querySelectorAll(sel)];
const put = (sel, value) => {
  $(sel).textContent = value;
};
const numeral = (n) => n.toLocaleString(document.documentElement.lang);
const sheet = resultSheet($('dialog'), T);
const picker = $('.picker');
const storageKey = 'learn-rattle.detective.v1';
const records = {};
let file, record, probe, choice;
const score = (tests, misses, hint) =>
  [T.tests + ' ' + numeral(tests), T.misses + ' ' + numeral(misses), hint ? T.used : T.clean].join(' · ');
const total = () => CASES.filter((item) => records[item.id].completed).length;

function load() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    $('#temporary').hidden = false;
  }
  for (const item of CASES) records[item.id] = evidence(saved?.[item.id], item);
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    $('#temporary').hidden = false;
  }
}
function openCase(move) {
  $('dialog').close();
  const address = caseLink(location.hash);
  file = address.file;
  record = records[file.id];
  probe = record.seen.at(-1) ?? 0;
  choice = record.solved ? file.fault : null;
  const words = T.files[file.id];
  put('#name', words.name);
  put('#story', words.story);
  put('#code', file.fix);
  put('#fix', words.fix);
  put('#hint p', words.hint);
  $('#hint').open = record.hint;
  $('#unknown').hidden = !address.invalid;
  const target = address.target;
  $('#target').hidden = !target;
  if (target) put('#beat', score(target.tests, target.misses, target.hint));
  for (const link of all('.languages a')) {
    const [page] = link.getAttribute('href').split('#');
    link.setAttribute('href', page + (address.invalid ? '' : location.hash));
  }
  for (const link of all('[data-lesson]')) link.hidden = link.dataset.lesson !== file.id;
  $('#probes').replaceChildren(
    ...file.tests.map((args, index) => {
      const button = document.createElement('button');
      button.textContent = args.join(', ');
      button.addEventListener('click', () => {
        probe = index;
        render();
      });
      return button;
    }),
  );
  $('#suspects').replaceChildren(
    ...words.theories.map((name, index) => {
      const button = document.createElement('button');
      const letter = document.createElement('b');
      letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement('span');
      label.textContent = name;
      const value = document.createElement('code');
      value.dir = 'ltr';
      button.append(letter, label, value);
      button.addEventListener('click', () => {
        choice = index;
        render();
      });
      return button;
    }),
  );
  render();
  $('main').hidden = $('#share').hidden = false;
  if (move) {
    $('#name').focus({ preventScroll: true });
    $('.trail').scrollIntoView({ block: 'nearest' });
  }
}

function log(focus) {
  $('#evidence').replaceChildren(
    ...[-1, ...record.seen].map((index) => {
      const row = experiment(file, index);
      const tr = document.createElement('tr');
      if (index === focus) tr.classList.add('current');
      for (const text of [row.input, row.expected, row.observed]) {
        const cell = document.createElement('td');
        cell.dir = 'ltr';
        cell.textContent = text;
        tr.append(cell);
      }
      tr.classList.toggle('different', row.observed !== row.expected);
      return tr;
    }),
  );
}
function render() {
  const { seen, misses, hint, solved } = record;
  document.body.dataset.state = solved ? 'solved' : 'investigating';
  put('#progress', numeral(total()) + ' / ' + numeral(CASES.length));
  for (const link of all('[data-case]')) {
    const id = link.dataset.case;
    const done = records[id].completed;
    link.classList.toggle('done', done);
    link.setAttribute('aria-label', link.textContent + ' · ' + T.files[id].name + (done ? ' · ' + T.solved : ''));
    if (id === file.id) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
  const label = solved ? T.result : T.share;
  put('#share span', label);
  $('#share').setAttribute('aria-label', label);
  $('#win').hidden = $('#repair').hidden = !solved;
  $('#lab').hidden = $('#investigate').hidden = $('.forecast').hidden = solved;
  $('#feedback').hidden = true;
  const row = experiment(file, probe);
  log(probe);
  put('#tests', numeral(seen.length) + ' / ' + numeral(file.tests.length));
  put('#preview', row.input);
  for (const [i, button] of all('#probes button').entries()) {
    button.classList.toggle('tested', seen.includes(i));
    button.setAttribute('aria-pressed', String(i === probe));
    button.setAttribute('aria-label', button.textContent + (seen.includes(i) ? ' · ' + T.logged : ''));
  }
  $('#run').disabled = seen.includes(probe);
  put('#run span', seen.includes(probe) ? T.observed + ' ' + row.observed : T.run);
  for (const [i, button] of all('#suspects button').entries()) {
    button.disabled = solved;
    button.setAttribute('aria-pressed', String(choice === i));
    button.classList.toggle('ruled-out', solved ? i !== file.fault : misses.includes(i));
    const value = button.querySelector('code');
    value.hidden = solved;
    value.textContent = '→ ' + row.forecasts[i];
    value.setAttribute('aria-label', T.predicted + ' ' + row.forecasts[i]);
  }
  $('#submit').disabled = choice === null;
  if (solved) {
    put('#score', score(seen.length, misses.length, hint));
    $('#finished').hidden = total() !== CASES.length;
    $('#next').hidden = total() === CASES.length;
  }
}
$('#run').addEventListener('click', () => {
  if (record.solved || record.seen.includes(probe)) return;
  record.seen.push(probe);
  save();
  render();
});
$('#submit').addEventListener('click', () => {
  if (choice === null || record.solved) return;
  const { kind, row } = investigate(file, record.seen, choice);
  if (kind === 'solved') {
    record.completed = record.solved = true;
    save();
    render();
    $('#win').focus({ preventScroll: true });
    $('#win').scrollIntoView({ block: 'nearest' });
    return;
  }
  if (row) {
    if (!record.misses.includes(choice)) record.misses.push(choice);
    probe = row.index;
    put('#example', row.input);
    put('#guess', row.forecasts[choice]);
    put('#actual', row.observed);
    save();
    render();
  }
  document.body.dataset.state = kind;
  $('#mismatch').hidden = !row;
  put('#verdict', T[kind]);
  $('#feedback').hidden = false;
  $('#feedback').focus({ preventScroll: true });
  $('#feedback').scrollIntoView({ block: 'nearest' });
});
$('#hint').addEventListener('toggle', () => {
  if ($('#hint').open && !record.hint) {
    record.hint = true;
    save();
  }
});
$('#next').addEventListener('click', () => {
  const after = CASES.indexOf(file) + 1;
  const next = CASES.slice(after)
    .concat(CASES.slice(0, after))
    .find((item) => !records[item.id].completed);
  if (next) location.hash = next.id;
});
$('#replay').addEventListener('click', () => {
  records[file.id] = evidence({ completed: true }, file);
  save();
  openCase(true);
});
function share() {
  const lines = ['Rattlify · ' + TITLE + ' · ' + T.files[file.id].name];
  let url = ONLINE + '#' + file.id;
  const { seen, misses, hint, solved } = record;
  if (solved) {
    lines.push(score(seen.length, misses.length, hint));
    url += '/' + seen.length + '-' + misses.length + (hint ? 'h' : 'n');
  }
  sheet(solved ? T.result : T.share, lines, url);
}
$('#share').addEventListener('click', share);
$('#share-win').addEventListener('click', share);
if (picker) {
  const outside = (e) => {
    if (!picker.contains(e.target)) picker.open = false;
  };
  document.addEventListener('click', outside);
  document.addEventListener('focusin', outside);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}
window.addEventListener('hashchange', () => openCase(true));
window.addEventListener('storage', (event) => {
  if (event.key === storageKey || event.key === null) {
    load();
    openCase(false);
  }
});
load();
openCase(false);

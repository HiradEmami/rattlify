const $ = (sel) => document.querySelector(sel);
const put = (sel, value) => {
  $(sel).textContent = value;
};
const numeral = (n) => n.toLocaleString(document.documentElement.lang);
const sheet = resultSheet($('dialog'), T);
const picker = $('.picker');
const key = 'learn-rattle.fix.v1';
const historyByRound = {};
const solved = new Set();
let round, record, initial, report;
const scores = (tries, hint) => T.score + ' ' + numeral(tries) + ' · ' + (hint ? T.used : T.clean);
const maskOk = (n) => Number.isInteger(n) && n >= 1 && n <= 15;
const inputLabel = (example) => example.inputs.map((n, i) => round.args[i] + ' = ' + n).join(', ');
const setLink = (link, fragment) => link.setAttribute('href', link.getAttribute('href').split('#')[0] + fragment);
function fresh(completed = 0) {
  return { mask: 0, tried: [], hint: false, completed };
}
function load() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(key));
  } catch {
    $('#temporary').hidden = false;
  }
  for (const item of ROUNDS) {
    const data = saved?.[item.id];
    const state = fresh();
    if (data) {
      if (maskOk(data.completed) && inspect(item, data.completed).kind === 'won') {
        solved.add(item.id);
        state.completed = data.completed;
      }
      state.hint = data.hint === true;
      state.mask = maskOk(data.mask) ? data.mask : 0;
      if (Array.isArray(data.tried)) {
        for (const n of data.tried.slice(0, 15)) {
          if (!maskOk(n) || state.tried.includes(n)) break;
          state.tried.push(n);
          if (inspect(item, n).kind === 'won') {
            state.completed = state.mask = n;
            solved.add(item.id);
            break;
          }
        }
      }
    }
    historyByRound[item.id] = state;
  }
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(historyByRound));
  } catch {
    $('#temporary').hidden = false;
  }
}
function progress() {
  put('#progress', numeral(solved.size) + ' / ' + numeral(ROUNDS.length));
  for (const link of document.querySelectorAll('[data-round]')) {
    const id = link.dataset.round;
    link.classList.toggle('done', solved.has(id));
    link.setAttribute(
      'aria-label',
      link.textContent + ' · ' + T.rounds[id].name + (solved.has(id) ? ' · ' + T.solved : ''),
    );
    if (id === round.id) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
}
function openRound(move) {
  $('dialog').close();
  const target = route(location.hash);
  round = target.round;
  record = historyByRound[round.id];
  let preferred;
  try {
    preferred = JSON.parse(sessionStorage.getItem('learn-rattle.example.' + round.id));
  } catch {}
  initial = original(round, preferred);
  const words = T.rounds[round.id];
  $('#unknown').hidden = !target.invalid;
  $('#target').hidden = !target.target;
  if (target.target) put('#beat', scores(target.target.tries, target.target.hint));
  put('#name', words.name);
  put('#job', words.job);
  put('#summary p', words.fix);
  $('#rules').replaceChildren(
    ...words.rules.map((rule) => {
      const li = document.createElement('li');
      li.textContent = rule;
      return li;
    }),
  );
  put('#hint p', T.hints[round.id]);
  $('#hint').open = record.hint;
  $('#options').replaceChildren(
    ...additions[round.id].map(([formula, label], i) => {
      const choice = document.createElement('button');
      const code = document.createElement('code');
      const caption = document.createElement('span');
      code.dir = 'ltr';
      code.textContent = formula;
      caption.textContent = T.choices[label];
      choice.append(code, caption);
      choice.addEventListener('click', () => {
        record.mask ^= 1 << i;
        save();
        render();
      });
      return choice;
    }),
  );
  setLink($('#back'), '#' + round.id);
  for (const a of document.querySelectorAll('.languages a')) setLink(a, target.invalid ? '' : location.hash);
  progress();
  render();
  $('main').hidden = $('#share').hidden = false;
  if (move) {
    $('#name').focus({ preventScroll: true });
    $('.trail').scrollIntoView({ block: 'nearest' });
  }
}

function render() {
  const { mask, tried } = record;
  report = tried.includes(mask) ? inspect(round, mask, initial.example) : null;
  const won = report?.kind === 'won';
  const strict = report?.kind === 'strict';
  document.body.dataset.state = report?.kind ?? 'editing';
  put('#tries', numeral(tried.length));
  const label = won ? T.result : T.share;
  put('#share span', label);
  $('#share').setAttribute('aria-label', label);
  for (const [i, choice] of [...$('#options').children].entries()) {
    const on = !!(mask & (1 << i));
    choice.setAttribute('aria-pressed', String(on));
    choice.hidden = won && !on;
    choice.disabled = won;
    choice.classList.toggle('blocked', strict && choice.querySelector('code').textContent === report.blocked);
  }
  $('#hint').hidden = $('#test').hidden = $('#choose').hidden = $('#sample').hidden = won;
  $('#test').disabled = !mask || !!report;
  $('#feedback').hidden = !report || won;
  $('#summary').hidden = $('#win').hidden = !won;
  if (won) {
    put('#total', numeral(report.total));
    put('#tiles', tried.map((n) => ({ strict: '🟨', weak: '🟥', won: '🟩' })[inspect(round, n).kind]).join(''));
    put('#stats', scores(tried.length, record.hint));
    $('#finished').hidden = solved.size !== ROUNDS.length;
    $('#next').hidden = solved.size === ROUNDS.length;
    return;
  }
  const sample = report?.kind === 'weak' ? report.example : initial.example;
  put('#input', inputLabel(sample));
  put('#wrong', sample.actual);
  put('#correct', sample.wanted);
  if (!report) return;
  put('#verdict', T[report.kind]);
  put('#explain', strict ? T.blocked : T.escaped);
  const ex = report.example;
  put('#witness', inputLabel(ex) + '  →  ' + (strict ? 'r = ' + ex.wanted : 'r = ' + ex.actual + ' ≠ ' + ex.wanted));
  $('#remaining').hidden = strict;
  if (!strict) put('#count', numeral(report.remaining));
}

$('#test').addEventListener('click', () => {
  if (!record.mask || report) return;
  record.tried.push(record.mask);
  if (inspect(round, record.mask).kind === 'won') {
    solved.add(round.id);
    record.completed = record.mask;
    progress();
  }
  save();
  render();
  const panel = report.kind === 'won' ? $('#win') : $('#feedback');
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'nearest' });
});
$('#hint').addEventListener('toggle', () => {
  if ($('#hint').open && !record.hint) {
    record.hint = true;
    save();
  }
});
$('#next').addEventListener('click', () => {
  const after = ROUNDS.indexOf(round) + 1;
  const next = ROUNDS.slice(after)
    .concat(ROUNDS.slice(0, after))
    .find((item) => !solved.has(item.id));
  if (next) location.hash = next.id;
});
$('#replay').addEventListener('click', () => {
  historyByRound[round.id] = fresh(record.completed);
  save();
  openRound(true);
});
function share() {
  const won = report?.kind === 'won';
  const lines = ['Rattlify · ' + TITLE + ' · ' + T.rounds[round.id].name];
  let url = ONLINE + '#' + round.id;
  if (won) {
    lines.push($('#tiles').textContent, scores(record.tried.length, record.hint));
    url += '/' + record.tried.length + (record.hint ? 'h' : 'n');
  }
  sheet(won ? T.result : T.share, lines, url);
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
window.addEventListener('hashchange', () => openRound(true));
window.addEventListener('storage', (event) => {
  if (event.key === key || event.key === null) {
    solved.clear();
    load();
    openRound(false);
  }
});
load();
openRound(false);

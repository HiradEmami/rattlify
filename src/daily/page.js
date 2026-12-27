const $ = (selector) => document.querySelector(selector);
const put = (selector, text) => {
  $(selector).textContent = text;
};
const locale = document.documentElement.lang;
const numeral = (n) => n.toLocaleString(locale);
const fill = (text, n) => text.replace('{n}', numeral(n));
const storageKey = 'learn-rattle.daily.v1';
const sheet = resultSheet($('dialog'), T);
const picker = $('.picker');
const labels = ['low', 'high'];
const prettyDate = new Intl.DateTimeFormat(locale, {
  weekday: 'short',
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
const saved = () => {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    $('#temporary').hidden = false;
  }
  return {};
};
let records = saved();
let active, task, round, selection, lastDay;
const wins = () => round.attempts.length > 0 && outcome(task, round.attempts.at(-1)) === 'won';
const hintLabel = () => (round.hint ? T.used : T.clean);
const score = () => SCORE + ' ' + numeral(round.attempts.length);
const tiles = () => round.attempts.map((n) => ({ won: '🟩', failed: '🟥', honest: '🟨' })[outcome(task, n)]).join('');

function save() {
  // Preserve other dates when two tabs are open at once.
  records = { ...records, ...saved(), [active.date]: round };
  try {
    localStorage.setItem(storageKey, JSON.stringify(records));
  } catch {
    $('#temporary').hidden = false;
  }
}
function time() {
  const now = Date.now();
  const today = dateOf(now);
  if (lastDay !== today) {
    lastDay = today;
    // Keep an open board intact across midnight. A practice round can't earn today's streak.
    const archive = active.date !== today;
    $('#archive').hidden = !archive;
    put('#streak', numeral(streak(records, now)));
  }
  const seconds = Math.ceil((DAY - (now % DAY)) / 1000);
  put(
    '#timer',
    [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':'),
  );
}
function openDay() {
  $('dialog').close();
  const today = dateOf(Date.now());
  active = destination(location.hash, today);
  task = puzzle(active.date);
  selection = null;
  round = readRound(task, records[active.date]);
  const date = $('time');
  date.dateTime = active.date;
  date.textContent = prettyDate.format(new Date(active.date));
  $('#unknown').hidden = !active.invalid;
  $('#target').hidden = !active.score;
  if (active.score)
    put('#beat', SCORE + ' ' + numeral(active.score.tries) + ' · ' + (active.score.hint ? T.used : T.clean));
  for (const link of document.querySelectorAll('.languages a')) {
    const [page] = link.getAttribute('href').split('#');
    link.setAttribute('href', page + (active.invalid ? '' : location.hash));
  }
  put('#job', T.jobs[task.job]);
  put('#a', task.a);
  put('#b', task.b);
  const rules = [...labels, task.kind].map((key, i) => {
    const row = document.createElement('li');
    const status = document.createElement('span');
    const text = document.createElement('strong');
    text.textContent = fill(T.rules[key], [task.low, task.high, task.k ?? 0][i]);
    row.append(status, text);
    return row;
  });
  $('#promises').replaceChildren(...rules);
  put('#clue', fill(T.clue, task.goal));
  $('#keys').replaceChildren(
    ...values.map((n) => {
      const button = document.createElement('button');
      button.textContent = n;
      button.addEventListener('click', () => {
        selection = n;
        render();
      });
      return button;
    }),
  );
  lastDay = null;
  time();
  render();
  $('main').hidden = false;
  $('#share').hidden = false;
}
function render() {
  const won = wins();
  const last = round.attempts.at(-1);
  const checked = selection === null && last !== undefined;
  const verdict = checked ? outcome(task, last) : null;
  const status = checked ? checks(task, last) : [];
  document.body.dataset.state = verdict ?? 'playing';
  [...$('#promises').children].forEach((row, i) => {
    row.dataset.kept = checked ? String(status[i]) : '';
    row.firstElementChild.textContent = checked ? (status[i] ? '✓' : '×') : numeral(i + 1);
  });
  $('#hint').hidden = round.hint || won;
  $('#clue').hidden = !round.hint;
  put('#tries', numeral(round.attempts.length));
  put('#number', selection ?? last ?? '?');
  put('#message', verdict && !won ? T[verdict] : '');
  for (const [n, button] of [...$('#keys').children].entries()) {
    button.setAttribute('aria-pressed', String(selection === n));
    button.disabled = round.attempts.includes(n);
  }
  $('#submit').disabled = selection === null;
  $('#play').hidden = won;
  $('#win').hidden = !won;
  const label = won ? T.result : T.share;
  put('#share span', label);
  $('#share').setAttribute('aria-label', label);
  if (won) {
    put('#winner', last);
    put('#correct', task.goal);
    put('#why', fill(T.why, task.goal));
    put('#fix', 'r = ' + formulas[task.job]);
    put('#tiles', tiles());
    put('#stats', score() + ' · ' + hintLabel());
  }
}
$('#submit').addEventListener('click', () => {
  if (selection === null || wins()) return;
  round.attempts.push(selection);
  selection = null;
  round.credited = wins() && dateOf(Date.now()) === active.date;
  save();
  lastDay = null;
  time();
  render();
  if (wins()) $('#win').focus();
  else {
    $('#message').focus({ preventScroll: true });
    $('#message').scrollIntoView({ block: 'nearest' });
  }
});
$('#hint').addEventListener('click', () => {
  if (wins()) return;
  round.hint = true;
  save();
  render();
  $('#clue').focus();
});
function share() {
  const lines = ['Rattlify · ' + TITLE + ' · ' + active.date];
  let url = ONLINE + '#' + active.date;
  if (wins()) {
    lines.push(tiles(), score() + ' · ' + hintLabel());
    url += '/' + round.attempts.length + (round.hint ? 'h' : 'n');
  }
  sheet(wins() ? T.result : T.share, lines, url);
}
$('#share').addEventListener('click', share);
$('#share-win').addEventListener('click', share);
$('#today').addEventListener('click', () => {
  if (location.hash) location.hash = '';
  else openDay();
});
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
window.addEventListener('hashchange', openDay);
window.addEventListener('storage', (e) => {
  if (e.key === storageKey || e.key === null) {
    records = saved();
    openDay();
  }
});
openDay();
setInterval(time, 1000);

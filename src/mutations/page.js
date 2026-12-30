import {
  levels,
  perLevel,
  create,
  remix,
  current,
  summary,
  link,
  readLink,
  startHunt,
  revealTest,
  pick,
  advance,
  last,
} from './game.js';

const $ = (s) => document.querySelector(s);
const put = (s, v) => {
  $(s).textContent = v;
};
const lab = $('#lab').getAttribute('href');
const sessions = new Map();
const picker = $('.picker');
const timers = new WeakMap();
let game;
let previousTick;
let countdown;
let practiceLevel = 0;
const running = () => game.mode === 'survival';
const key = (g) => (g.mode === 'practice' ? levels[current(g).level] : 'survival');
const newSeed = () => 1 + Math.floor(Math.random() * 999999);
const puzzle = () => T.deck[current(game).index];
const mutation = () => puzzle().variants[current(game).variant];

function best() {
  const id = 'rattlify.mutations.v1.' + key(game);
  const { score } = summary(game);
  try {
    const stored = Number(localStorage.getItem(id));
    const previous = Number.isInteger(stored) && stored >= 0 && stored <= game.order.length * 2 ? stored : 0;
    if (score > previous) localStorage.setItem(id, String(score));
    return Math.max(previous, score);
  } catch {
    return score;
  }
}
function selectGame(next) {
  game = next;
  sessions.set(key(game), game);
  if (!running()) practiceLevel = current(game).level;
  $('#message').hidden = true;
  render();
}
function load() {
  sessions.clear();
  practiceLevel = 0;
  const entry = readLink(location.hash);
  selectGame(entry?.game ?? create());
  if (location.hash && !entry) {
    put('#message', T.bad);
    $('#message').hidden = false;
  } else if (entry?.result) {
    put('#message', T.challenge(entry.result.hits, entry.result.score));
    $('#message').hidden = false;
  }
}
function chooseLevel(n) {
  selectGame(sessions.get(levels[n]) ?? create('practice', n * perLevel));
}
$('#practice').onclick = () => chooseLevel(practiceLevel);
$('#survival').onclick = () => selectGame(sessions.get('survival') ?? create('survival', 0, newSeed()));
for (const b of document.querySelectorAll('[data-level]')) b.onclick = () => chooseLevel(Number(b.dataset.level));

function add(parent, tag, text, style) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (style) el.className = style;
  parent.append(el);
  return el;
}
function highlight(node, code) {
  for (const token of code.match(/[a-zA-Z_]\w*|\d+|./gu) ?? []) {
    if (/^(?:fn|if|else|true|false)$/.test(token)) add(node, 'span', token, 'keyword');
    else if (/^(?:u8|bool|\d+)$/.test(token)) add(node, 'span', token, 'num');
    else if (/^(?:requires|ensures|result)$/.test(token)) add(node, 'span', token, 'contract');
    else node.append(token);
  }
}
function codeBlock() {
  const p = puzzle(),
    v = mutation();
  const study = game.phase === 'study',
    answer = game.phase === 'answer';
  put('.file bdi', p.signature.split('(')[0] + '.rt');
  put('#badge', study ? T.original : T.changed);
  $('#signature').replaceChildren();
  highlight($('#signature'), 'fn ' + p.signature);
  $('#body').replaceChildren();
  highlight($('#body'), '{ ' + p.body + ' }');
  const root = $('#lines');
  root.replaceChildren();
  p.rows.forEach((source, i) => {
    const n = i + 1;
    const line = document.createElement('button');
    line.dataset.pick = n;
    line.disabled = game.phase !== 'hunt';
    const label = add(line, 'b', n);
    const text = add(line, 'code', '');
    if (n === v.number && !study) {
      if (answer) {
        line.className = 'target';
        highlight(text, v.left);
        add(text, 'del', v.from).setAttribute('aria-label', T.was + ' ' + v.from);
        text.append(' ');
        add(text, 'ins', v.to).setAttribute('aria-label', T.now + ' ' + v.to);
        highlight(text, v.right);
        label.innerHTML = T.icons.check;
      } else highlight(text, v.left + v.to + v.right);
    } else {
      highlight(text, source);
      if (answer && game.guess === n) {
        line.className = 'miss';
        label.innerHTML = T.icons.close;
      }
    }
    line.setAttribute(
      'aria-label',
      answer && n === v.number
        ? T.answer(n, v.from, v.to) + ' ' + v.left + v.to + v.right
        : T.target(n) + ' · ' + text.textContent,
    );
    line.onclick = (e) => guess(n, !e.detail);
    root.append(line);
  });
}
function outcome({ kind, key, result }) {
  return kind === 'pass' ? T.returned(result) : kind === 'skip' ? T.skip : T[key];
}
function evidence() {
  const show = game.phase === 'answer' || (game.phase === 'hunt' && game.clue);
  $('#evidence').hidden = !show;
  $('#hunt').hidden = game.phase !== 'hunt' || show;
  $('#test').hidden = game.phase !== 'hunt' || show;
  if (!show) return;
  const v = mutation();
  put('#evidence code', v.input);
  put('#before', outcome(v.before));
  put('#after', outcome(v.after));
}
function stats() {
  const { score, lives } = summary(game);
  const { level } = current(game);
  for (const id of ['practice', 'survival']) $('#' + id).setAttribute('aria-pressed', String(game.mode === id));
  $('.levels').hidden = running();
  for (const b of document.querySelectorAll('[data-level]'))
    b.setAttribute('aria-pressed', String(Number(b.dataset.level) === level));
  $('#health').hidden = !running();
  put('#health b', T.levels[levels[level]]);
  $('#health span').setAttribute('aria-label', T.lives(lives));
  $('#health span').title = T.lives(lives);
  [...document.querySelectorAll('#health svg')].forEach((heart, i) => heart.classList.toggle('lost', i >= lives));
  put('#points', T.points(score));
  put('.best b', T.best(best()));
  put('#round', T.round(game.at + 1, game.order.length));
  const marks = game.phase === 'finished' ? '#marks' : '#dots';
  $(marks).replaceChildren();
  game.order.forEach((_, i) =>
    add($(marks), 'i', '', i < game.grades.length ? 'grade' + game.grades[i] : i === game.at ? 'here' : ''),
  );
}
function result() {
  const { score, lives, hits } = summary(game);
  put('#final h2', running() ? (lives ? T.won : T.out) : T.completed);
  put('#final p', T.found(hits, game.grades.length));
  put('#final b', T.scoreOf(score, game.order.length * 2));
  put('#tip', T.clean(game.grades.filter((x) => x === 2).length));
}
function render() {
  clearInterval(countdown);
  $('main').dataset.phase = game.phase;
  stats();
  const complete = game.phase === 'finished';
  $('.work').hidden = complete;
  $('#final').hidden = !complete;
  if (complete) {
    result();
    return;
  }
  const study = game.phase === 'study',
    answer = game.phase === 'answer';
  const v = mutation(),
    p = puzzle(),
    text = T.puzzles[p.id];
  const { variant } = current(game);
  codeBlock();
  $('#prompt').hidden = $('#mutate').hidden = !study;
  $('#next').hidden = $('#lab').hidden = !answer;
  $('#timer').hidden = !running();
  $('#lab').setAttribute('href', answer ? lab + v.hash : lab);
  put(
    '#tip',
    study
      ? running()
        ? T.survivalTip
        : T.bonus
      : answer
        ? T.answer(v.number, v.from, v.to)
        : game.clue
          ? T.clue
          : T.keys,
  );
  if (study) {
    put('#title', text[0]);
    put('#goal', text[1]);
  } else if (answer) {
    const points = game.grades[game.at];
    put('#title', points ? T.good + ' +' + points : T.miss);
    put('#goal', T.target(v.number) + ' · ' + text[2 + variant]);
    put('#next span', last(game) ? T.finish : T.next);
  } else {
    put('#title', T.hunt);
    put('#goal', game.clue ? T.withTest : T.choose);
    if (running() && !game.clue) {
      previousTick = performance.now();
      clock();
      countdown = setInterval(tick, 160);
    }
  }
  evidence();
}
function moveTo(selector, focus) {
  const node = $(selector);
  if (focus) node.focus({ preventScroll: true });
  if (node.getBoundingClientRect().top < 0 || node.getBoundingClientRect().bottom > innerHeight)
    node.scrollIntoView({ block: 'nearest' });
}
$('#mutate').onclick = (e) => {
  const keyboard = !e.detail;
  startHunt(game);
  if (running()) timers.set(game, current(game).seconds * 1000);
  render();
  moveTo('[data-pick="1"]', keyboard);
};
function guess(n, keyboard = false) {
  if (game.phase !== 'hunt' || n > puzzle().rows.length) return;
  pick(game, n, mutation().number);
  render();
  moveTo('#next', keyboard);
}
function showTest() {
  clearInterval(countdown);
  const returnFocus = document.activeElement === $('#test') && $('#test').matches(':focus-visible');
  revealTest(game);
  evidence();
  put('#goal', T.withTest);
  put('#tip', T.clue);
  if (returnFocus) moveTo('[data-pick="1"]', true);
}
$('#test').onclick = () => showTest();
$('#next').onclick = (e) => {
  advance(game);
  render();
  moveTo(game.phase === 'finished' ? '#final h2' : '#signature', false);
  if (!e.detail) $(game.phase === 'finished' ? '#final h2' : '#mutate').focus({ preventScroll: true });
};
function restart(same, keyboard) {
  selectGame(same ? create(game.mode, game.start, game.seed) : remix(game, newSeed()));
  moveTo('#signature', false);
  if (keyboard) $('#mutate').focus({ preventScroll: true });
}
$('#replay').onclick = (e) => restart(true, !e.detail);
$('#new').onclick = (e) => restart(false, !e.detail);

function clock() {
  const left = timers.get(game) ?? 0;
  put('#timer b', T.timer(Math.ceil(left / 1000)));
  $('#timer i').style.width = (100 * left) / (current(game).seconds * 1000) + '%';
}
// The countdown gives a clue, never a loss. Pause it while a dialog or another tab is open.
function tick() {
  const now = performance.now(),
    dt = now - previousTick;
  previousTick = now;
  if (!running() || game.phase !== 'hunt' || game.clue || document.hidden || $('dialog[open]') || picker?.open) return;
  const left = Math.max(0, timers.get(game) - dt);
  timers.set(game, left);
  if (!left) showTest();
  else clock();
}
document.addEventListener('visibilitychange', () => {
  previousTick = performance.now();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && picker?.open) {
    picker.open = false;
    picker.querySelector('summary').focus();
    return;
  }
  if (
    !e.repeat &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.metaKey &&
    !$('dialog[open]') &&
    !picker?.open &&
    /^[1-5]$/.test(e.key)
  )
    guess(Number(e.key), true);
});
$('#rules').onclick = () => $('#guide').showModal();

function share() {
  const finished = game.phase === 'finished';
  put('#share-title', finished ? T.shareResult : T.shareChallenge);
  put('#notice', finished ? T.shareEnd : running() ? T.shareRun : T.shareRound);
  const url = location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0];
  $('#link').value = url + link(game);
  put('#copy span', T.copy);
  $('#sheet').showModal();
  $('#link').select();
}
$('#share').onclick = $('#send').onclick = share;
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#link').value);
    put('#copy span', T.copied);
  } catch {
    put('#notice', T.fallback);
    $('#link').select();
  }
};
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
if (picker) {
  picker.ontoggle = () => {
    if (!picker.open) return;
    for (const a of picker.querySelectorAll('a'))
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + link(game));
  };
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) picker.open = false;
  });
}
window.addEventListener('hashchange', load);
$('main').hidden = false;
load();

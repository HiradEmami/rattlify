// What happens on the page. The builder puts everything into one script: the words T, LESSONS with the lessons that the
// puzzles lead to, and then rounds.js, helper.js, write.js and this file.
import { ROUNDS } from './rounds.js';
import { play, sentenceFor } from './helper.js';
import { makeWriter } from './write.js';

const root = document.documentElement;
const find = (selector, within = document) => within.querySelector(selector);
const findAll = (selector, within = document) => [...within.querySelectorAll(selector)];
const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const paragraph = (html, className) => `<p${className ? ` class="${className}"` : ''}>${html}</p>`;
const write = makeWriter(T, root.lang);
const wantsCalm = matchMedia('(prefers-reduced-motion: reduce)');

// What the browser remembers. Other pages of the site use the same storage, and it can be switched off.
const storage = {
  get(name) {
    try {
      return JSON.parse(localStorage.getItem('learn-rattle.' + name));
    } catch {
      return null;
    }
  },
  set(name, value) {
    try {
      localStorage.setItem('learn-rattle.' + name, JSON.stringify(value));
    } catch {}
  },
};
const savedPuzzles = () => {
  const saved = storage.get('game');
  return Array.isArray(saved) ? saved.filter((id) => ROUNDS.some((round) => round.id === id)) : [];
};

let solved = new Set(savedPuzzles());
let round = null; // the puzzle on the screen, or null at the end
let last = null; // the last answer of the helper, as long as you haven't changed anything
let wonAt = 0; // when, so that a double click doesn't skip the answer
let openedAt = -10000;
const picked = Object.fromEntries(ROUNDS.map(({ id }) => [id, []])); // which cards you chose, until you leave the page
const sawTrick = {}; // the puzzles in which you have already seen a trick

const wordsOf = ({ id }) => T.rounds[id];
const numberOf = (round) => ROUNDS.indexOf(round) + 1;
const chosen = () => picked[round.id].map((i) => Object.keys(round.promises)[i]);
// The next puzzle that isn't solved yet. After the last one it goes on with the first one.
const nextRound = () => {
  const here = numberOf(round);
  return [...ROUNDS.slice(here), ...ROUNDS.slice(0, here)].find(({ id }) => !solved.has(id));
};

// The picture: eyes and mouth of the helper, and of Rattle beside it
const MOODS = {
  asleep: { helper: ['shut', 'smile'], rattle: ['open', 'smile'] },
  ready: { helper: ['open', 'smile'], rattle: ['open', 'smile'] },
  trick: { helper: ['open', 'smile'], rattle: ['wide', 'o'] },
  stuck: { helper: ['wide', 'o'], rattle: ['wide', 'flat'] },
  won: { helper: ['open', 'flat'], rattle: ['open', 'smile'] },
};
function act(mood, sentence) {
  const setFace = (figure, [eyes, mouth]) => {
    figure.dataset.eye = eyes;
    figure.dataset.m = mouth;
  };
  find('.stage').dataset.mood = mood;
  findAll('.zz.w').forEach((helper) => setFace(helper, MOODS[mood].helper));
  setFace(find('.ra.w'), MOODS[mood].rattle);
  find('.bubble p').textContent = sentence;
}

// The board below the picture. rows: { name, value, mark }, where mark is 'good', 'bad' or nothing
function showBoard(title, rows = [], notes = '') {
  const isIdle = !rows.length && !notes;
  for (const element of [find('.board'), find('.stage'), root]) element.classList.toggle('idle', isIdle);
  const table = rows.map(
    ({ name, value, mark }) =>
      `<div${mark ? ` class="${mark}"` : ''}><dt>${name}</dt><dd>${escapeHtml(value)}</dd></div>`,
  );
  find('.board').innerHTML = `<h3>${title}</h3>${rows.length ? `<dl>${table.join('')}</dl>` : ''}${notes}`;
}

// The row of planks at the top
function updatePlanks() {
  for (const plank of findAll('.planks a')) {
    const its = ROUNDS.find(({ id }) => '#' + id === plank.hash);
    const isSolved = solved.has(its.id);
    plank.classList.toggle('laid', isSolved);
    plank.setAttribute('aria-label', (isSolved ? T.solvedPuzzle : T.puzzle)(numberOf(its), wordsOf(its).name));
    if (its === round) plank.setAttribute('aria-current', 'step');
    else plank.removeAttribute('aria-current');
  }
  root.classList.toggle('played', solved.size > 0);
  find('.count').textContent = T.count(solved.size, ROUNDS.length);
}

function nameButton(text) {
  find('.go').textContent = text;
}

// The speech bubble and the board keep their sizes while you choose, so that the promises don't jump away from your finger
function holdSizes(on) {
  for (const element of [find('.bubble'), find('.board')])
    element.style.minHeight = on ? element.getBoundingClientRect().height + 'px' : '';
}

// Some words depend on who promises something: usually the helper, sometimes you, and once you are the lazy one
const kindOf = (round) => (round.youAreLazy ? 'youAreLazy' : round.helperPromises ? 'youPromise' : 'usual');

const cardsOf = (round) => {
  const { picks, promises } = wordsOf(round);
  return round.youAreLazy
    ? round.picks.map((id) => picks[id].password)
    : Object.keys(round.promises).map((id) => promises[id]);
};
const card = (text, i) => {
  const isPicked = picked[round.id].includes(i);
  return (
    `<label class="card${round.youAreLazy ? ' typed' : ''}">` +
    `<input type="${round.youAreLazy ? 'radio' : 'checkbox'}" name="card" value="${i}"${isPicked ? ' checked' : ''}>` +
    `<span class="box" aria-hidden="true"></span><span>${escapeHtml(text)}</span></label>`
  );
};

// Puts a puzzle on the screen. moveThere: somebody asked for it, so go to the top and tell a screen reader
function openRound(newRound, moveThere) {
  round = newRound;
  root.dataset.view = 'round';
  const words = wordsOf(round);
  find('#name').textContent = words.name;
  find('#wish').innerHTML = round.youAreLazy ? words.wish : T.wish(words.wish);
  document.title = T.puzzle(numberOf(round), words.name);
  find('.fair').hidden = !!round.youAreLazy;

  const rules = Object.values(words.promises).map((rule) => `<li>${rule}</li>`);
  find('.deal').innerHTML =
    (words.given ? paragraph(words.given, 'about') : '') +
    (round.youAreLazy ? `<ul class="given">${rules.join('')}</ul>` : '');
  find('#ask').textContent = T.question[kindOf(round)];
  find('.about.own').textContent = words.about ?? '';
  find('.cards').innerHTML = cardsOf(round).map(card).join('');

  holdSizes(false);
  showBoard(T.board.empty);
  waitForYou();
  updatePlanks();
  if (moveThere) {
    openedAt = performance.now();
    scrollTo(0, 0);
    find('#name').focus({ preventScroll: true });
  }
}
// Before you ask, and after you have changed your mind
function waitForYou() {
  last = null;
  const kind = kindOf(round);
  const hasPicked = picked[round.id].length > 0;
  const usually = hasPicked ? T.helper.ready : T.helper.asleep;
  act(hasPicked || round.youAreLazy ? 'ready' : 'asleep', kind === 'usual' ? usually : T.helper[kind]);
  if (!find('.board').classList.contains('idle')) find('.board h3').textContent = T.board.lastAnswer;
  nameButton(round.youAreLazy ? T.button.type : T.button.ask);
  find('#say').textContent = '';
}

// The big button: ask, or go on if the puzzle is solved
function pressButton() {
  if (last?.end === 'won') {
    if (performance.now() - wonAt > 600) location.hash = nextRound()?.id ?? 'end';
    return;
  }
  holdSizes(false);
  if (round.youAreLazy) {
    typePassword();
  } else {
    last = play(round, chosen());
    sawTrick[round.id] ||= last.end !== 'won';
    act(last.end, sentenceFor(round, last, wordsOf(round)));
    showAnswer(last);
  }
  readAloud();
  if (last) scrollToAnswer();
}

function showAnswer({ end, at, gave, wanted, refused, spare }) {
  const { brought, got } = wordsOf(round);
  const input = (value) => ({ name: brought, value: write[round.brings](value) });
  const answer = (value, mark) => ({ name: got, value: write[round.gives](value), mark });

  if (end === 'won') {
    win([input(at), answer(gave, 'good')], noteAbout(spare));
  } else if (end === 'stuck') {
    showBoard(T.board.stuck, [input(at), { name: got, value: T.board.impossible, mark: 'bad' }]);
  } else if (refused !== undefined) {
    const refusal = { name: got, value: T.board.refused, mark: 'bad' };
    showBoard(T.board.trick, [input(refused), refusal], paragraph(T.promisedTooMuch));
  } else {
    const better = { ...answer(wanted, 'good'), name: T.board.wanted };
    showBoard(chosen().length ? T.board.trick : T.board.noPromise, [input(at), answer(gave, 'bad'), better]);
  }
}

// The puzzle where you are the lazy one
function typePassword() {
  const pick = round.picks[picked[round.id][0]];
  if (!pick) {
    act('ready', T.helper.pickOne);
    return;
  }
  const { password, says } = wordsOf(round).picks[pick];
  const isAccepted = Object.values(round.promises).every((keeps) => keeps(password));
  if (!isAccepted) {
    last = { end: 'trick' };
    act('stuck', T.helper.notAccepted);
    showBoard(T.board.tryAgain, [], paragraph(escapeHtml(says)));
  } else if (pick === round.tooMuchWork) {
    last = { end: 'trick' };
    act('trick', T.helper.tooMuchWork);
    showBoard(T.board.notLazy, [], paragraph(escapeHtml(says)));
  } else {
    last = { end: 'won' };
    act('won', T.helper.lazier);
    win([], paragraph(escapeHtml(says)));
  }
}

function win(rows, notes) {
  wonAt = performance.now();
  solved = new Set([...savedPuzzles(), ...solved, round.id]); // another tab may have solved some too
  storage.set('game', [...solved]);

  const { learnt, word } = wordsOf(round);
  const { section, title, href } = LESSONS[round.lesson];
  const more = T.more(section, `<a href="${href}">${title}</a>`);
  const trick = round.helperPromises ? T.seeTrickOfYours : T.seeTrick;
  showBoard(
    round.youAreLazy ? T.board.solvedLazily : T.board.solved,
    rows,
    notes +
      paragraph(learnt, 'learnt') +
      paragraph(`${word} ${more}`, 'word') +
      (round.youAreLazy || sawTrick[round.id] ? '' : paragraph(trick)),
  );
  nameButton(nextRound() ? T.button.next : T.button.finish);
  updatePlanks();
}

// Says which promises you didn't need, if there are any
function noteAbout(spare) {
  const quoted = (id) => escapeHtml(wordsOf(round).promises[id].replace(/[.。]$/, ''));
  if (spare.length === 0) return '';
  if (spare.length === 1) return paragraph(T.notNeeded(quoted(spare[0])));
  return paragraph(
    T.onlyNeeded(
      chosen()
        .filter((id) => !spare.includes(id))
        .map(quoted),
    ),
  );
}

// One text for screen readers, instead of every change on the screen
function readAloud() {
  const rows = findAll('.board dl div').map((row) =>
    T.aloud.row(find('dt', row).textContent, find('dd', row).textContent),
  );
  const notes = findAll('.board p').map((note) => note.textContent);
  const helper = T.aloud.helper(find('.bubble p').textContent);
  find('#say').textContent = [helper, find('.board h3').textContent, ...rows, ...notes].join(' ');
}

// Is the whole answer on the screen? If not, go to where it starts, or even to the wish if that fits too
function scrollToAnswer() {
  const box = (selector) => find(selector).getBoundingClientRect();
  const buttonFloats = getComputedStyle(find('.dock')).position === 'fixed';
  const screenEnd = buttonFloats ? box('.dock').top : innerHeight;
  const wish = box('.wish').top;
  const start = box('.bubble').top;
  const end = box('.board').bottom;
  if (start >= 0 && end <= screenEnd) return;
  const wishFits = wish < start && end - wish < screenEnd - 16;
  scrollTo({
    top: Math.max(0, scrollY + (wishFits ? wish : start) - 10),
    behavior: wantsCalm.matches ? 'instant' : 'smooth',
  });
}

function showEnd() {
  round = null;
  root.dataset.view = 'end';
  updatePlanks();
  act('won', T.helper.end);
  for (const helper of findAll('.zz.w')) helper.dataset.m = 'smile';
  const { title, href } = LESSONS.marks;
  showBoard(T.board.end, [], paragraph(`${T.end.trick} <a href="${href}">${title}</a>`));
  holdSizes(false);
  find('#say').textContent = '';
  document.title = T.end.title;
  scrollTo(0, 0);
  find('#end-name').focus({ preventScroll: true });
}

// The address names the puzzle: puzzles/#guest. Without a name it is the first one that isn't solved.
function openAddress(moveThere) {
  const id = location.hash.slice(1);
  const firstOpen = ROUNDS.find((round) => !solved.has(round.id));
  if (id === 'end' && !firstOpen) return showEnd();
  openRound(ROUNDS.find((round) => round.id === id) ?? firstOpen ?? ROUNDS[0], moveThere);
  if (round.id === id) return;
  try {
    history.replaceState(null, '', '#' + round.id); // so that the Back button finds it again
  } catch {}
}

// The course may have chosen another mode, and another tab may have solved a puzzle
function readStorage() {
  const mode = storage.get('theme');
  if (mode === 'light' || mode === 'dark') root.dataset.theme = mode;
  else delete root.dataset.theme;
  solved = new Set(savedPuzzles());
  updatePlanks();
}

find('.planks').innerHTML = ROUNDS.map(({ id }, i) => `<li><a href="#${id}">${write.number(i + 1)}</a></li>`).join('');
find('.recap').innerHTML = ROUNDS.map((round) => `<li>${wordsOf(round).short}</li>`).join('');

const form = find('form');
form.addEventListener('change', () => {
  picked[round.id] = findAll('input:checked').map((input) => Number(input.value));
  holdSizes(true);
  waitForYou();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  pressButton();
});
// Somebody who keeps Enter pressed doesn't race through the puzzles
form.addEventListener('keydown', (event) => {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
});
// The second half of a double click on "Next puzzle" lands in the new puzzle, where nobody has chosen anything yet
form.addEventListener('click', (event) => {
  const tooSoon = event.detail > 1 ? 700 : 350; // detail is 0 for the keyboard
  if (event.detail && performance.now() - openedAt < tooSoon) event.preventDefault();
});
find('.again').addEventListener('click', () => {
  solved = new Set();
  storage.set('game', []);
  for (const id in picked) picked[id] = [];
  location.hash = ROUNDS[0].id;
});
addEventListener('hashchange', () => openAddress(true));
addEventListener('storage', readStorage);
// The Back button can bring this page back just as you left it
addEventListener('pageshow', (event) => {
  if (event.persisted) readStorage();
});
openAddress(false);

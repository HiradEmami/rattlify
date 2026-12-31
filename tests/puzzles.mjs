// parts: mouse keyboard fingers memory light-screens dark-screens
// The puzzles in a browser. node tests/puzzles.mjs checks everything, node tests/puzzles.mjs mouse only one part of it:
//   mouse     all puzzles with the mouse, with double clicks, the end, the Back button
//   keyboard  all puzzles with the keyboard, and what a screen reader hears
//   fingers   all puzzles on a phone, each one with a mistake first
//   memory    solved puzzles, light and dark, broken or blocked storage, addresses, no server, no JavaScript
//   screens   nothing is cut off or covered, on 19 screens, light and dark, in every language that the site speaks
// The rules of the puzzles have a test of their own, puzzles-rules.mjs, which needs no browser.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROUNDS } from '../src/puzzles/rounds.js';
import { SITE, languages, speaks, words } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const LANGUAGES = Object.keys(languages()).filter((lang) => speaks('puzzles', lang));
const T = (await words('puzzles', 'en')).script;

// The cards that solve each puzzle
const WIN = {
  biggest: ['atLeast', 'inList'],
  order: ['inOrder', 'sameNumbers'],
  guest: ['hit', 'miss'],
  password: ['common'],
  bill: ['sum', 'near'],
  empty: ['some'],
  photos: ['arrived', 'gone', 'kept', 'nothingNew'],
  twice: ['every'],
};
// The same as places: the first card is 0
const CARDS = Object.fromEntries(
  ROUNDS.map(({ id, picks, promises }) => [id, WIN[id].map((card) => (picks ?? Object.keys(promises)).indexOf(card))]),
);
const FIRST = ROUNDS[0].id;
const LAST = ROUNDS[ROUNDS.length - 1].id;
const ALL = ROUNDS.length;
const nameOf = (id) => T.rounds[id].name;
const cardAt = (i) => `.cards label:nth-child(${i + 1})`;

function box(element) {
  return element.getBoundingClientRect();
}

// What you can see of the puzzle
function readState() {
  const text = (selector) => document.querySelector(selector).textContent;
  const focused = document.activeElement;
  return {
    view: document.documentElement.dataset.view,
    hash: location.hash,
    title: document.title,
    name: text('#name'),
    count: text('.count'),
    button: text('.go'),
    board: text('.board h3'),
    boardText: text('.board'),
    spoken: text('#say'),
    mood: document.querySelector('.stage').dataset.mood,
    chosen: [...document.querySelectorAll('.card input')].flatMap((input, i) => (input.checked ? [i] : [])),
    focus: focused.id || focused.className || focused.tagName,
    scrolled: scrollY,
  };
}

async function mouse({ is, go, size, click, run, cdp, wait, inPage, state }) {
  // The second half of a double click, where the button is now
  const clickAgain = async () => {
    const [x, y] = await inPage(() => {
      const button = box(document.querySelector('.go'));
      return [button.x + 30, button.y + button.height / 2];
    });
    for (const type of ['mousePressed', 'mouseReleased'])
      await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 2 });
  };

  await size(1360, 850);
  await go('puzzles/');
  let seen = await state();
  is('it starts with the first puzzle', seen.hash === '#' + FIRST && seen.name === nameOf(FIRST), seen);
  is('the title names the puzzle', seen.title === T.puzzle(1, nameOf(FIRST)), seen);
  is('nothing is solved, the helper sleeps', seen.count === T.count(0, ALL) && seen.mood === 'asleep', seen);
  await click('.go');
  seen = await state();
  is('you can ask without a promise', seen.board === T.board.noPromise, seen);

  for (const { id, helperPromises, youAreLazy } of ROUNDS) {
    for (const i of CARDS[id]) await click(cardAt(i));
    is(`${id}: the helper is awake`, (await state()).mood === 'ready');
    await click('.go');
    seen = await state();
    const solved = youAreLazy ? T.board.solvedLazily : T.board.solved;
    is(`${id}: solved`, seen.mood === 'won' && seen.board === solved, seen);
    is(`${id}: no promise too many`, !/You (didn’t|only) need/.test(seen.boardText), seen);
    if (id === 'order') {
      await click('.go');
      is('a double click does not skip the answer', (await state()).name === nameOf(id));
      is('it offers to show a trick', seen.boardText.includes(T.seeTrick), seen);
    }
    if (helperPromises)
      is(`${id}: it offers the trick of this puzzle`, seen.boardText.includes(T.seeTrickOfYours), seen);

    const lessonExists = await inPage(async () => {
      const link = document.querySelector('.board a');
      const course = await (await fetch(link.href)).text();
      return course.includes(`<article id="${link.hash.slice(1)}"`);
    });
    is(`${id}: the lesson it leads to exists`, lessonExists);

    await wait(650); // before that, a click counts as the second half of a double click
    await click('.go');
    await wait(120);
    if (id !== LAST) {
      await clickAgain();
      seen = await state();
      is(`${id}: a double click on the button leaves the next puzzle alone`, seen.board === T.board.empty, seen);
      await wait(700);
    }
  }

  seen = await state();
  is('then comes the end', seen.view === 'end' && seen.hash === '#end' && seen.board === T.board.end, seen);
  is('the end has the focus and all are solved', seen.focus === 'end-name' && seen.count === T.count(ALL, ALL), seen);
  is('the end has a rule of every puzzle', (await run(`document.querySelectorAll('.recap li').length`)) === ALL);
  await run('history.back()');
  await wait(250);
  seen = await state();
  is('Back goes to the last puzzle', seen.view === 'round' && seen.hash === '#' + LAST, seen);
  await run('history.forward()');
  await wait(250);
  await run('location.reload()');
  await wait(500);
  is('the end is still there after a reload', (await state()).view === 'end');

  await go('index.html');
  is('the start page still offers the game', (await run(`document.querySelectorAll('.noon .button').length`)) === 1);
  await go('puzzles/');
  seen = await state();
  is('if all are solved it opens the first one', seen.hash === '#' + FIRST && seen.count === T.count(ALL, ALL), seen);
  await run(`location.hash = 'end'`);
  await wait(200);
  await click('.again');
  seen = await state();
  is('“Play again” forgets what you solved', seen.count === T.count(0, ALL) && seen.hash === '#' + FIRST, seen);
  is('“Play again” forgets what you chose', seen.mood === 'asleep' && !seen.chosen.length, seen);
  await run(`location.hash = 'end'`);
  await wait(200);
  is('there is no end before all are solved', (await state()).view === 'round');
}

async function keyboard({ is, go, size, key, run, wait, inPage, state }) {
  const tabTo = async (selector) => {
    for (let i = 0; i < 30; i++) {
      if (await inPage((selector) => document.activeElement.matches(selector), selector)) return true;
      await key('Tab');
    }
    return false;
  };

  await size(1360, 850);
  await go('puzzles/');
  for (const { id, youAreLazy } of ROUNDS) {
    is(`${id}: Tab reaches the cards`, await tabTo('.card input'));
    const cards = CARDS[id];
    const lastCard = Math.max(...cards);
    if (youAreLazy) {
      await key(' ');
      for (let i = 0; i < lastCard; i++) await key('ArrowDown'); // radio buttons
    } else {
      for (let i = 0; i <= lastCard; i++) {
        if (cards.includes(i)) await key(' ');
        if (i < lastCard) await key('Tab');
      }
    }
    const ring = await run(`getComputedStyle(document.activeElement.closest('.card')).outlineWidth`);
    is(`${id}: you see where you are`, ring === '4px', ring);
    is(`${id}: Tab reaches the button`, await tabTo('.go'));
    await key('Enter');
    let seen = await state();
    is(`${id}: solved with the keyboard`, seen.mood === 'won' && seen.focus === 'go', seen);
    is(`${id}: a screen reader hears it`, seen.spoken.startsWith(T.aloud.helper('')) && seen.spoken.length > 80, seen);
    await wait(650);
    await key('Enter');
    await wait(120);
    seen = await state();
    is(`${id}: the next heading has the focus`, seen.focus === (id === LAST ? 'end-name' : 'name'), seen);
  }
}

async function fingers({ is, go, size, tap, run, wait, inPage, state }) {
  const topOfCards = () => inPage(() => box(document.querySelector('.card')).top);

  await size(375, 667);
  await go('puzzles/');
  for (const { id, youAreLazy } of ROUNDS) {
    // only the first card: that isn't enough in most puzzles
    await tap(cardAt(0));
    await tap('.go');
    await wait(500);
    const answerIsInView = await inPage(() => {
      const bubble = box(document.querySelector('.bubble'));
      return bubble.top >= 0 && bubble.bottom < innerHeight - 80;
    });
    is(`${id}: the answer is on the screen`, answerIsInView);

    let seen = await state();
    if (seen.mood !== 'won') {
      await run(`document.querySelector('.card').scrollIntoView({ block: 'center', behavior: 'instant' })`);
      await wait(100);
      if (!youAreLazy) {
        const before = await topOfCards();
        await tap(cardAt(0));
        const after = await topOfCards();
        is(`${id}: the promises stay under the finger`, Math.abs(before - after) < 2, [before, after]);
        is(`${id}: the last answer stays`, (await state()).board === T.board.lastAnswer);
      }
      const { chosen } = await state();
      for (const i of CARDS[id]) if (!chosen.includes(i)) await tap(cardAt(i));
      await tap('.go');
      await wait(400);
    }
    seen = await state();
    is(`${id}: solved with a finger`, seen.mood === 'won', seen);
    await wait(650);
    await tap('.go');
    await wait(120);
    seen = await state();
    is(`${id}: the next one starts at the top`, seen.scrolled === 0, seen);
  }
  is('the end comes on a phone too', (await state()).view === 'end');
}

async function memory({ is, go, until, size, click, tap, run, cdp, wait, state }) {
  const remember = (name, value) => run(`localStorage.setItem('learn-rattle.${name}', ${JSON.stringify(value)})`);

  await size(375, 667);
  await go('index.html');
  await remember('game', JSON.stringify([ROUNDS[0].id, ROUNDS[1].id]));
  await remember('theme', '"dark"');
  await go('index.html');
  const startTitle = await run('document.title');
  await tap('.where a[href="puzzles/index.html"]');
  await wait(300);
  let seen = await state();
  is('it opens the first puzzle that isn’t solved', seen.name === nameOf(ROUNDS[2].id), seen);
  const background = await run('getComputedStyle(document.body).backgroundColor');
  is('it is as dark as the course', background === 'rgb(29, 11, 41)', background);
  await run('history.back()');
  await wait(500);
  is('Back goes to the start page', (await run('document.title')) === startTitle);

  // The other pages read the same storage, and a mistake on one of them would end this test too
  const OTHERS = ['index.html', 'cheatsheet/'];
  for (const junk of ['{', '7', '{"a":1}', '["nope",3,null]']) {
    await remember('game', junk);
    await remember('theme', junk);
    await go('puzzles/');
    seen = await state();
    is(`nonsense in the storage: ${junk}`, seen.count === T.count(0, ALL) && seen.name === nameOf(FIRST), seen);
    for (const page of OTHERS) await go(page);
  }
  await run('localStorage.clear()');

  const { identifier } = await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: `Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })`,
  });
  for (const page of OTHERS) await go(page);
  await size(1360, 850);
  await go('puzzles/');
  for (const i of CARDS[FIRST]) await click(cardAt(i));
  await click('.go');
  seen = await state();
  is('it works without storage', seen.mood === 'won' && seen.count === T.count(1, ALL), seen);
  await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier });

  for (const [hash, id] of Object.entries({ '#nonsense': FIRST, '#photos': 'photos', '#%': FIRST })) {
    await go('index.html');
    await go('puzzles/index.html' + hash);
    seen = await state();
    is(`the address ${hash}`, seen.name === nameOf(id), seen);
  }

  const asFile = (page) => pathToFileURL(path.join(SITE, page)).href;
  await go(asFile('puzzles/index.html'));
  is('it works without a server', (await state()).name === nameOf(FIRST));
  await click('.others a + a');
  await until(`location.href === ${JSON.stringify(asFile('index.html'))}`);
  const address = await run('location.href');
  is('without a server the links work too', address === asFile('index.html'), address);

  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('puzzles/');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  const saysSo = await run(`(() => {
    const sentence = document.querySelector('main noscript').textContent.trim();
    return sentence !== '' && !document.querySelector('.stage').getClientRects().length;
  })()`);
  is('without JavaScript it says so and shows no picture', saysSo);
}

// prettier-ignore
const SCREENS = [
  [320, 568], [344, 882], [360, 640], [375, 812], [412, 915], [430, 932], [600, 960], [667, 375], [768, 1024],
  [820, 1180], [899, 700], [900, 600], [932, 430], [1024, 768], [1180, 820], [1280, 720], [1440, 900], [1920, 1080],
  [2560, 1300],
];

async function screens({ is, go, size, audit, run, wait, inPage }, schemes = ['light', 'dark']) {
  for (const lang of LANGUAGES) {
    const page = lang === 'en' ? 'puzzles/' : `${lang}/puzzles/`;
    for (const [width, height] of SCREENS)
      for (const scheme of schemes) {
        const screen = `${width}x${height} ${scheme}${lang === 'en' ? '' : ` in ${lang}`}`;
        await size(width, height, scheme);
        await go(page, 350);
        for (const { id } of ROUNDS)
          for (const cards of [[], [0], CARDS[id]]) {
            const here = `${screen}, ${id} with ${cards.map((i) => i + 1).join(' + ') || 'nothing'}`;
            await run(`location.hash = '${id}'`);
            await wait(40);
            await inPage(chooseAndAsk, cards);
            await wait(30);
            await audit(`${here}: easy to read and to hit`);
            const seen = await inPage(measurePicture);
            is(
              `${here}: the picture`,
              seen.bubbleOverFigures <= 0 &&
                seen.right >= 0 &&
                seen.left >= 0 &&
                seen.rowNamesFit &&
                seen.aboveBubble >= 0 &&
                seen.belowBoard >= 0 &&
                (!seen.needsButton || seen.buttonIsInView) &&
                (seen.isLow || seen.hiddenInBoard < 2),
              seen,
            );
          }
        await run(`localStorage.setItem('learn-rattle.game', '${JSON.stringify(ROUNDS.map(({ id }) => id))}')`);
        await go('blank', 50);
        await go(`${page}#end`, 300);
        await audit(`${screen}, the end: easy to read and to hit`);
        await run('localStorage.clear()');
      }
  }
}

// Chooses exactly these cards and asks the helper
function chooseAndAsk(cards) {
  document.querySelectorAll('.card input').forEach((input, i) => {
    const isWanted = cards.includes(i);
    const canChange = input.type === 'checkbox' || isWanted; // you can't take back a radio button
    if (canChange && input.checked !== isWanted) input.click();
  });
  document.querySelector('.go').click();
}

// Does everything in the picture have its place, and is the button in reach?
function measurePicture() {
  const boxOf = (selector) => box(document.querySelector(selector));
  const stage = boxOf('.stage');
  const board = document.querySelector('.board');
  const rattle = boxOf('.stage .ra');
  const heads = [...document.querySelectorAll('.stage .mask')].map(box).filter((head) => head.width > 0);
  const isTinyAndWaiting = innerWidth < 600 && innerHeight < 601 && !!document.querySelector('.stage.idle');
  return {
    bubbleOverFigures: Math.round(boxOf('.bubble').bottom - Math.min(rattle.top, ...heads.map((head) => head.top))),
    right: Math.round(stage.right - rattle.right),
    left: Math.round(boxOf('.hammock, .sway').left - stage.left),
    rowNamesFit: [...document.querySelectorAll('.board dt')].every((name) => name.scrollWidth <= name.clientWidth + 1),
    buttonIsInView: boxOf('.go').bottom <= innerHeight,
    needsButton: innerWidth < 900 && innerHeight > 520 && !isTinyAndWaiting,
    aboveBubble: Math.round(boxOf('.bubble').top - stage.top),
    belowBoard: Math.round(stage.bottom - box(board).bottom),
    hiddenInBoard: board.scrollHeight - board.clientHeight,
    isLow: innerWidth >= 900 && innerHeight < 740, // there the board scrolls
  };
}

const PARTS = { mouse, keyboard, fingers, memory, screens };
const part = process.argv[2];
// The suite can run the two themes concurrently. The standalone screens command still runs both.
if (part === 'light-screens' || part === 'dark-screens') {
  const scheme = part.split('-')[0];
  PARTS[part] = (browser) => screens(browser, [scheme]);
}
if (part && !(part in PARTS)) throw new Error(`There is no part ${part}, only ${Object.keys(PARTS).join(', ')}`);

await test(part ? `puzzles ${part}` : 'puzzles', async (browser) => {
  await browser.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  // Runs a function of this file in the page. It may use box(), and nothing else from here.
  const inPage = (f, ...values) => browser.run(`(() => { ${box} return (${f})(...${JSON.stringify(values)}); })()`);
  const state = () => inPage(readState);
  for (const name of part ? [part] : Object.keys(PARTS)) {
    await browser.go('index.html');
    await browser.run('localStorage.clear()');
    await PARTS[name]({ ...browser, inPage, state });
  }
});

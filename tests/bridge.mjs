// The page with the five languages on a bridge. node tests/bridge.mjs checks everything, node tests/bridge.mjs phone
// only one part of it:
//   scene     the walkers on a wide screen: to the missing plank, to the others, along with the mouse, and then they rest
//   phone     the five faces, swiping the picture, and a finger on the planks
//   keyboard  everything without a mouse
//   calm      for people who asked their computer for less motion
//   below     the counter, the contest, the stars, the code and the links further down
//   sizes     nothing is cut off or sticks out from 320 to 1920 pixels, in every language that the page speaks
// parts: scene phone keyboard calm below sizes
import fs from 'node:fs';
import path from 'node:path';
import { SITE, languages, speaks, words } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const PAGE = 'bridge/index.html';
const T = await words('bridge', 'en');
const NAMES = { ts: 'TypeScript', py: 'Python', rs: 'Rust', c: 'C', ra: 'Rattle' };
const KEYS = Object.keys(NAMES);
// What plank 6 brings
const MISSING = { ts: 'undefined', py: 'IndexError', rs: 'panicked', c: '1234', ra: T.bridge.wontBuild };
const CALM = [{ name: 'prefers-reduced-motion', value: 'reduce' }];

// ---------- what the parts do again and again ----------

function handsFor({ run, cdp, wait }) {
  // Runs one of the functions of this file in the page
  const inPage = (code, ...values) => run(`(${code})(...${JSON.stringify(values)})`);
  const textOf = (selector) => inPage((s) => document.querySelector(s).textContent, selector);
  const show = async (selector) => {
    await inPage((s) => document.querySelector(s).scrollIntoView({ block: 'center', behavior: 'instant' }), selector);
    await wait(150);
  };

  // Waits until something is true in the page, but not forever
  const until = async (code, ...values) => {
    for (let i = 0; i < 160; i++) {
      if (await inPage(code, ...values)) return true;
      await wait(100);
    }
    return false;
  };

  // Places are parts of an element: [0.5, 0] is the middle of its upper edge
  const placeIn = (selector, [across, down]) =>
    inPage(
      (s, x, y) => {
        const box = document.querySelector(s).getBoundingClientRect();
        return [box.x + box.width * x, box.y + box.height * y];
      },
      selector,
      across,
      down,
    );
  const between = (from, to, part) => from.map((value, i) => value + (to[i] - value) * part);

  const dragMouse = async (selector, from, to, { steps = 10, pause = 16 } = {}) => {
    const start = await placeIn(selector, from);
    const end = await placeIn(selector, to);
    const mouse = (type, [x, y], buttons) =>
      cdp('Input.dispatchMouseEvent', { type, x, y, buttons, button: 'left', clickCount: 1 });
    await mouse('mouseMoved', start, 0);
    await mouse('mousePressed', start, 1);
    for (let i = 1; i <= steps; i++) {
      await mouse('mouseMoved', between(start, end, i / steps), 1);
      await wait(pause);
    }
    await mouse('mouseReleased', end, 0);
  };
  const dragFinger = async (selector, from, to, { steps = 8, pause = 16 } = {}) => {
    const start = await placeIn(selector, from);
    const end = await placeIn(selector, to);
    const touch = (type, ...points) =>
      cdp('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y]) => ({ x, y })) });
    await touch('touchStart', start);
    for (let i = 1; i <= steps; i++) {
      await touch('touchMove', between(start, end, i / steps));
      await wait(pause);
    }
    await touch('touchEnd');
  };
  return { inPage, textOf, show, until, dragMouse, dragFinger };
}

// These functions run in the page
const readScenes = () =>
  [...document.querySelectorAll('.poster')].map((scene) => ({
    name: scene.querySelector('.name').textContent,
    result: scene.querySelector('.rv').textContent,
    why: scene.querySelector('.why').textContent,
    known: !scene.classList.contains('wait'),
    visible: getComputedStyle(scene).visibility === 'visible',
  }));
const everybodyArrived = () => !document.querySelector('.poster.wait');
const chosenPlanks = () =>
  [...document.querySelectorAll('.plank[aria-pressed=true]')].map((plank) => +plank.textContent);
const chosenFaces = () =>
  [...document.querySelectorAll('#cast [aria-pressed=true]')].map((face) => face.textContent.trim());
const focusedText = () => document.activeElement.textContent.trim();

const same = (one, other) => JSON.stringify(one) === JSON.stringify(other);
const missingScenes = KEYS.map((key) => ({ name: NAMES[key], result: MISSING[key], why: T.bridge.missing[key] }));
const scenesAt = (n) =>
  KEYS.map((key) => ({
    name: NAMES[key],
    result: `${n * 10}`,
    why: key === 'ra' ? T.bridge.foundWithProof(n) : T.bridge.found(n),
  }));
const onlyWords = (scenes) => scenes.map(({ name, result, why }) => ({ name, result, why }));

// ---------- the walkers on a wide screen ----------

async function scene({ is, go, size, click, wait, inPage, textOf, until, dragMouse }) {
  await size(1360, 850);
  await go(PAGE, 400);
  const places = () => inPage(() => [...document.querySelectorAll('.actor')].map((a) => a.getAttribute('transform')));
  const before = await places();
  is('in the beginning nobody knows the result', !(await inPage(everybodyArrived)));
  is('plank 6 is chosen', same(await inPage(chosenPlanks), [6]));
  await wait(1500);
  const after = await places();
  // Rattle stays in front of its gate
  is('the others walk', after.filter((place, i) => place !== before[i]).length >= 4, after);

  is('everybody finds out about the missing plank', await until(everybodyArrived));
  const missing = await inPage(readScenes);
  is('what each language does at plank 6', same(onlyWords(missing), missingScenes), missing);
  is(
    'wide screens show all five',
    missing.every((one) => one.visible),
  );

  for (const n of [1, 5, 3]) {
    await click(`#plank-${n}`);
    is(`plank ${n} is chosen`, same(await inPage(chosenPlanks), [n]));
    is(`what is on plank ${n} is read aloud`, (await textOf('#say')) === T.bridge.allFound(n, n * 10));
  }
  is('everybody comes to plank 3', await until(everybodyArrived));
  const found = await inPage(readScenes);
  is('what each language does at plank 3', same(onlyWords(found), scenesAt(3)), found);
  is('Rattle opens its gate', (await textOf('.poster.ra .bt')) === T.bridge.proved);

  await click('.poster.c .hit[data-n="4"]');
  is('a click on the bridge chooses that plank', same(await inPage(chosenPlanks), [4]));
  await dragMouse('#planks', [0.08, 0.5], [0.95, 0.5], { steps: 14, pause: 40 });
  is('the mouse can slide along the planks', same(await inPage(chosenPlanks), [6]));
  is('and then everybody is at the missing one', (await textOf('#say')) === T.bridge.allMissing);

  await click('#snd');
  is('the sound is on', (await textOf('#snd')) === T.bridge.soundOff, await textOf('#snd'));
  await click('#plank-6');
  is('with sound everybody arrives too', await until(everybodyArrived));
  await click('#snd');
  is('the sound is off', (await textOf('#snd')) === T.bridge.soundOn);

  // A page that paints all the time empties the battery. The last of them stands still after 12 seconds
  await wait(9000);
  const frames = await inPage(async () => {
    const real = window.requestAnimationFrame;
    let count = 0;
    window.requestAnimationFrame = (callback) => {
      count++;
      return real(callback);
    };
    await new Promise((done) => setTimeout(done, 500));
    window.requestAnimationFrame = real;
    return count;
  });
  is('at the end nothing is painted any more', frames === 0, `${frames} pictures in half a second`);
}

// ---------- on a phone ----------

async function phone({ is, go, size, tap, wait, inPage, textOf, until, dragFinger }) {
  await size(390, 844);
  await go(PAGE, 600);
  const visible = async () => (await inPage(readScenes)).filter((one) => one.visible).map((one) => one.name);
  const spoken = (key, result, sentence) => T.bridge.spoken(NAMES[key], result, sentence);
  const says = (text) => until((expected) => document.querySelector('#say').textContent === expected, text);

  is('a phone shows one scene', same(await visible(), ['TypeScript']), await visible());
  is('and its result is read aloud', await says(spoken('ts', MISSING.ts, T.bridge.missing.ts)), await textOf('#say'));
  for (const [i, key] of KEYS.entries()) {
    await tap(`#cast button:nth-child(${i + 1})`);
    await wait(700);
    is(`the face of ${NAMES[key]} shows its scene`, same(await visible(), [NAMES[key]]), await visible());
    is(`the face of ${NAMES[key]} is the chosen one`, same(await inPage(chosenFaces), [NAMES[key]]));
    is(`what ${NAMES[key]} does is read aloud`, await says(spoken(key, MISSING[key], T.bridge.missing[key])));
  }

  await dragFinger('#posters', [0.8, 0.5], [0.2, 0.5]);
  await wait(1200);
  is('a swipe after the last one shows the first one', same(await visible(), ['TypeScript']), await visible());
  await dragFinger('#posters', [0.2, 0.5], [0.8, 0.5]);
  await wait(1200);
  is('and a swipe back shows the last one', same(await visible(), ['Rattle']), await visible());
  await dragFinger('#posters', [0.5, 0.5], [0.6, 0.5], { pause: 60 });
  await wait(1200);
  is('after a short and slow swipe nothing changes', same(await visible(), ['Rattle']), await visible());

  await tap('#plank-2');
  is('a finger chooses a plank', same(await inPage(chosenPlanks), [2]));
  is('Rattle comes back from plank 2', await says(spoken('ra', 20, T.bridge.foundWithProof(2))), await textOf('#say'));
  await dragFinger('#planks', [0.1, 0.5], [0.75, 0.5], { steps: 12, pause: 40 });
  is('a finger slides along the planks', same(await inPage(chosenPlanks), [5]), await inPage(chosenPlanks));
  is('Rattle goes there too', await says(spoken('ra', 50, T.bridge.foundWithProof(5))), await textOf('#say'));
  await tap('#posters');
  is('a tap on the picture begins again', !(await inPage(everybodyArrived)));

  await tap('#snd2');
  const label = await inPage(() => document.querySelector('#snd2').getAttribute('aria-label'));
  is('the loudspeaker turns the sound on', label === T.bridge.soundOff, label);
}

// ---------- without a mouse ----------

async function keyboard({ is, go, size, key, cdp, wait, inPage, textOf, until }) {
  await size(1360, 850);
  await go(PAGE, 600);
  const focus = (selector) => inPage((s) => document.querySelector(s).focus(), selector);
  const pressNumber = async (n) => {
    const number = { key: `${n}`, code: `Digit${n}`, windowsVirtualKeyCode: 48 + n };
    await cdp('Input.dispatchKeyEvent', { type: 'keyDown', text: `${n}`, ...number });
    await cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...number });
    await wait(60);
  };

  // With Tab through the whole page
  const buttons = await inPage(() =>
    [...document.querySelectorAll('button, a[href]')]
      .filter((one) => one.checkVisibility({ visibilityProperty: true }))
      .map((one) => one.textContent.trim()),
  );
  const reached = [];
  for (let i = 0; i < buttons.length; i++) {
    await key('Tab');
    const now = await inPage(() => {
      const one = document.activeElement;
      const box = one.getBoundingClientRect();
      const { outlineStyle, outlineWidth } = getComputedStyle(one);
      return {
        text: one.textContent.trim(),
        outlined: outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2,
        onScreen: box.top >= 0 && box.bottom <= innerHeight,
      };
    });
    reached.push(now.text);
    is(`you see that the focus is on ${now.text}`, now.outlined && now.onScreen, now);
  }
  is('Tab reaches every button and link in their order', same(reached, buttons), { reached, buttons });

  await focus('#plank-6');
  await key('ArrowLeft');
  is('an arrow chooses the plank next to it', same(await inPage(chosenPlanks), [5]));
  is('and takes the focus there', (await inPage(focusedText)) === '5');
  await key('ArrowRight');
  await key('ArrowRight');
  is('plank 6 is the last one', same(await inPage(chosenPlanks), [6]));
  await pressNumber(2);
  is('the key 2 chooses plank 2', same(await inPage(chosenPlanks), [2]));
  is('everybody comes to plank 2', await until(everybodyArrived));
  is('what each language does at plank 2', same(onlyWords(await inPage(readScenes)), scenesAt(2)));
  await focus('#plank-1');
  await key('Enter');
  is('Enter chooses a plank', same(await inPage(chosenPlanks), [1]));
  await focus('#plank-4');
  await key(' ');
  is('the space bar too', same(await inPage(chosenPlanks), [4]));

  await focus('#fix');
  await key('Enter');
  is('Enter corrects the code', (await textOf('#verdict')) === T.judge.rightVerdict);
  await focus('#prove');
  await key('Enter');
  const onNextButton = () => document.activeElement.id === 'again';
  is('after the proof you can go on', await until(onNextButton), await inPage(focusedText));
  await key('Enter');
  is('a new bug hides', (await textOf('#stat')) === T.stars.newBug, await textOf('#stat'));
  is('and the focus is still on a button', await inPage(() => document.activeElement.matches('button')));

  await size(390, 844);
  await go(PAGE, 600);
  await focus('#cast button');
  await key('ArrowRight');
  await wait(800);
  is('an arrow goes to the next language', same(await inPage(chosenFaces), ['Python']), await inPage(chosenFaces));
  await key('ArrowLeft');
  await key('ArrowLeft');
  await wait(800);
  is('and before the first one comes the last one', same(await inPage(chosenFaces), ['Rattle']));
}

// ---------- less motion ----------

async function calm({ is, go, size, click, tap, wait, inPage, textOf, show }) {
  const moving = () => document.getAnimations().filter((one) => one.playState === 'running').length;
  const numbers = () => [...document.querySelectorAll('#booths .odo')].map((one) => one.getAttribute('aria-label'));

  await size(1360, 850, 'light', CALM);
  await go(PAGE, 600);
  is('all results are there at once', same(onlyWords(await inPage(readScenes)), missingScenes));
  is('and you can read them', await inPage(everybodyArrived));
  await click('#plank-3');
  is('plank 3 is there at once too', await inPage(everybodyArrived));
  is('nothing moves', (await inPage(moving)) === 0, await inPage(moving));

  await show('#booths');
  await wait(300);
  const counted = await inPage(numbers);
  is('the counters have counted', same(counted, ['256', '256', '255', '000', '000', '255']), counted);
  await click('#prove');
  await wait(300);
  is('the proof is there at once', (await textOf('#stat')) === T.stars.proofFails, await textOf('#stat'));
  is('still nothing moves', (await inPage(moving)) === 0, await inPage(moving));

  await size(390, 844, 'light', CALM);
  await go(PAGE, 600);
  await tap('#cast button:nth-child(3)');
  const visible = (await inPage(readScenes)).filter((one) => one.visible);
  is('on a phone the next scene is there at once', visible.length === 1 && visible[0].name === 'Rust', visible);
  is('with its result', (await textOf('#say')) === T.bridge.spoken('Rust', MISSING.rs, T.bridge.missing.rs));

  // the setting can change while the page is open
  await size(1360, 850, 'light', CALM);
  await go(PAGE, 600);
  await size(1360, 850);
  await click('#plank-5');
  is('with motion they walk again', !(await inPage(everybodyArrived)));
  await size(1360, 850, 'light', CALM);
  await click('#plank-4');
  is('and without it they are there at once', await inPage(everybodyArrived));
}

// ---------- further down on the page ----------

async function below(browser) {
  await browser.size(1360, 850);
  await browser.go(PAGE, 600);
  for (const check of [counter, contest, stars, table, code, links]) await check(browser);
}

async function counter({ is, click, wait, show, inPage, textOf, until }) {
  const everyoneIn = () => [...document.querySelectorAll('.booth')].every((booth) => booth.classList.contains('went'));
  const readBooths = () =>
    [...document.querySelectorAll('.booth')].map((booth) => ({
      numbers: [...booth.querySelectorAll('.odo')].map((one) => one.getAttribute('aria-label')),
      says: booth.querySelector('.then').textContent,
    }));
  const expected = (outcomes, numbers) =>
    KEYS.map((key, i) => {
      const { result, why } = outcomes[key];
      return { numbers: numbers[i], says: T.counter.named(NAMES[key], result) + why };
    });
  const height = () => document.documentElement.scrollHeight;

  await show('#booths');
  is('the counters let somebody in as soon as you see them', await until(everyoneIn));
  const small = await inPage(readBooths);
  const smallNumbers = [['256'], ['256'], ['255', '000'], ['000'], ['255']];
  is('what a full small counter does', same(small, expected(T.counter.withSmall, smallNumbers)), small);
  await wait(900);
  const digit = await inPage(() => {
    const wheel = document.querySelector('.booth.ts .odo i').getBoundingClientRect();
    const hole = document.querySelector('.booth.ts .odo .dg').getBoundingClientRect();
    return Math.round((hole.top - wheel.top) / (wheel.height / 10));
  });
  is('the first wheel of 256 shows its 2', digit === 2, digit);

  const before = await inPage(height);
  await click('#huge');
  is('everybody gets a big counter', (await textOf('#huge')) === T.counter.trySmall);
  is('and somebody comes again', await until(everyoneIn));
  const [was, next] = ['9007199254740992', '9007199254740993'];
  const big = await inPage(readBooths);
  const bigNumbers = [[was], [next], [next], [next], [next]];
  is('what a big counter does', same(big, expected(T.counter.withBig, bigNumbers)), big);
  is('the page keeps its height', (await inPage(height)) === before, [before, await inPage(height)]);
  is('the button offers to show it again', (await textOf('#add')) === T.counter.again);
  await click('#huge');
  await click('#add');
  is('nobody has to wait', await inPage(everyoneIn));
  const sentences = KEYS.map((key) => T.counter.spoken(NAMES[key], T.counter.withSmall[key].result)).join(' ');
  is('all results are read aloud', (await textOf('#countsay')) === sentences, await textOf('#countsay'));
}

async function contest({ is, click, wait, show, inPage, textOf, dragMouse }) {
  const readContest = () => {
    const crown = document.querySelector('#crown').getBoundingClientRect();
    const drawing = document.querySelector('#cacti').getBoundingClientRect();
    return {
      crownOn: crown.x + crown.width / 2 < drawing.x + drawing.width / 2 ? 3 : 7,
      signs: [...document.querySelectorAll('#panel .sign text')].map((sign) => sign.textContent),
      code: document.querySelector('#line').textContent,
      verdict: document.querySelector('#verdict').textContent,
    };
  };
  const wrong = {
    crownOn: 3,
    signs: ['3', '3', '3', '3', T.judge.no],
    code: 'if x < y { x } else { y }',
    verdict: T.judge.wrongVerdict,
  };
  const right = {
    crownOn: 7,
    signs: ['7', '7', '7', '7', '7'],
    code: 'if x < y { y } else { x }',
    verdict: T.judge.rightVerdict,
  };
  const shows = async (when, expected) => {
    await wait(900); // the crown glides
    const now = await inPage(readContest);
    is(`the contest ${when}`, same(now, expected), now);
  };

  await show('#judge');
  await shows('in the beginning', wrong);
  await click('#fix');
  await shows('with the corrected code', right);
  await click('#bug');
  await shows('with the mistake', wrong);
  await show('#cacti');
  await dragMouse('#crown', [0.5, 0.7], [4.2, -0.6]);
  await shows('after dragging the crown to the 7', right);
  await dragMouse('#crown', [0.5, 0.7], [-2, 1]);
  await shows('after dragging it back', wrong);
}

async function stars({ is, click, wait, show, inPage, textOf, until, dragMouse }) {
  const says = () => textOf('#stat');
  const share = (tests, digits) => T.stars.share(tests / 65536, digits);

  await show('#sky');
  is('no tests yet', (await says()) === T.stars.noTests);

  // The bug hides in another place every time, so these three would find it once in a hundred visits
  const foundByChance = () => document.querySelector('#stars').classList.contains('done');
  await click('#t1');
  const oneTest = await says();
  const [x, y] = oneTest.match(/\d+/g).map(Number);
  const correct = oneTest === T.stars.oneTested(x, y, Math.max(x, y), 1, share(1, 4));
  is('one test', correct || (await inPage(foundByChance)), oneTest);
  await click('#t100');
  const manyTests = await says();
  const expected = T.stars.hundredTested(101, share(101, 2));
  is('a hundred more', manyTests === expected || (await inPage(foundByChance)), manyTests);
  await dragMouse('#cv', [0.1, 0.05], [0.3, 0.05], { steps: 6 });
  await wait(200);
  const rubbed = await says();
  const tests = +rubbed.match(/[\d,]+/)[0].replace(',', '');
  const like = T.stars.rubbed(tests, share(tests, 2));
  is('rubbing the sky', (tests > 110 && rubbed === like) || (await inPage(foundByChance)), rubbed);

  await click('#prove');
  const isProved = (end) => document.querySelector('#stat').textContent === end;
  is('the proof comes to its end', await until(isProved, T.stars.proofFails), await says());
  await wait(800); // the button comes where somebody may be clicking already, so it ignores the first moment
  await click('#again');
  is('a new bug hides', (await says()) === T.stars.newBug, await says());

  // With many tests luck finds it too
  await inPage(() => {
    const button = document.querySelector('#t100');
    for (let i = 0; i < 700 && !button.disabled; i++) button.click();
  });
  const lucky = await says();
  const sign = await inPage(() => {
    const { left, right } = document.querySelector('.ring b').getBoundingClientRect();
    return { text: document.querySelector('.ring b').innerHTML, inside: left >= 0 && right <= innerWidth };
  });
  is('luck finds it at last', lucky.startsWith(T.stars.found(+lucky.replace(/\D/g, ''))), lucky);
  const [a, b, answer] = sign.text.match(/\d+/g).map(Number);
  is('its sign names the wrong answer', sign.text === T.stars.bug(a, b, Math.min(a, b)), [sign.text, answer]);
  is('and is inside the picture', sign.inside);
}

// How many walkers stand in each box: who tells you before the program runs, while it runs, and never
async function table({ is, inPage }) {
  const columns = await inPage(() =>
    ['w1', 'w2', 'w3'].map((column) =>
      [...document.querySelectorAll(`#table .${column}.heads`)].map((box) => box.querySelectorAll('.hdh').length),
    ),
  );
  const expected = [
    [1, 1, 1],
    [2, 1, 0],
    [2, 2, 4],
  ];
  is('the table of mistakes', same(columns, expected), columns);
}

async function code({ is, click, show, inPage }) {
  await show('#tabs');
  const samples = new Set();
  for (const key of ['py', 'ts', 'c', 'rs']) {
    await click(`#tab-${key}`);
    const now = await inPage(() => ({
      chosen: [...document.querySelectorAll('#tabs [aria-pressed=true]')].map((tab) => tab.textContent),
      title: document.querySelector('#lines').textContent,
      lines: document.querySelectorAll('#src .l').length,
      code: document.querySelector('#src').textContent,
    }));
    is(`you can choose the code in ${NAMES[key]}`, same(now.chosen, [NAMES[key]]) && now.code.includes('max'), now);
    is(`the title over ${NAMES[key]}`, now.title === T.price.lines(NAMES[key], now.lines), now);
    samples.add(now.code);
  }
  is('each of the four has code of its own', samples.size === 4);
  const rattle = await inPage(() =>
    [...document.querySelectorAll('.part pre')].map((part) => part.textContent).join(''),
  );
  is('the code in Rattle stands next to it', rattle.includes('ensures') && rattle.includes('grind_qf'), rattle);
}

async function links({ is, go, inPage, site }) {
  const start = await inPage(() => document.querySelector('.start a').href);
  is('a link leads to the start page', start === new URL('index.html', site).href, start);

  // Somebody may put this one file somewhere else. There it has no start page and no other languages to go to
  const html = fs.readFileSync(path.join(SITE, PAGE), 'utf8');
  await go(new URL('/blank', site).href, 100);
  await inPage((copy) => {
    document.open();
    document.write(copy);
    document.close();
  }, html);
  const left = await inPage(() => document.querySelectorAll('.start, .languages').length);
  is('a copy of the page has no links to nowhere', left === 0, left);
  is('and it works', (await inPage(readScenes)).length === 5);
}

// ---------- every size ----------

const SCREENS = [
  ...['320x568', '360x740', '390x844', '430x932', '640x900'], // phones
  ...['568x320', '812x375', '932x430'], // and lying down
  ...['641x900', '768x1024', '1024x768', '1099x800'], // tablets
  ...['1100x640', '1280x720', '1366x768', '1700x900', '1920x1080'],
];

// Runs in the page and lists what is cut off, sticks out or is too small for a finger
function badPlaces(names) {
  const root = document.documentElement;
  const wide = root.clientWidth;
  const bad = [];
  if (root.scrollWidth > wide) bad.push(`the page is ${root.scrollWidth - wide} pixels too wide`);
  if (innerWidth > wide + 20) bad.push('a phone would show the page smaller than it is');

  const visible = (element) => element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const onlyForEars = (element) => {
    for (let one = element; one; one = one.parentElement) {
      if (getComputedStyle(one).clipPath === 'inset(50%)') return true;
    }
    return false;
  };

  const BOXES = 'button, .poster, .box, .card, .jd, .booth, #table > div, .sheet, .ring b, footer li';
  const texts = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode;
    const element = text.parentElement;
    if (!text.data.trim() || element.closest('svg, .dg') || !visible(element) || onlyForEars(element)) continue;
    // a sticker may hang over the edge of its counter, and TypeScript is a little wider than its button on small phones
    const box = element.closest('.lock') ? null : element.closest(BOXES)?.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(text);
    const lines = range.getClientRects();
    if (lines.length > 1 && names.includes(text.data.trim())) bad.push(`broken in two: ${text.data.trim()}`);
    for (const line of lines) {
      const what = `${text.data.trim().slice(0, 30)}, from ${Math.round(line.left)} to ${Math.round(line.right)}`;
      if (line.left < -1 || line.right > wide + 1) bad.push(`outside of the screen: ${what}`);
      else if (box && (line.left < box.left - 4 || line.right > box.right + 4)) bad.push(`sticks out: ${what}`);
      else if (box && (line.top < box.top - 4 || line.bottom > box.bottom + 4)) bad.push(`above or below: ${what}`);
    }
  }

  // texts in drawings, and how much room they have there
  for (const [selector, room] of Object.entries({ '.bt': 86, '.sign text': 50 })) {
    for (const text of document.querySelectorAll(selector)) {
      const width = text.getComputedTextLength();
      if (width > room + 0.5) bad.push(`too long for its board: ${text.textContent}, ${Math.round(width)}`);
    }
  }

  for (const button of document.querySelectorAll('button')) {
    const { width, height } = button.getBoundingClientRect();
    if (!visible(button) || onlyForEars(button) || (width >= 40 && height >= 40)) continue;
    bad.push(`a small button: ${button.textContent.trim()}, ${Math.round(width)} x ${Math.round(height)}`);
  }
  return bad;
}

// Runs in the page. Small screens show the title and the result over the picture: how much room is left around them?
function roomInScene(i) {
  document.querySelectorAll('#cast button')[i].click();
  const scene = document.querySelectorAll('.poster')[i];
  const box = (selector) => scene.querySelector(selector).getBoundingClientRect();
  return {
    between: Math.round(box('figcaption').top - box('.tt').bottom),
    under: Math.round(scene.getBoundingClientRect().bottom - box('.why').bottom),
  };
}

async function sizes({ is, go, size, inPage, wait }) {
  for (const lang of Object.keys(languages()).filter((one) => speaks('bridge', one))) {
    for (const screen of SCREENS) {
      const [width, height] = screen.split('x').map(Number);
      await size(width, height, 'light', CALM);
      await go((lang === 'en' ? '' : `${lang}/`) + PAGE, 250);
      await inPage(() => document.fonts.ready.then(() => true));
      await wait(50);
      const bad = await inPage(badPlaces, Object.values(NAMES));
      is(`${lang} ${screen}: everything has its place`, !bad.length, bad.slice(0, 6));

      if (width < 1100) {
        for (const [i, key] of KEYS.entries()) {
          const room = await inPage(roomInScene, i);
          is(`${lang} ${screen}: the words about ${NAMES[key]} fit`, room.between >= 0 && room.under >= 0, room);
        }
      }

      // the other texts: a plank that is there, big counters, the corrected code, the end of the proof
      await inPage(() => {
        for (const id of ['plank-3', 'huge', 'fix', 'prove']) document.querySelector(`#${id}`).click();
      });
      await wait(150);
      const later = await inPage(badPlaces, Object.values(NAMES));
      is(`${lang} ${screen}: also after some clicks`, !later.length, later.slice(0, 6));
    }
  }
}

// ---------- the start ----------

const PARTS = { scene, phone, keyboard, calm, below, sizes };
const asked = process.argv[2];
if (asked && !(asked in PARTS)) {
  throw new Error(`There is no part ${asked}. The parts are ${Object.keys(PARTS).join(', ')}.`);
}
await test(asked ? `bridge ${asked}` : 'bridge', async (browser) => {
  // otherwise Chrome hides the focus, because its window isn't the one in front
  await browser.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  for (const name of asked ? [asked] : Object.keys(PARTS)) await PARTS[name]({ ...browser, ...handsFor(browser) });
});

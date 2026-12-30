// parts: search copying list layout paper screens
// The cheat sheet in a browser. node tests/cheatsheet.mjs checks everything, node tests/cheatsheet.mjs search only one part:
//   search   what people ask, and the part that should come first
//   copying  the buttons for code and signs
//   list     the list of parts, with a mouse, a finger and the keyboard, and the page without JavaScript
//   layout   what stands where, from a small phone to a big screen, and the house that leads to the start page
//   paper    the PDF to download, compared with the page, and the page when you print it yourself
//   screens  nothing is cut off or hard to read, on 19 screens, light and dark, in every language that the site speaks
// The part paper needs Poppler to look into the PDFs, see src/prints/poppler.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { wait } from '../scripts/chrome.mjs';
import { GROUPS, PARTS as SHEET } from '../src/cheatsheet/data/parts.mjs';
import { PDF_STYLES, pdfFile } from '../src/cheatsheet/files.mjs';
import { poppler } from '../src/prints/poppler.mjs';
import { LANGUAGES } from '../src/shared/languages.mjs';
import { ROOT, SITE, languages, linksFrom, speaks, words } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';
import { textOf } from './lib/prints-pictures.mjs';

const SPOKEN = Object.keys(LANGUAGES).filter((lang) => speaks('cheatsheet', lang));
const T = await words('cheatsheet', 'en');
const FILES = path.join(ROOT, '.work', 'test-cheatsheet'); // what the test downloads and prints

const ALL = Object.keys(SHEET).length;
const ENTRIES = ALL + Object.keys(GROUPS).length; // in the list of parts, the names of the groups are links too

// The address of the page in a language, seen from the top of the site
const pageIn = (lang) => path.posix.join('cheatsheet', linksFrom('cheatsheet', 'en').inLanguage(lang));

/* What people ask */

// The part that has to come first
const QUESTIONS = {
  'a-loop-and-its-invariant': [
    'how do I write a loop proof',
    'how to prove a loop',
    'prove loop',
    'while loop',
    'for',
    'loops',
    'does my loop terminate?',
  ],
  'saying-it-in-logic': [
    ...['forall', 'for all elements', 'exists', 'not equal', 'greater than', 'compare numbers'],
    ...['==', '!=', '<=', '>=', '&&', '||', '=>', '!', 'a != b', 'x == y'],
  ],
  'when-it-doesnt-work': [
    'error',
    'it doesn’t work',
    'why does my proof fail',
    'fix',
    'the proof does not work',
    'it does not compile',
  ],
  'files-of-a-project': ['install', 'how do I install Rattle?', 'getting started', 'start', 'where do I put the proof'],
  promises: ['requires', 'what is a precondition', 'ensures', 'contracts and promises'],
  'rattle-asks-for-a-proof-here': [
    'overflow',
    'number too big',
    'integer overflow',
    'out of bounds',
    'divide by zero',
    'cast',
  ],
  'names-in-a-contract': ['length of a vec', 'old value', 'return value', 'how many items in a list'],
  'what-a-contract-sees': ['signed numbers', 'string'],
  'marks-above-a-function': ['how do I print something', 'never panic'],
  'antt-the-language-of-specs': ['lambda', 'append to a list', 'import', 'define a function'],
  'signs-to-copy': ['how to type ≡', 'copy symbols'],
  tactics: ['which tactic', 'simplify', 'hole'],
  'a-type-with-a-rule': ['struct'],
  commands: ['run tests', 'compile'],
  'before-you-call-it-done': ['checklist'],
  'one-function-three-files': ['hello world'],
};
// Here more than one part is a good answer
const OPEN_QUESTIONS = {
  array: ['names-in-a-contract', 'what-a-contract-sees', 'rattle-asks-for-a-proof-here'],
  ...Object.fromEntries(
    ['how do I prove', 'how do I prove something', 'prove it', 'proof', 'can’t prove it'].map((ask) => [
      ask,
      ['tactics', 'rattle-asks-for-a-proof-here'],
    ]),
  ),
};

// What the first row has to say
const ROWS = {
  '==': ['a ≡ b', 'They are equal.'],
  '!=': ['a ≢ b', 'They are not equal.'],
  '<=': ['a ≤ b', 'At most.'],
  '>=': ['a ≤ b', 'At most.'],
  '&&': ['A × B', 'A and B.'],
  '||': ['A ⊎ B', 'A or B.'],
  '=>': ['A → B', 'If A, then B.'],
  '!': ['¬ A', 'A is false.'],
  'how many items in a list': ['length xs', 'How long a list is'],
  'compare numbers': ['a < b', 'Less than.'],
};

// Words, code and whole messages of the compiler, and a part that has to be among the answers
const FINDS = {
  overflow: null, // anything
  loop: 'a-loop-and-its-invariant',
  '≡': 'saying-it-in-logic',
  panic: 'promises',
  DROP: 'marks-above-a-function',
  'bazel build': 'commands',
  lambda: 'signs-to-copy',
  '+ℤ': 'what-a-contract-sees',
  '  omega  ': 'tactics',
  "doesn't panic": 'marks-above-a-function',
  'Error: expected type `Type ?ℓ12`, but this has type `Bool`': 'when-it-doesnt-work',
  'proofs/Invariants.antt': 'files-of-a-project',
};

// What you can see after a search
function readResults() {
  const shown = (selector) => [...document.querySelectorAll(selector)];
  return {
    parts: shown('.block:not([hidden])').map((part) => part.id),
    rows: shown('.block:not([hidden]) .rows > div:not([hidden])').length,
    nothing: document.querySelector('#none:not([hidden])')?.textContent ?? '',
    isOnlyClose: !document.querySelector('#near').hidden,
    count: document.querySelector('.found').textContent,
    spoken: document.querySelector('#say').textContent,
  };
}
const isBackToAll = (now, before) => now.parts.length === ALL && now.rows === before.rows && !now.nothing;

async function search({ is, size, go, run, inPage, type, click, key }) {
  const results = () => inPage(readResults);
  const ask = async (question) => {
    await type(question);
    return results();
  };

  await size(1360, 850);
  await go('cheatsheet/');
  const all = await results();
  is('everything is there at first', all.parts.length === ALL, all);

  for (const [question, part] of Object.entries(FINDS)) {
    const { parts } = await ask(question);
    is(`finds ${question}`, part ? parts.includes(part) && parts.length < ALL : parts.length > 0, parts);
  }
  const ownLoop = await ask('loop-readings is not a field');
  is('finds the message about your own loop', ownLoop.parts.includes('when-it-doesnt-work'), ownLoop);

  const { count } = await ask('tactic');
  is('says how much it found', /^(1 part|\d+ parts, best first)$/.test(count), count);
  await key('Enter');
  await wait(200);
  const afterEnter = await run(`({
    focus: document.activeElement.tagName,
    top: document.querySelector('main').getBoundingClientRect().top,
  })`);
  is('Enter goes to what it found', afterEnter.focus === 'BODY' && Math.abs(afterEnter.top) < 200, afterEnter);

  let now = await ask('zebra');
  is('finds nothing about zebras', !now.parts.length && now.nothing.includes(T.script.nothing('zebra')), now);
  is('and keeps the whole list', (await inPage(countShown, '#parts a')) === ENTRIES);
  await click('#none button');
  now = await results();
  const field = await run(`({
    hasFocus: document.activeElement.matches('.tools input'),
    text: document.querySelector('.tools input').value,
    isFinding: document.documentElement.classList.contains('finding'),
  })`);
  const isEmptied = field.hasFocus && !field.text && !field.isFinding;
  is('Show everything empties the field and goes back to it', isBackToAll(now, all) && isEmptied, { now, field });
  await ask('zebra');
  await click('#parts a[href="#tactics"]');
  await wait(120);
  const top = await run(`document.querySelector('#tactics').getBoundingClientRect().top`);
  is('a part from the list works too', (await results()).parts.length === ALL && Math.abs(top) < 40, top);

  const wanted = Object.entries(QUESTIONS).flatMap(([part, questions]) => questions.map((q) => [q, [part]]));
  for (const [question, parts] of [...wanted, ...Object.entries(OPEN_QUESTIONS)]) {
    const found = await ask(question);
    const isGood = parts.includes(found.parts[0]) && found.parts.length < 12 && !found.isOnlyClose;
    is(`asked: ${question}`, isGood, found);
  }
  for (const [question, [code, says]] of Object.entries(ROWS)) {
    await type(question);
    const row = await inPage(
      () => document.querySelector('.block:not([hidden])').querySelector('.rows > div:not([hidden])').innerText,
    );
    is(`leads to the row: ${question}`, row.replace(/\s+/g, ' ').includes(code) && row.includes(says), row);
  }

  now = await ask('zebra loop');
  const saysSo = now.isOnlyClose && now.spoken.includes('comes closest') && (await inPage(countShown, '#near'));
  is(
    'without all of the words, the closest part comes first',
    saysSo && now.parts[0] === 'a-loop-and-its-invariant',
    now,
  );
  for (const small of ['how do I', 'a']) {
    now = await ask(small);
    is(`only small words, ${small}: everything stays`, now.parts.length === ALL && !now.nothing, now);
  }
  await type('tactic');
  now = await ask('');
  is('every part is back in its place', now.parts.join() === all.parts.join(), now);
  now = await ask('<b>x');
  is('odd signs are only text', now.nothing.includes('<b>x'), now);

  await searchAndPrint({ is, run, inPage, type, results, all });

  // "it does not work" is read as a word from the text file, which has to lead to the part about errors
  for (const lang of SPOKEN) {
    await go(pageIn(lang));
    const { means } = (await words('cheatsheet', lang)).search.failing;
    now = await ask(means);
    is(`${lang}: “${means}” leads to the errors`, now.parts[0] === 'when-it-doesnt-work', now);
  }
}

async function searchAndPrint({ is, run, inPage, type, results, all }) {
  await type('loop');
  await run(`dispatchEvent(new Event('beforeprint'))`);
  let now = await results();
  const followsFiles = now.parts.join().includes('files-of-a-project,more-files,commands');
  const isPlainer = !(await inPage(() => document.querySelector('.cl, .cf:not(.ck)')?.outerHTML));
  const isComplete = now.parts.length === ALL + 1 && now.rows === all.rows;
  is('printing shows everything, with fewer colours in the code', isComplete && followsFiles && isPlainer, now);

  await run(`dispatchEvent(new Event('afterprint'))`);
  now = await results();
  const after = await run(`({
    moreFiles: !!document.querySelector('#more-files'),
    parts: document.querySelectorAll('.block').length,
    colours: document.querySelectorAll('.cl').length,
    asked: document.querySelector('.tools input').value,
  })`);
  const isAsBefore = !after.moreFiles && after.parts === ALL && after.colours > 9 && after.asked === 'loop';
  is('and then goes back to what was found', now.parts.length < ALL && isAsBefore, { now, after });
  await type('');
  now = await results();
  is('empty again', isBackToAll(now, all), now);
}

/* The buttons that copy */

const MAX = `#[total]
pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}
`;

async function copying({ is, cdp, size, go, layoutReady, run, click }) {
  await cdp('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] });
  await size(1360, 850);
  await go('cheatsheet/');
  await layoutReady();
  const copied = async () => (await run('navigator.clipboard.readText()')).replace(/\r/g, ''); // Windows adds these

  await click('figure .copy');
  // The page updates the button only after the asynchronous clipboard write.
  for (let i = 0; i < 20 && (await run(`document.querySelector('.copy').textContent`)) === T.script.copy; i++)
    await wait(25);
  const code = await copied();
  is('copies code as it is, without the line numbers', code === MAX, code);
  is('and the button says so', (await run(`document.querySelector('.copy').textContent`)) === T.script.copied);

  for (const [number, sign] of [
    [1, '≡'],
    [16, '⦃ ⦄'],
    [17, '« »'],
    [18, '𝓁'],
  ]) {
    await click(`.signs li:nth-child(${number}) button`);
    await wait(100);
    const text = await copied();
    is(`copies ${sign}`, text === sign, text);
  }
}

/* The list of parts */

const isSmall = (width) => width < 1240; // there the list is behind a button

function countShown(selector) {
  return [...document.querySelectorAll(selector)].filter((element) => element.getClientRects().length).length;
}

// Where a link of the list has led to
function readPlace(hash, hasBar) {
  const part = box(document.querySelector(hash));
  const link = document.querySelector(`#parts a[href="${hash}"]`);
  const isOfGroup = link.matches('.big-to');
  return {
    top: Math.round(part.top - (hasBar ? box(document.querySelector('.side')).bottom : 0)),
    isSeen: part.top < innerHeight - 60,
    isAtEnd: document.documentElement.scrollHeight - scrollY - innerHeight < 2,
    isMarked: isOfGroup ? document.querySelectorAll('#parts .in').length === 1 : link.matches('.in[aria-current]'),
    marks: document.querySelectorAll('#parts [aria-current]').length,
    isListOpen: document.querySelector('#parts').classList.contains('shown'),
  };
}
// Near the top, or as high as it goes at the end of the page
const isRightPlace = ({ top, isSeen, isAtEnd, isMarked, marks, isListOpen }) =>
  top >= 0 && (top < 40 || (isAtEnd && isSeen)) && isMarked && marks === 1 && !isListOpen;

function readWideList() {
  const list = document.querySelector('#parts');
  const links = [...list.querySelectorAll('a')];
  const field = box(document.querySelector('.bar label'));
  const marked = box(list.querySelector('.in'));
  return {
    links: links.length,
    allFit: links.every((a) => a.getClientRects().length && box(a).bottom <= innerHeight && box(a).height >= 24),
    hidden: list.scrollHeight - list.clientHeight,
    besideField: [marked.left - field.left, marked.right - field.right],
    marks: list.querySelectorAll('.in').length,
  };
}

// Two parts side by side that end at different heights, without a third one below the shorter one
function findUnevenColumns() {
  const isNear = (a, b) => Math.abs(a - b) < 3;
  return [...document.querySelectorAll('.cols')].flatMap((columns) => {
    const parts = [...columns.querySelectorAll('.block')].map(box);
    return parts.flatMap((a) =>
      parts
        .filter((b) => a !== b && isNear(a.top, b.top) && Math.abs(a.bottom - b.bottom) > 3)
        .filter((b) => {
          const [shorter, longer] = a.bottom < b.bottom ? [a, b] : [b, a];
          const fillsUp = (c) => c !== a && c !== b && isNear(c.left, shorter.left) && isNear(c.bottom, longer.bottom);
          return !parts.some(fillsUp);
        })
        .map((b) => [a.top, a.bottom, b.bottom]),
    );
  });
}

async function list(browser) {
  const { is, cdp, size, go, run, inPage, click, key, type, audit } = browser;

  for (const [width, height] of [
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1300],
  ]) {
    await size(width, height);
    await go('cheatsheet/', 300);
    await followEveryLink(browser, width);
    if (!isSmall(width)) {
      const wide = await inPage(readWideList);
      const fits = wide.links === ENTRIES && wide.allFit && wide.hidden < 1;
      const isLinedUp = wide.besideField.every((gap) => Math.abs(gap) < 1);
      is(`${width}: all parts fit in the list, one is marked`, fits && isLinedUp && wide.marks === 1, wide);
    }
    const uneven = await inPage(findUnevenColumns);
    is(`${width}: what stands side by side ends together`, !uneven.length, uneven.slice(0, 2));
  }

  await openAndClose(browser);

  // A phone, while you search
  await size(390, 844);
  await go('cheatsheet/', 300);
  await run('scrollTo(0, 3000)');
  await type('omega');
  const found = await inPage(readBelowBar, '.block:not([hidden])');
  is('phone: what it finds starts below the bar', Math.abs(found.bar) < 2 && found.gap >= 0 && found.gap < 60, found);
  await type('zebra');
  await click('#open');
  await wait(80);
  is('phone, nothing found: Parts shows the whole list', (await inPage(countShown, '#parts a')) === ENTRIES);
  await click('#parts a[href="#commands"]');
  await wait(120);
  const commands = await inPage(readBelowBar, '#commands');
  const isComplete = (await inPage(countShown, '.block')) === ALL;
  is('and leads to a part', commands.gap >= 0 && commands.gap < 40 && isComplete, commands);

  const covered = await inPage(() => {
    const elements = [...document.querySelectorAll('main a, main button')].filter((e) => e.getClientRects().length);
    return elements.reverse().flatMap((element) => {
      element.focus();
      const gap = box(element).top - box(document.querySelector('.side')).bottom;
      return gap < 0 ? [[element.textContent, gap]] : [];
    });
  });
  is('phone: what gets the focus is never below the bar', !covered.length, covered);
  await type('omega');
  const listed = await run(`document.querySelectorAll('#parts li:not([hidden])').length`);
  const shown = await run(`document.querySelectorAll('.block:not([hidden])').length`);
  is('and the list has only what was found', listed === shown, [listed, shown]);
  await type('');

  // A finger needs higher rows than a mouse
  await size(1366, 1024);
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await go('cheatsheet/', 300);
  const lowest = await inPage(() =>
    matchMedia('(pointer: coarse)').matches
      ? Math.min(...[...document.querySelectorAll('#parts a')].map((a) => box(a).height))
      : 44,
  );
  is('rows for fingers', lowest >= 44, lowest);
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });

  // Without JavaScript there is no search and no copying, but everything to read, and an open list
  for (const [name, width, height] of [
    ['computer', 1360, 850],
    ['phone', 390, 844],
  ]) {
    await size(width, height);
    await cdp('Emulation.setScriptExecutionDisabled', { value: true });
    await go('cheatsheet/');
    await cdp('Emulation.setScriptExecutionDisabled', { value: false });
    const without = {
      parts: await inPage(countShown, '.block'),
      links: await inPage(countShown, '#parts a'),
      download: await inPage(countShown, '.get'),
      deadButtons: await inPage(countShown, '.tools label, #open, .copy'),
      bar: await run(`getComputedStyle(document.querySelector('.side')).position`),
    };
    const isComplete = without.parts === ALL && without.links === ENTRIES && without.download === 2;
    is(`${name} without JavaScript: everything but the tools`, isComplete && !without.deadButtons, without);
    if (name === 'phone') is('and the list does not stick to the top', without.bar === 'static', without);
    await audit(`${name} without JavaScript`);
  }
}

function readBelowBar(selector) {
  const bar = box(document.querySelector('.side'));
  return { bar: bar.top, gap: box(document.querySelector(selector)).top - bar.bottom };
}

async function followEveryLink({ is, run, inPage, click }, width) {
  const links = await inPage(() => [...document.querySelectorAll('#parts a')].map((a) => a.hash));
  const counts = await inPage(
    (hashes) => ({
      groups: document.querySelectorAll('.group').length,
      parts: document.querySelectorAll('#parts li').length,
      lost: hashes.filter((hash) => !document.querySelector(hash)),
    }),
    links,
  );
  const isWhole = links.length === ENTRIES && new Set(links).size === ENTRIES;
  const isRight = counts.parts === ALL && counts.groups === Object.keys(GROUPS).length && !counts.lost.length;
  is(`${width}: the list has every group and every part`, isWhole && isRight, counts);

  const wrong = [];
  for (const hash of links) {
    if (isSmall(width)) {
      await click('#open');
      await wait(60);
    } else if (!(await inPage(countShown, `#parts a[href="${hash}"]`))) {
      // in a low window, only the group that you read has its parts open
      await run(`document.querySelector('${hash}').closest('.group').scrollIntoView()`);
      await wait(80);
    }
    await click(`#parts a[href="${hash}"]`);
    await wait(110);
    const place = await inPage(readPlace, hash, isSmall(width));
    if (!isRightPlace(place)) wrong.push([hash, place]);
  }
  is(`${width}: every link goes to its part, below the bar, and is marked`, !wrong.length, wrong.slice(0, 3));
}

async function openAndClose({ is, cdp, size, go, run, inPage, click, key, audit }) {
  const isOpen = () => inPage(countShown, '#parts');

  await size(390, 844);
  await go('cheatsheet/', 300);
  await click('#open');
  await wait(100);
  const expanded = () => run(`document.querySelector('#open').getAttribute('aria-expanded')`);
  is('Parts opens the list', (await expanded()) === 'true' && (await isOpen()));
  await audit('phone, list open');
  await key('Escape');
  const hasFocus = await run(`document.activeElement.id === 'open'`);
  is('Escape closes it', hasFocus && (await expanded()) === 'false' && !(await isOpen()));

  const close = {
    button: () => click('#open'),
    Escape: () => key('Escape'),
    elsewhere: async (height) => {
      const corner = { x: 6, y: height - 8, button: 'left', clickCount: 1 };
      await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', ...corner });
      await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', ...corner });
    },
  };
  for (const [width, height] of [
    [390, 844],
    [1024, 768],
  ]) {
    await size(width, height);
    await go('cheatsheet/', 300);
    for (const [from, how] of [
      [3000, 'button'],
      [3000, 'Escape'],
      [3000, 'elsewhere'],
      [0, 'button'],
      [0, 'Escape'],
    ]) {
      await run(`scrollTo({ top: ${from}, behavior: 'instant' })`);
      await wait(80);
      const before = await run('scrollY');
      await click('#open');
      await wait(80);
      const isInView = await inPage(() => {
        const { top, bottom, height } = box(document.querySelector('#parts'));
        return height > 200 && top >= 0 && bottom <= innerHeight + 1;
      });
      await close[how](height);
      await wait(120);
      const after = await run('scrollY');
      const isClosed = !(await isOpen());
      is(
        `${width}: open the list at ${from}, close it with ${how}, and you are where you were`,
        isInView && isClosed && Math.abs(after - before) < 2,
        { isInView, isClosed, before, after },
      );
    }
  }
}

/* What stands where */

async function layout(browser) {
  const { is, cdp, size, go, run, inPage, click, type } = browser;

  // The search field
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await size(width, height);
    await go('cheatsheet/', 300);
    for (const question of ['zebra loop', 'where do I put the proof']) {
      await type(question);
      const field = await inPage(readField);
      const isAbove = !field.count || field.countIsAbove;
      is(`${width}: you can read all of “${question}”`, field.text <= field.room && isAbove, field);
    }
  }
  for (const width of [320, 344, 360, 390, 1240, 1366]) {
    await size(width, 800);
    await go('cheatsheet/', 250);
    const room = await inPage(() => {
      const input = document.querySelector('.tools input');
      const { fontWeight, fontSize, fontFamily } = getComputedStyle(input, '::placeholder');
      return input.clientWidth - widthOf(input.placeholder, `${fontWeight} ${fontSize} ${fontFamily}`);
    });
    is(`${width}: the example in the field isn’t cut off`, room >= 0, room);
  }

  // Tables and code
  for (const [width, height] of [
    [1024, 768],
    [1180, 820],
    [1280, 720],
    [1366, 768],
    [1440, 900],
  ]) {
    await size(width, height);
    await go('cheatsheet/', 300);
    const gaps = await inPage(() =>
      [...document.querySelectorAll('.tall > div > dd')].map((answer) => {
        const range = document.createRange();
        range.selectNodeContents(answer);
        const text = range.getBoundingClientRect();
        return [text.top - box(answer).top, box(answer).bottom - text.bottom].map(Math.round);
      }),
    );
    const areEven = gaps.length > 12 && gaps.every(([above, below]) => Math.abs(above - below) < 4 && below < 26);
    is(`${width}: answers below a command have the same room above and below`, areEven, gaps);
  }
  for (const width of [390, 768, 1024, 1366, 1440, 1920, 2200, 2560]) {
    await size(width, 900);
    await go('cheatsheet/', 250);
    const pieces = await inPage(readInvariant);
    const stayWhole = pieces.every(({ lines, over, figure }) => over <= 0 && (figure < 480 || lines === 1));
    const isWideHere = ![768, 1366, 1440, 1920].includes(width) || pieces[0]?.figure >= 480;
    is(
      `${width}: the long line of the invariant breaks before its signs`,
      pieces.length === 4 && stayWhole && isWideHere,
      pieces,
    );
  }
  await compareColours(browser);

  await lookAtHouse(browser);
  await lookAtPapers(browser);

  // The links
  await size(1360, 850);
  await go('cheatsheet/');
  const lessons = await inPage(() =>
    [...document.querySelectorAll('.block > header a')].map((a) => a.getAttribute('href')),
  );
  const course = fs.readFileSync(path.join(SITE, 'learn', 'index.html'), 'utf8');
  const isThere = (link) => course.includes(`<article id="${link.split('#')[1]}"`);
  is('every part leads to a lesson', lessons.length === ALL && lessons.every(isThere), lessons);
  await click('.start a');
  await wait(400);
  is('the end of the page leads to the start page', (await run('document.title')) === 'Meet Rattle');

  // In high contrast, colours are gone, so edges have to show what belongs together
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
  await go('cheatsheet/');
  const edges = await inPage(() =>
    ['.get .paper', '.more .tag', '.tools label'].map((selector) =>
      parseFloat(getComputedStyle(document.querySelector(selector)).borderTopWidth),
    ),
  );
  is(
    'high contrast: papers, labels and the field have an edge',
    edges.every((edge) => edge >= 1),
    edges,
  );
  await cdp('Emulation.setEmulatedMedia', { features: [] });
}

function readField() {
  const input = document.querySelector('.tools input');
  const count = document.querySelector('.found');
  const firstPart = document.querySelector('.block:not([hidden])');
  return {
    text: widthOf(input.value, getComputedStyle(input).font),
    room: input.clientWidth - parseFloat(getComputedStyle(input).fontSize) - 4, // the cross that empties it
    count: count.textContent,
    countIsAbove: box(count).height > 0 && box(count).bottom <= box(firstPart).top + 1,
  };
}

// The pieces of the invariant that stay on one line where there is room
function readInvariant() {
  return [...document.querySelectorAll('pre .w')].map((piece) => ({
    lines: new Set([...piece.getClientRects()].map((line) => Math.round(line.bottom / 12))).size,
    over: box(piece).right - box(piece.closest('pre')).right,
    figure: piece.closest('figure').clientWidth,
  }));
}

// Code looks the same here and in the course. The names of two classes differ: [here, there]
async function compareColours({ is, go, inPage }) {
  const readColours = (classes) =>
    classes.map((name) => {
      const isOrdinary = (piece) => !piece.closest('.cl, .antt');
      const piece = [...document.querySelectorAll(`pre .${name}, dt .${name}`)].find(isOrdinary);
      return piece ? getComputedStyle(piece).color : `nothing has the class ${name}`;
    });
  const pairs = [
    ['ck', 'ck'],
    ['ct', 'ct'],
    ['cf', 'cf'],
    ['cg', 'cg'],
    ['cp', 'cp'],
    ['cd', 'cs'],
    ['cm', 'cp'],
  ];
  await go('cheatsheet/', 300);
  const here = await inPage(
    readColours,
    pairs.map(([name]) => name),
  );
  await go('learn/', 900);
  const there = await inPage(
    readColours,
    pairs.map(([, name]) => name),
  );
  is('code has the colours of the course', here.join() === there.join(), { here, there });
}

async function lookAtHouse({ is, size, go, run, inPage, click }) {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1366, 768],
    [1920, 1080],
  ]) {
    await size(width, height);
    await go('cheatsheet/', 250);
    const house = await inPage(() => {
      const home = document.querySelector('.home');
      const { left, right, top, bottom, width, height } = box(home);
      const touches = (element) => {
        const it = element.matches('h1, p') ? boxOfText(element) : box(element);
        return it.width && it.left < right + 4 && it.right > left - 4 && it.top < bottom + 2 && it.bottom > top - 2;
      };
      const around = document.querySelectorAll('.top h1, .top p, .wash .get, .scene > g:last-of-type');
      return {
        isBig: width >= 44 && height >= 44,
        isInView: left >= 8 && top >= 8 && bottom < innerHeight / 3,
        touching: [...around].filter(touches).map((element) => element.outerHTML.slice(0, 40)),
        name: home.getAttribute('aria-label'),
      };
    });
    const isFree = house.isBig && house.isInView && !house.touching.length;
    is(`${width}: the house stands free`, isFree && house.name === T.top.startPage, house);
  }
  await click('.home');
  await wait(400);
  is('the house leads to the start page', (await run('document.title')) === 'Meet Rattle');
}

// The two papers on the washing line above the page
async function lookAtPapers({ is, size, go, inPage }) {
  for (const lang of SPOKEN) {
    const wrong = [];
    for (const width of [320, 390, 600, 768, 860, 861, 1024, 1366, 1920, 2560]) {
      await size(width, 900);
      await go(pageIn(lang), 250);
      const below = await inPage(readHeightBelowLine);
      const touching = await inPage(findNearFigure);
      if (below.some((gap) => gap < -8 || gap > 12) || touching.length) wrong.push({ width, below, touching });
    }
    is(`${lang}: the papers hang on the line, and nothing touches the figure`, !wrong.length, wrong);
  }
}

function readHeightBelowLine() {
  const line = document.querySelector('.rope');
  const toScreen = line.getScreenCTM();
  const length = line.getTotalLength();
  const points = Array.from({ length: 400 }, (_, i) =>
    line.getPointAtLength((length * i) / 399).matrixTransform(toScreen),
  );
  return [...document.querySelectorAll('.wash .get')].map((paper) => {
    const picture = box(paper.parentNode); // offsetLeft and offsetTop leave out that the paper hangs askew
    const middle = picture.left + paper.offsetLeft + paper.offsetWidth / 2;
    const nearest = points.reduce((a, b) => (Math.abs(b.x - middle) < Math.abs(a.x - middle) ? b : a));
    return Math.round(picture.top + paper.offsetTop - nearest.y);
  });
}

function findNearFigure() {
  const figure = box(document.querySelector('.scene > g:last-of-type'));
  return [...document.querySelectorAll('.tag, .paper, .top h1, .top p')]
    .filter((element) => {
      const it = element.matches('.tag, .paper') ? box(element) : boxOfText(element);
      if (it.left < 0 || it.right > innerWidth) return true;
      const isBeside = it.right <= figure.left + 6 || it.left >= figure.right - 6;
      return !isBeside && it.bottom > figure.top && it.top < figure.bottom;
    })
    .map((element) => element.className || element.tagName);
}

/* Paper */

// Letters only: a PDF breaks its lines elsewhere, and knows only one form of some letters
const bare = (text) => text.normalize('NFKC').replace(/[\s\u00ad\f]+/g, '');
const countPages = (pdf) => (pdf.toString('latin1').match(/\/Type ?\/Page\b(?!s)/g) ?? []).length;

async function paper({ is, cdp, size, go, run, inPage, click }) {
  fs.rmSync(FILES, { recursive: true, force: true });
  fs.mkdirSync(FILES, { recursive: true });

  await size(1360, 850);
  await go('cheatsheet/');
  await cdp('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: FILES });
  await click('.get');
  const saved = path.join(FILES, 'rattle-cheat-sheet.pdf');
  for (let i = 0; i < 30 && !fs.existsSync(saved); i++) await wait(100);
  await wait(200);
  const original = fs.readFileSync(path.join(SITE, pdfFile('bright', 'en')));
  const isSame = fs.existsSync(saved) && fs.readFileSync(saved).equals(original);
  const stays = (await run('location.pathname')).endsWith('/cheatsheet/');
  is('the button downloads the PDF', isSame && stays && original.length > 100000, original.length);

  for (const lang of SPOKEN) {
    for (const style of PDF_STYLES) {
      const file = path.join(SITE, pdfFile(style, lang));
      if (!fs.existsSync(file)) continue; // npm run build:pdf makes it
      const pages = countPages(fs.readFileSync(file));
      is(`${pdfFile(style, lang)} is one sheet of paper`, pages === 2, `${pages} pages`);
    }
    const file = path.join(SITE, pdfFile('bright', lang));
    if (!fs.existsSync(file)) continue;
    await go(pageIn(lang));
    await comparePdf({ is, inPage }, file, lang);
  }

  // Your own browser prints the page too, with the colours of the background or without
  await go('cheatsheet/');
  for (const [name, options] of [
    ['printed without backgrounds', {}],
    ['printed with backgrounds', { paperWidth: 8.27, paperHeight: 11.69, printBackground: true }],
  ]) {
    const { data } = await cdp('Page.printToPDF', { preferCSSPageSize: true, ...options });
    const pdf = Buffer.from(data, 'base64');
    is(`${name}: two pages of paper`, countPages(pdf) === 2, `${countPages(pdf)} pages`);

    const file = path.join(FILES, 'printed.pdf');
    fs.writeFileSync(file, pdf);
    // Font ligatures and line breaks in Poppler output vary across systems.
    const page = bare(poppler('pdftotext', ['-enc', 'UTF-8', '-raw', '-f', 2, file, '-']));
    const first = page.indexOf(bare(T.parts['files-of-a-project'].title));
    const second = page.indexOf(bare(T.paper.moreFiles));
    const firstTable = page.slice(first, second);
    const secondTable = page.slice(second);
    const hasTwoTitles = first > 0 && second > first;
    const isSplit = ['src/main.rt', 'specs/Lib.antt'].every((file) => firstTable.includes(file));
    const goesOn = ['.bazelversion', 'official repository'].every((text) => secondTable.includes(bare(text)));
    is(
      `${name}: the table of files has two titles, and the first has two files`,
      hasTwoTitles && isSplit && !firstTable.includes('proofs/') && goesOn,
      { first, second, table: page.slice(Math.max(first, 0), Math.max(first, 0) + 360) },
    );
  }
  fs.rmSync(FILES, { recursive: true, force: true });
}

// Does the PDF still say what the page says?
async function comparePdf({ is, inPage }, file, lang) {
  const bookmarks = [
    ...fs.readFileSync(file, 'latin1').matchAll(/\/Title (\((?:\\.|[^\\)])*\)|<[^>]*>)\s*\/Dest/g),
  ].map(([, title]) => title.slice(1, -1).replace(/^FEFF/, ''));
  const areSingle = bookmarks.length >= ALL && !bookmarks.some((title) => /^(.+)\1$/.test(title));
  is(`${lang}: every bookmark has its title once`, areSingle, bookmarks);

  if (LANGUAGES[lang].dir === 'rtl') return; // pdftotext mixes up the order of these words
  const text = textOf(file);
  const onPage = await inPage(() =>
    [...document.querySelectorAll('main h2, main dt code, main dd, main .note, main .check li')]
      .filter((element) => !element.closest('#signs-to-copy'))
      .map((element) => {
        const copy = element.cloneNode(true);
        for (const onlyOnScreen of copy.querySelectorAll('.scr')) onlyOnScreen.remove();
        return copy.textContent;
      }),
  );
  const missing = onPage.filter((row) => !bare(text).includes(bare(row)));
  is(`${lang}: the PDF says the same as the page`, !missing.length, [
    missing.length,
    onPage.length,
    missing.slice(0, 12),
  ]);

  const signs = await inPage(() => [...document.querySelectorAll('.signs b')].map((sign) => sign.textContent));
  const withoutSpaces = (string) => string.replace(/\s/g, '');
  const lost = signs.filter((sign) => !withoutSpaces(text).includes(withoutSpaces(sign)));
  is(`${lang}: the signs can be copied from the PDF`, !lost.length, lost);
}

/* Screens */

const SCREENS = [
  [320, 568],
  [344, 882],
  [360, 640],
  [375, 812],
  [412, 915],
  [430, 932],
  [600, 960],
  [667, 375],
  [768, 1024],
  [820, 1180],
  [899, 700],
  [900, 600],
  [932, 430],
  [1024, 768],
  [1180, 820],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1300],
];

async function screens({ size, go, audit }) {
  const built = Object.keys(languages()).filter((lang) => speaks('cheatsheet', lang));
  for (const lang of built) {
    for (const [width, height] of SCREENS) {
      for (const scheme of ['light', 'dark']) {
        await size(width, height, scheme);
        await go(pageIn(lang), 350);
        await audit(`${lang} ${width}x${height} ${scheme}`);
      }
    }
  }
}

/* Start */

// The functions that run in the page may use these three, and nothing else from this file
const TOOLS = `
const box = (element) => element.getBoundingClientRect();
const boxOfText = (element) => {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
};
const widthOf = (text, font) => {
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = font;
  return pen.measureText(text).width;
};`;

const PARTS = { search, copying, list, layout, paper, screens };
const part = process.argv[2];
if (part && !(part in PARTS)) throw new Error(`There is no part ${part}, only ${Object.keys(PARTS).join(', ')}`);

await test(part ? `cheatsheet ${part}` : 'cheatsheet', async (browser) => {
  const { cdp, run } = browser;
  await cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  const inPage = (f, ...values) => run(`(() => { ${TOOLS} return (${f})(...${JSON.stringify(values)}); })()`);
  // Types into the search field, instead of what is there
  const type = async (text) => {
    await inPage((isEmpty) => {
      const input = document.querySelector('.tools input');
      input.focus();
      input.select();
      if (!isEmpty) return;
      input.value = '';
      input.dispatchEvent(new Event('input'));
    }, !text);
    if (text) await cdp('Input.insertText', { text });
    await wait(120);
  };
  for (const name of part ? [part] : Object.keys(PARTS)) await PARTS[name]({ ...browser, inPage, type });
});

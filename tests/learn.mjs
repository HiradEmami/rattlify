// parts: lessons sizes colours goals flow quiz copy looks back keys square search noscript paper old files
// The course. node tests/learn.mjs checks everything and takes some minutes. You can also name the parts you want:
// node tests/learn.mjs goals quiz
//   lessons   every lesson opens, Previous and Next go through all of them, no link leads nowhere
//   sizes     nothing is cut off or too wide, on 5 sizes of screens, in both looks and themes, and in every language
//   colours   all texts are easy to read
//   goals     closing and reopening goals, and what the course remembers
//   flow      switch between the two views while answering a quiz and closing goals
//   quiz      right and wrong answers, and the score of the final quiz
//   copy      the "Copy" buttons
//   looks     the switches for the look and the theme, and that what you read stays where it is
//   back      Back and Forward return to the place you left
//   keys      the course with a keyboard, with the list of lessons on a phone, and with a screen reader
//   square    the square of all inputs on the overview
//   search    the browser's own search finds text in closed lessons
//   noscript  the page without JavaScript
//   paper     printing
//   old       browsers from before spring 2024
//   files     the files with the lessons, and lessons that aren't translated yet
import fs from 'node:fs';
import path from 'node:path';
import { lessonsOf } from '../src/learn/build.mjs';
import { readLesson } from '../src/learn/lesson.mjs';
import { lessons as listOfLessons, sectionsOf } from '../src/learn/lessons.mjs';
import { ROOT, SITE, languages, speaks, words } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const PARTS = {
  lessons: everyLesson,
  sizes: everySize,
  colours: easyToRead,
  goals: goalsAndMemory,
  flow: changingLooks,
  quiz: quizzes,
  copy: copyButtons,
  looks: switchesKeepYourPlace,
  back: backAndForward,
  keys: keyboardAndList,
  square: squareOfInputs,
  search: browserSearch,
  noscript: withoutScript,
  paper: printing,
  old: olderBrowsers,
  files: lessonFiles,
};
const COURSE = 'learn/index.html';
const LOOKS = ['canyon', 'plain'];
const THEMES = ['light', 'dark'];
const DESKTOP = [1366, 850];
const PHONE = [390, 844];
const HELPERS = fs.readFileSync(new URL('./lib/learn-page.js', import.meta.url), 'utf8');

const text = await words('learn', 'en');
const say = text.script;
const ids = (await listOfLessons('en')).map((lesson) => lesson.id);

const asked = process.argv.slice(2);
const unknown = asked.find((part) => !PARTS[part]);
if (unknown) throw new Error(`There is no part called ${unknown}. The parts are ${Object.keys(PARTS).join(', ')}.`);

await test(['learn', ...asked].join(' '), async (browser) => {
  await browser.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  for (const part of asked.length ? asked : Object.keys(PARTS)) {
    await browser.size(...DESKTOP);
    await PARTS[part]({ ...browser, ...handsForTheCourse(browser) });
  }
});

// What the parts below do again and again
function handsForTheCourse({ run, go, wait, is, site }) {
  // Runs one of the functions of this file in the page
  const inPage = (code, ...values) => run(`(${code})(...${JSON.stringify(values)})`);
  // Opens the course with only this saved from an earlier visit, such as { closed: ['ensures'], look: 'plain' }
  const open = async (id = '', saved = {}, page = COURSE) => {
    await go(new URL('/blank', site).href, 100);
    await inPage((entries) => {
      localStorage.clear();
      for (const [name, value] of entries) localStorage.setItem(`learn-rattle.${name}`, JSON.stringify(value));
    }, Object.entries(saved));
    await go(page + (id && `#${id}`), 900);
    await run(HELPERS);
  };
  const openLesson = async (id) => {
    await run(`location.hash = ${JSON.stringify(id)}`);
    await wait(250);
  };
  // Presses the button for the look or the theme, unless it is this one already
  const choose = async (kind, name) => {
    await run(`if (document.documentElement.dataset.${kind} !== '${name}') document.querySelector('.${kind}').click()`);
    await wait(150);
  };
  const same = (what, saw, wanted) => {
    const [a, b] = [saw, wanted].map((value) => JSON.stringify(value));
    is(what, a === b, `${a} instead of ${b}`);
  };
  const none = (what, problems) => is(what, problems.length === 0, problems.slice(0, 6));
  const address = () => run('location.hash.slice(1)');
  const saved = (name) => run(`JSON.parse(localStorage.getItem('learn-rattle.${name}'))`);
  const textOf = (selector) => run(`document.querySelector(${JSON.stringify(selector)}).textContent`);
  const scrollTo = async (y) => {
    await run(`scrollTo(0, ${y})`);
    await wait(300);
  };
  return { inPage, open, openLesson, choose, same, none, address, saved, textOf, scrollTo };
}

// ---- The parts

async function everyLesson({ open, run, inPage, wait, same, is, none, click, address }) {
  await open();
  is('the overview shows first', await run(`document.querySelector('#home h1').checkVisibility()`));
  same('all lessons are there, in order', await run(`[...document.querySelectorAll('.lesson')].map((x) => x.id)`), ids);
  none('every lesson opens', await run('course.onEveryPage(course.isOpen)'));

  // From one lesson to the next, only with the links at the end of the lessons
  const follow = (link) =>
    inPage(async (link) => {
      const visited = [];
      while (location.hash !== '#home' && visited.length < 100) {
        visited.push(location.hash.slice(1));
        document.querySelector(`.lesson:not([hidden]) .${link}`).click();
        await course.wait(20);
      }
      return visited;
    }, link);
  await open(ids[0]);
  same('Next goes through all lessons', await follow('next'), ids);
  await open(ids.at(-1));
  same('Previous goes through all lessons', await follow('prev'), [...ids].reverse());
  await open(ids[0]);
  await click(`#${ids[0]} .next`);
  await wait(200);
  same('a click on Next', await address(), ids[1]);

  const { nowhere, otherPages, twice } = await inPage(() => {
    const links = [...document.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    const names = [...document.querySelectorAll('[id]')].map((element) => element.id);
    return {
      nowhere: links.filter((href) => href.startsWith('#') && !document.getElementById(href.slice(1))),
      otherPages: [...new Set(links.filter((href) => href.startsWith('..')))].sort(),
      twice: names.filter((name, i) => names.indexOf(name) !== i),
    };
  });
  none('no link leads nowhere', nowhere);
  none('no id is used twice', twice);
  const pages = [
    '../cheatsheet/index.html',
    '../graduate/index.html#build',
    '../index.html',
    '../puzzles/index.html',
    '../search/index.html',
  ];
  const translations = Object.keys(languages())
    .filter((lang) => lang !== 'en' && speaks('learn', lang))
    .map((lang) => `../${lang}/learn/index.html`);
  same('the links to other pages', otherPages, [...pages, ...translations].sort());
}

async function everySize({ size, open, run, none }) {
  const check = async (what, page, width, look, theme) => {
    await size(width, 850);
    // "65 of 65" is the widest that the bar can get
    await open('', { look, theme, closed: ids }, page);
    none(
      `${what}${width} px, ${look}, ${theme}: nothing is cut off`,
      await run('course.onEveryPage(course.doesNotFit)'),
    );
  };
  for (const width of [320, 390, 768, 1366, 1920]) {
    for (const look of LOOKS) for (const theme of THEMES) await check('', COURSE, width, look, theme);
  }
  // Longer words may need more room
  const others = Object.keys(languages()).filter((lang) => lang !== 'en' && speaks('learn', lang));
  for (const lang of others) {
    for (const width of [320, 768, 1366]) {
      for (const look of LOOKS) await check(`${lang}, `, `${lang}/${COURSE}`, width, look, 'light');
    }
  }
}

async function easyToRead({ open, choose, run, wait, none }) {
  for (const closed of [[], ids]) {
    await open('', { closed });
    for (const look of LOOKS) {
      for (const theme of THEMES) {
        await choose('look', look);
        await choose('theme', theme);
        await wait(1200); // the colours fade from one theme to the other
        const weak = await run('course.weakTexts()');
        none(`${look}, ${theme}, ${closed.length} goals closed: all texts are easy to read`, weak);
      }
    }
  }
}

async function goalsAndMemory({
  open,
  openLesson,
  run,
  inPage,
  wait,
  until,
  layoutReady,
  same,
  is,
  click,
  address,
  saved,
  textOf,
  size,
  cdp,
}) {
  const progress = () => textOf('[data-progress]');
  const AFTER_THE_SCENE = 3000; // milliseconds: Rattle walks to a later hour, and then the next lesson opens
  const last = ids.at(-1);

  await open('requires');
  same('nothing is closed at first', await progress(), '0 of 65 goals closed');
  same('the button', await textOf('#requires .done'), say.closeGoal);
  await click('#requires .done');
  same('the goal is saved at once', await saved('closed'), ['requires']);
  same('and counted', await progress(), '1 of 65 goals closed');
  await wait(AFTER_THE_SCENE);
  same('after a short scene the next lesson opens', await address(), 'old-new-now');
  const boxes = () =>
    [...document.querySelectorAll('[data-for=requires] .box')].map((box) => box.getAttribute('aria-label'));
  same('both lists say that it is closed', await inPage(boxes), [say.goalClosed, say.goalClosed]);

  await openLesson('requires');
  same('now the button reopens it', await textOf('#requires .done'), say.reopenGoal);
  await click('#requires .done');
  same('it is open again, and you stay here', [await saved('closed'), await address()], [[], 'requires']);

  await click('#requires .done');
  await wait(400);
  await click('.brand');
  await wait(AFTER_THE_SCENE);
  same('if you leave during the scene, nothing pulls you away', await address(), 'home');
  same(
    'the overview goes on with the first open lesson',
    await run(`document.querySelector('[data-continue]').hash`),
    `#${ids[0]}`,
  );

  await open('requires');
  await inPage(() => {
    const button = document.querySelector('#requires .done');
    for (const detail of [1, 2]) button.dispatchEvent(new MouseEvent('click', { detail, bubbles: true }));
  });
  same('a double click closes the goal and nothing more', await saved('closed'), ['requires']);

  await open('requires', { look: 'plain' });
  await click('#requires .done');
  await wait(200);
  same('the plain look goes on at once', [await address(), await saved('closed')], ['old-new-now', ['requires']]);
  await size(...DESKTOP, 'light', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await open('requires');
  await click('#requires .done');
  await wait(200);
  same('so it does if you asked for less movement', await address(), 'old-new-now');
  await size(...DESKTOP);

  await open(last, { closed: ids.slice(0, -1) });
  same('the last lesson has no next one', await textOf(`#${last} .done`), say.closeLastGoal);
  await click(`#${last} .done`);
  same('all goals', await progress(), '65 of 65 goals closed');
  await click('.brand');
  await wait(200);
  is('the overview says so', await run(`document.querySelector('.fin').checkVisibility()`));
  same('and offers the cheat sheet', await textOf('[data-continue]'), say.openCheatSheet);
  await click('[data-reset]'); // the test answers the question "Reopen all goals?" with yes
  same('all goals can be reopened', [await progress(), await saved('closed')], ['0 of 65 goals closed', []]);
  same('and the course starts again', await textOf('[data-continue]'), say.start);

  await open('home', { last: 'marks' });
  const marks = await run(`document.querySelector('#marks').dataset.title`);
  same('the course goes on with the lesson you opened last', await textOf('[data-continue]'), say.goOn(marks));

  await open('ensures', { closed: ['ensures'] });
  await inPage(() => {
    localStorage.setItem('learn-rattle.closed', '["ensures","marks"]');
    dispatchEvent(new StorageEvent('storage', { key: 'learn-rattle.closed' }));
  });
  same('a goal that was closed in another tab', await progress(), '2 of 65 goals closed');

  for (const strange of [{ a: 1 }, 5, 'x', ['no such lesson']]) {
    await open('requires', { closed: strange, look: 7, theme: 'pink', last: strange });
    const isOpen = await run(`document.querySelector('#requires h1').checkVisibility()`);
    const what = `strange saved values don't stop the course: ${JSON.stringify(strange)}`;
    same(what, [isOpen, await progress()], [true, '0 of 65 goals closed']);
  }

  await open('ensures');
  const source = `Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })`;
  const { identifier } = await cdp('Page.addScriptToEvaluateOnNewDocument', { source });
  // Wait for the new document, then move the goal clear of the sticky header.
  await run('window.beforeReload = true; location.reload()');
  await until("!window.beforeReload && document.readyState === 'complete' && document.body.dataset.view === 'lesson'");
  await layoutReady();
  await run("document.querySelector('#ensures .done').scrollIntoView({ block: 'center', behavior: 'instant' })");
  await click('#ensures .done');
  await run(`document.querySelector('#requires .done').click()`);
  same('it also counts if the browser saves nothing', await progress(), '2 of 65 goals closed');
  await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier });

  await size(...PHONE);
  await open('requires');
  await run(`document.querySelector('#requires .done').click()`);
  await wait(300);
  await run(`document.querySelector('.menu').click()`);
  await wait(AFTER_THE_SCENE);
  const isListOpen = await run(`document.body.classList.contains('listing')`);
  same('on a phone, opening the list stops the scene', [await address(), isListOpen], ['requires', true]);
}

// Follow a student from the plain view into the canyon, including a change during the walk.
async function changingLooks({ open, run, choose, same, wait, address, textOf, saved }) {
  await open('what-is-rattle', { look: 'plain' });
  await run("document.querySelector('#what-is-rattle .done').click()");
  await wait(100);
  same('closing the first goal opens the second lesson', await address(), 'first-contract');
  same('the count follows the student', await textOf('[data-progress]'), '1 of 65 goals closed');
  same('the heading gets focus', await run('document.activeElement.tagName'), 'H1');

  await run(`{
    const question = document.querySelector('#first-contract .q');
    question.querySelector('input[value="1"]').click();
    question.querySelector('.act button').click();
  }`);
  await choose('look', 'canyon');
  same('the canyon remembers the answer', await textOf('#first-contract .judge text'), say.sign.no);
  for (const part of ['stage', 'land']) {
    same(`the ${part} appears`, await run(`!!document.querySelector('#first-contract .${part}')`), true);
  }
  await run("document.querySelector('#first-contract .done').click()");
  await wait(60);
  same('the walk starts on this page', await address(), 'first-contract');
  await wait(3500);
  same('then the next lesson opens', await address(), 'honest-limits');

  await run("document.querySelector('#honest-limits .done').click()");
  await wait(300);
  await choose('look', 'plain');
  await wait(3000);
  same('switching during the walk stops it', await address(), 'honest-limits');
  same(
    'the goal stays closed',
    await run("document.querySelector('#honest-limits').classList.contains('closed')"),
    true,
  );
  same('the plain look is saved', await saved('look'), 'plain');
  same(
    'both buttons name the next choice',
    await run('[...document.querySelectorAll(".look, .theme")].map(b => b.title)'),
    [say.canyon, say.dark],
  );
}

async function quizzes({ open, run, inPage, same, is, none, click, textOf }) {
  await open('first-contract');
  const question = '#first-contract .q';
  const choose = (n) => click(`${question} input[value="${n}"]`);
  const check = () => click(`${question} [type=submit]`);
  // What stands below the question, and what Rattle holds up
  const result = async () => [await textOf(`${question} output`), await textOf('#first-contract .sign text')];
  const isReasonShown = () => run(`document.querySelector('${question} .why').checkVisibility()`);

  same('before you answer', await result(), ['', say.sign.ask]);
  await check();
  same('without an answer', await result(), [say.quiz.choose, say.sign.ask]);
  await choose(1);
  await check();
  same('a wrong answer', await result(), [say.quiz.wrong, say.sign.no]);
  is('the reason stays hidden', !(await isReasonShown()));
  await choose(0);
  same('a new choice clears the result', await result(), ['', say.sign.ask]);
  await check();
  same('the right answer', await result(), [say.quiz.right, say.sign.yes]);
  is('now the reason shows', await isReasonShown());

  const strangeQuestions = await inPage(() => {
    const isStrange = (form) => {
      const inputs = [...form.querySelectorAll('input')];
      const right = inputs.filter((input) => {
        input.click();
        form.requestSubmit();
        return form.classList.contains('right');
      });
      const named = form.querySelector('.why strong')?.textContent;
      return inputs.length !== 3 || right.length !== 1 || right[0].closest('label').textContent.trim() !== named;
    };
    return [...document.querySelectorAll('.q')].filter(isStrange).map((form) => form.textContent.trim().slice(0, 60));
  });
  none('every question has one right answer, the one that "Answer" names', strangeQuestions);

  // The final quiz, where the first answers are wrong on the first try: its score after one question and at the end
  const finalScores = async (mistakes) => {
    await open('final-quiz');
    return inPage((mistakes) => {
      const answer = (form, isRight) => {
        const right = Number(form.dataset.right);
        form.querySelectorAll('input')[isRight ? right : (right + 1) % 3].click();
        form.requestSubmit();
      };
      const scores = [...document.querySelectorAll('#final-quiz .q')].map((form, i) => {
        if (i < mistakes) answer(form, false);
        answer(form, true);
        return document.querySelector('.score').textContent;
      });
      return [scores[0], scores.at(-1)];
    }, mistakes);
  };
  const { soFar, good, again } = say.quiz;
  same('the final quiz, all right', await finalScores(0), [soFar(1, 14), good(15, 15)]);
  same('12 of 15 are enough', await finalScores(3), [soFar(0, 14), good(12, 15)]);
  same('11 of 15 are not', await finalScores(4), [soFar(0, 14), again(11, 15)]);
}

async function copyButtons({ open, run, inPage, wait, same, none, click, textOf }) {
  const button = '#first-contract .copy';
  const lines = [
    '#[total]',
    'pub fn max(x: u8, y: u8) -> u8',
    '    ensures { result ≡ specs.larger x y }',
    '{',
    '    if x < y { y } else { x }',
    '}',
  ];
  const code = lines.join('\n');

  await open('first-contract');
  await run(`navigator.clipboard.writeText = async (text) => { window.copied = text; }`);
  await click(button);
  same('"Copy" copies the code without the line numbers', await run('copied'), code);
  same('and says so', await textOf(button), say.copied);
  await wait(2000);
  same('for a moment', await textOf(button), say.copy);

  const wrong = await inPage(async () => {
    const wrong = [];
    for (const button of document.querySelectorAll('.copy')) {
      window.copied = '';
      button.click();
      await null;
      const code = button.closest('figure').querySelector('code').textContent;
      if (!copied.trim() || copied.trim() !== code.trim()) wrong.push(code.slice(0, 60));
    }
    return wrong;
  });
  none('every button copies its own code', wrong);

  await open('first-contract');
  await inPage(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error('not allowed');
    };
    window.mayCopy = true;
    document.execCommand = () => {
      window.copied = document.activeElement.value ?? String(getSelection());
      return mayCopy;
    };
  });
  await click(button);
  same('the old way to copy works too', [await run('copied'), await textOf(button)], [code, say.copied]);
  await wait(2000);
  await run('mayCopy = false');
  await click(button);
  same('if nothing works, the button asks you to do it', await textOf(button), say.copyYourself);
}

async function switchesKeepYourPlace({
  size,
  open,
  openLesson,
  choose,
  run,
  inPage,
  same,
  none,
  is,
  click,
  saved,
  wait,
  scrollTo,
}) {
  const top = () => run('line.getBoundingClientRect().top');
  for (const [width, height] of [DESKTOP, PHONE]) {
    await size(width, height);
    await open();
    const moved = [];
    for (const id of ['rust-basics', 'final-quiz', 'glossary', 'prove-min', 'home']) {
      await openLesson(id);
      for (const part of [0.15, 0.3, 0.7, 1]) {
        await scrollTo(`(document.documentElement.scrollHeight - innerHeight) * ${part}`);
        await run('window.line = course.firstLine()');
        const before = await top();
        await choose('look', 'plain');
        const inPlain = await top();
        // The plain page is shorter, so near its ends there may be nothing left to scroll
        const isAtAnEnd = await inPage(() => scrollY <= 0 || scrollY + innerHeight >= document.body.scrollHeight - 1);
        await choose('look', 'canyon');
        const after = await top();
        const hasMoved = (now) => Math.abs(now - before) > 1.5;
        if ((hasMoved(inPlain) && !isAtAnEnd) || hasMoved(after)) {
          moved.push(`${id}, ${part} of the way down: ${before}, in the plain look ${inPlain}, and then ${after}`);
        }
      }
    }
    none(`${width} px: the line you read stays where it is when the look changes`, moved);

    await openLesson('rust-basics');
    await scrollTo(900);
    await choose('theme', 'dark');
    const inTheDark = await run('scrollY');
    await choose('theme', 'light');
    same(`${width} px: and when the theme changes`, [inTheDark, await run('scrollY')], [900, 900]);
  }

  await size(...DESKTOP);
  await open('requires');
  await click('.look');
  await click('.theme');
  same('both are saved', [await saved('look'), await saved('theme')], ['plain', 'dark']);
  const buttons = () => ['.look', '.theme'].map((button) => document.querySelector(button).textContent);
  same('the buttons say what they switch to', await inPage(buttons), [say.canyon, say.light]);
  await run('location.reload()');
  await wait(900);
  const state = () => [document.documentElement.dataset.look, document.documentElement.dataset.theme];
  same('the next visit starts with them', await inPage(state), ['plain', 'dark']);

  await size(...DESKTOP, 'dark');
  await open();
  same('the first visit starts with the theme of the system', await inPage(state), ['canyon', 'dark']);

  await size(...DESKTOP);
  for (const id of ['glossary', 'next-steps', 'capstone-proof']) {
    await open(id);
    await click('.look');
    const isInView = await inPage(() => {
      const link = document.querySelector('.side [aria-current]').getBoundingClientRect();
      const list = document.querySelector('.side').getBoundingClientRect();
      return link.top >= list.top && link.bottom <= list.bottom;
    });
    is(`the list at the side still shows ${id}`, isInView);
  }
}

async function backAndForward({
  size,
  open,
  openLesson,
  choose,
  run,
  inPage,
  wait,
  same,
  is,
  address,
  scrollTo,
  textOf,
}) {
  const goBack = async () => {
    await run('history.back()');
    await wait(500);
  };
  const place = async () => [await address(), await run('Math.round(scrollY)')];
  for (const look of LOOKS) {
    await open('daily-commands', { look });
    await scrollTo(700);
    await openLesson('marks');
    same(`${look}: a lesson opens at its top`, await place(), ['marks', 0]);
    await scrollTo(300);
    await goBack();
    same(`${look}: Back returns to the place you left`, await place(), ['daily-commands', 700]);
    await run('history.forward()');
    await wait(500);
    same(`${look}: and so does Forward`, await place(), ['marks', 300]);
  }

  // In the other look the same line stands somewhere else, so the line counts and not the number of pixels
  const top = () => run('line.getBoundingClientRect().top');
  for (const [width, height] of [DESKTOP, PHONE]) {
    await size(width, height);
    for (const id of ['final-quiz', 'glossary', 'rust-basics', 'home']) {
      await open(id);
      await scrollTo('document.documentElement.scrollHeight * 0.45');
      await run('window.line = course.firstLine()');
      const before = await top();
      await openLesson('ensures');
      await choose('look', 'plain');
      await goBack();
      const after = await top();
      const isBack = (await address()) === id && Math.abs(after - before) < 1.5;
      is(`${width} px: Back to the same line of ${id} in the other look`, isBack, [before, after]);
    }
  }

  await size(...DESKTOP);
  await open('daily-commands');
  await run(`scrollTo(0, 700); document.querySelector('.side a[href="#new-project"]').click()`);
  await wait(300);
  await goBack();
  same('the place also counts if you click while the page still scrolls', await place(), ['daily-commands', 700]);

  // The browser may keep a page you leave, and show it again as it was, while other pages have saved something new
  await open('requires');
  await inPage(() => {
    const changes = { closed: ['ensures'], look: 'plain', theme: 'dark' };
    for (const [name, value] of Object.entries(changes))
      localStorage.setItem(`learn-rattle.${name}`, JSON.stringify(value));
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  const state = await inPage(() => ({ ...document.documentElement.dataset }));
  same('a page that comes back is up to date', [state.look, state.theme], ['plain', 'dark']);
  same('also with the goals', await textOf('[data-progress]'), '1 of 65 goals closed');
}

async function keyboardAndList({ size, open, layoutReady, run, inPage, same, is, click, key, cdp, scrollTo }) {
  const isListOpen = () => run(`document.body.classList.contains('listing')`);
  for (const look of LOOKS) {
    await size(...DESKTOP);
    await open('requires', { look });
    await layoutReady();
    await scrollTo(900);
    await run(`document.querySelector('.look').focus({ preventScroll: true })`);
    await key('Tab');
    const there = await run('scrollY');
    await key('Tab', 8);
    same(`${look}: Tab through the bar doesn't scroll the page`, [there, await run('scrollY')], [900, 900]);

    await size(...PHONE);
    await open('requires', { look });
    await layoutReady();
    await scrollTo(700);
    await click('.menu');
    is(`${look}: the list opens on a phone`, await isListOpen());
    await key('Escape');
    const focused = await run('document.activeElement.className');
    same(`${look}: Escape closes it`, [await isListOpen(), focused, await run('scrollY')], [false, 'menu', 700]);
    await key('Enter');
    is(`${look}: Enter opens it again`, await isListOpen());
    await run(`[...document.querySelectorAll('.side summary')].at(-1).focus()`);
    await key('Tab');
    const isInLesson = await run(`document.activeElement.closest('#main') !== null`);
    same(`${look}: Tab past its end closes it`, [await isListOpen(), isInLesson], [false, true]);
    await click('.menu');
    await click('.side [aria-current]');
    is(`${look}: and so does the lesson that is open already`, !(await isListOpen()));
  }

  await size(...DESKTOP);
  await open('requires', { closed: ['ensures'] });
  await run(`document.querySelector('.skip').focus()`);
  await key('Enter');
  const [tag, title] = await inPage(() => [document.activeElement.tagName, document.activeElement.textContent]);
  const heading = await run(`document.querySelector('#requires h1').textContent`);
  same(
    '"Skip to the lesson" leads to its title',
    [tag, title, await run('location.hash')],
    ['H1', heading, '#requires'],
  );

  await cdp('Accessibility.enable');
  const { nodes } = await cdp('Accessibility.getFullAXTree');
  await cdp('Accessibility.disable');
  const links = nodes.filter((node) => node.role?.value === 'link').map((node) => node.name.value.replace(/\s+/g, ' '));
  const { requires, ensures } = text.sections.contracts.lessons;
  is('a screen reader says which goals are closed', links.includes(`${say.goalClosed} ${ensures}`), links.slice(0, 20));
  is('and says nothing for the others', links.includes(requires));
  is('it says where the name of the course leads', links.includes(text.bar.brandSpoken));
}

async function squareOfInputs({ open, choose, run, inPage, wait, same, is, click, textOf }) {
  const status = () => textOf('.say-it');
  const label = () => run(`document.querySelector('.field canvas').getAttribute('aria-label')`);
  const runSome = () => click('[data-run=some]');
  const runAll = () => click('[data-run=all]');
  const ALL_CHECKED = 1500; // milliseconds
  const chooseCode = (n) => click(`input[name=body][value="${n}"]`);
  const colourAt = (x, y) =>
    inPage(
      (x, y) => {
        const canvas = document.querySelector('.field canvas');
        const cell = canvas.width / 256;
        const place = [Math.floor((x + 0.5) * cell), Math.floor((255.5 - y) * cell)];
        return [...canvas.getContext('2d').getImageData(...place, 1, 1).data].slice(0, 3);
      },
      x,
      y,
    );

  const { square } = say;
  await open();
  same('the picture has a description', await label(), square.picture(square.untried));
  await runAll();
  same('it says that it is checking', await status(), square.checking);
  await wait(ALL_CHECKED);
  same('a proof finds the one mistake in 65,536', await status(), square.oneFailed(201, 77, 0));
  same('the square marks it', await colourAt(201, 77), [225, 18, 63]);
  await choose('look', 'plain');
  same('also in the plain look', await colourAt(201, 77), [169, 29, 87]);
  await choose('look', 'canyon');

  await chooseCode(0);
  same('other code starts again', await status(), square.newCode);
  await run('Math.random = () => 0.5');
  await runSome();
  same('the same input 50 times counts once', await status(), square.somePassed(1, '0.00'));
  await runAll();
  await wait(ALL_CHECKED);
  same('the right code passes', await status(), square.allPassed);
  is('and a new day begins', await run(`document.querySelector('.demo').classList.contains('day')`));
  same('the description says it too', await label(), square.picture(square.allPassed));

  await chooseCode(1);
  await run('let calls = 0; Math.random = () => (calls++ % 100) / 100');
  await runSome();
  same('tests find a mistake that is nearly everywhere', await status(), square.someFailed(50, 50, 0, 2, 0));
  await runAll();
  await wait(ALL_CHECKED);
  same('only the inputs that are equal pass', await status(), square.manyFailed(65280, 1, 0, 0));
}

async function browserSearch({ go, open, run, same, is, site }) {
  // A link with a text in it uses the same search as Ctrl+F: it also finds what is hidden, and tells the page
  await open();
  await go(new URL('/blank', site).href, 100);
  await go(`${COURSE}#:~:text=${encodeURIComponent('Read this contract aloud')}`, 1500);
  is('the search opens the lesson', await run(`document.querySelector('#first-contract h1').checkVisibility()`));
  same('and the address follows', await run('location.hash'), '#first-contract');
  const top = await run(`document.querySelector('#first-contract .try').getBoundingClientRect().top`);
  is('the text is on the screen', top > -300 && top < 850, top);
}

async function withoutScript({ cdp, go, run, inPage, size, same, none, is }) {
  for (const width of [390, 1366]) {
    await size(width, 850);
    await cdp('Emulation.setScriptExecutionDisabled', { value: true });
    await go(COURSE, 1200);
    await cdp('Emulation.setScriptExecutionDisabled', { value: false });
    const visible = (selector) =>
      inPage((selector) => {
        const isVisible = (element) => element.checkVisibility();
        return [...document.querySelectorAll(selector)].filter(isVisible).map((x) => x.id || x.className || x.tagName);
      }, selector);
    same(`${width} px: all lessons are there to read`, (await visible('.lesson h1')).length, ids.length);
    none(`${width} px: no button does nothing`, await visible('button'));
    none(`${width} px: no empty picture`, await visible('.demo, .stage, [data-progress]'));
    const questions = await run(`document.querySelectorAll('.q').length`);
    same(`${width} px: the answers of the quizzes can be opened`, (await visible('.why > summary')).length, questions);
    is(`${width} px: the list of lessons shows`, (await visible('.side')).length === 1);
    const tooWide = await run('document.documentElement.scrollWidth - document.documentElement.clientWidth');
    same(`${width} px: no sideways scrolling`, tooWide, 0);
  }
}

async function printing({ cdp, open, run, inPage, wait, same, none, is }) {
  const folded = () => run(`document.querySelectorAll('details:not([open])').length`);
  const isPrinted = (selector, wanted) =>
    inPage(
      (selector, wanted) =>
        [...document.querySelectorAll(selector)]
          .filter((element) => element.checkVisibility() !== wanted)
          .map((element) => `${element.className} "${element.textContent.trim().slice(0, 30)}"`),
      selector,
      wanted,
    );
  for (const look of LOOKS) {
    await open('requires', { look, theme: 'dark' });
    const before = await folded();
    const { data } = await cdp('Page.printToPDF', { printBackground: false });
    const pages = Buffer.from(data, 'base64')
      .toString('latin1')
      .match(/\/Type\s*\/Page\b/g).length;
    is(`${look}: all lessons are printed`, pages > ids.length, pages);
    await wait(300);
    same(`${look}: what printing has opened is closed again`, await folded(), before);

    await cdp('Emulation.setEmulatedMedia', { media: 'print' });
    await run(`dispatchEvent(new Event('beforeprint'))`);
    const toRead = '.lesson, .q .why p, .sheet, figure.code';
    none(`${look}: lessons, answers, solutions and code are on paper`, await isPrinted(toRead, true));
    const onlyOnScreen = '.bar, .side, button, .lesson > footer, .demo, .stage';
    none(`${look}: buttons and scenes are not`, await isPrinted(onlyOnScreen, false));
    none(`${look}: all texts are dark on white`, await run('course.weakTexts()'));
    await run(`dispatchEvent(new Event('afterprint'))`);
    await cdp('Emulation.setEmulatedMedia', { media: '' });
  }
}

// Browsers from before spring 2024 don't know light-dark(). Here Chrome gets a page where it has another name.
async function olderBrowsers({ cdp, listen, open, run, same, click, size }) {
  const page = fs.readFileSync(path.join(SITE, COURSE), 'utf8').replaceAll('light-dark(', 'unknown-light-dark(');
  const answer = {
    responseCode: 200,
    responseHeaders: [{ name: 'content-type', value: 'text/html; charset=utf-8' }],
    body: Buffer.from(page).toString('base64'),
  };
  listen(({ method, params }) => {
    if (method === 'Fetch.requestPaused') cdp('Fetch.fulfillRequest', { requestId: params.requestId, ...answer });
  });
  await cdp('Fetch.enable', { patterns: [{ urlPattern: `*${COURSE}*` }] });
  const paper = () => run('getComputedStyle(document.body).backgroundColor');
  await size(...DESKTOP, 'dark');
  await open('requires');
  same('an older browser has a dark mode', await paper(), 'rgb(29, 11, 41)');
  await click('.theme');
  same('and a light one', await paper(), 'rgb(255, 255, 255)');
  await cdp('Fetch.disable');
}

// What translators work in. npm run check:translations compares the translated lessons with the English ones.
async function lessonFiles({ same, none, is }) {
  const folder = path.join(ROOT, 'src', 'learn', 'lessons');
  for (const lang of fs.readdirSync(folder)) {
    const files = fs.readdirSync(path.join(folder, lang)).map((file) => file.replace(/\.html$/, ''));
    none(
      `lessons/${lang}: every file is a lesson of the course`,
      files.filter((id) => !ids.includes(id)),
    );
    if (lang === 'en')
      none(
        'every lesson has an English file',
        ids.filter((id) => !files.includes(id)),
      );
  }

  // A mistake in a lesson stops the build, and the message says what it is
  const lesson = fs.readFileSync(path.join(folder, 'en', 'first-contract.html'), 'utf8');
  const mistakes = {
    'a question with two right answers': lesson.replace('<wrong>', '<right>').replace('</wrong>', '</right>'),
    'a question without a reason': lesson.replace(/<why>[\s\S]*?<\/why>/, ''),
    'a lesson without a goal': lesson.replace('<p class="goal">', '<p>'),
  };
  for (const [what, broken] of Object.entries(mistakes)) {
    let message = '';
    try {
      readLesson(broken, text, () => 'q1');
    } catch (error) {
      message = error.message;
    }
    is(`${what} stops the build`, message.length > 20, message);
  }

  // zz is a language in which nobody has translated a lesson yet
  const articles = (await lessonsOf('zz', text, sectionsOf(text))).split('</article>').slice(0, -1);
  const isMarked = (article) =>
    /<article [^>]*lang="en" dir="ltr"/.test(article) && article.includes(text.lesson.notTranslated);
  same('a lesson that nobody has translated yet is there in English', articles.length, ids.length);
  none(
    'it says so, also to the browser',
    articles.filter((article) => !isMarked(article)).map((x) => x.slice(0, 80)),
  );
}

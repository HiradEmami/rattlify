// parts: tiles first windows old introduction projects christmas
// The start page. node tests/start.mjs checks everything, node tests/start.mjs first only one part of it:
//   tiles         the four pictures and the course lead to the right pages
//   first         nothing is cut off or covered on the first screen, on 41 screens, light and dark
//   windows       the same in 1520 window sizes in between
//   old           the same in a browser without container queries
//   introduction  the example that you can break and repair
//   projects      links to community projects, including with JavaScript off
//   christmas     the decorations: when they are there, the button that takes them off, and the first screen with them
// The layout is checked in every language that the site speaks.
import { languages, speaks } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const LANGUAGES = Object.keys(languages()).filter((lang) => speaks('start', lang));
const pageIn = (lang) => (lang === 'en' ? 'index.html' : `${lang}/index.html`);
const say = (lang) => (lang === 'en' ? '' : ` in ${lang}`);

function box(element) {
  return element.getBoundingClientRect();
}
// Where the letters are, and not the element around them
function textBox(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

async function tiles({ is, go, until, size, click, run, cdp, inPage }) {
  await size(1360, 850);
  const PAGES = { '.night': 'bridge', '.dusk': 'learn', '.noon': 'game', '.gold': 'cheatsheet' };
  for (const [tile, page] of Object.entries(PAGES)) {
    await go('index.html');
    // a place in the corner of the picture, far away from the button
    const [x, y] = await inPage((selector) => {
      const tile = document.querySelector(selector);
      tile.scrollIntoView({ block: 'center', behavior: 'instant' });
      return [box(tile).right - 40, Math.min(box(tile).bottom - 40, innerHeight - 20)];
    }, tile);
    for (const type of ['mousePressed', 'mouseReleased'])
      await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    await until(`location.pathname.includes('/${page}/')`);
    const path = await run('location.pathname');
    is(`the whole ${page} picture is a link`, path.includes(`/${page}/`), path);
  }

  const FROM_THE_COURSE = { 'weak-contracts': 'puzzles', 'cheat-sheet': 'cheatsheet' };
  for (const [lesson, page] of Object.entries(FROM_THE_COURSE)) {
    for (const look of ['canyon', 'plain']) {
      await go('learn/index.html');
      await run(`localStorage.setItem('learn-rattle.look', '"${look}"')`);
      await go('index.html');
      await go(`learn/index.html#${lesson}`, 900);
      await click(`.lesson:not([hidden]) a[href="../${page}/index.html"]`);
      await until(`location.pathname.includes('/${page}/')`);
      const path = await run('location.pathname');
      is(`from the ${look} course to the ${page}`, path.includes(`/${page}/`), path);
    }
  }
}

// prettier-ignore
const SCREENS = [
  [320, 568], [344, 882], [360, 560], [360, 740], [375, 635], [375, 812], [390, 664], [390, 844], [412, 780],
  [430, 932], [599, 900], [600, 900], [620, 540], [640, 360], [667, 375], [700, 500], [700, 561], [740, 580],
  [760, 700], [768, 1024], [780, 600], [820, 1180], [844, 390], [932, 430], [960, 540], [1000, 561], [1000, 700],
  [1024, 768], [1080, 810], [1093, 520], [1133, 744], [1180, 820], [1280, 600], [1280, 720], [1366, 540], [1366, 650],
  [1440, 580], [1440, 900], [1800, 600], [1920, 1080], [2560, 1300],
];

async function first(browser) {
  for (const lang of LANGUAGES)
    for (const [width, height] of SCREENS)
      for (const scheme of ['light', 'dark']) {
        await browser.size(width, height, scheme);
        await browser.go(pageIn(lang), 300);
        await firstScreen(browser, `${width}x${height} ${scheme}${say(lang)}`);
      }
}

async function firstScreen({ is, audit, inPage }, screen) {
  await audit(`${screen}: easy to read and to hit`);

  const figures = await inPage(roomAroundFigures);
  const free = ({ below, left, right }) => below > 1 && left > -3 && right > -3;
  is(`${screen}: no figure touches a button or is cut off`, figures.length === 4 && figures.every(free), figures);

  const seen = await inPage(whatIsOnTheScreen);
  const standsFree = seen.besideTitle > 2 && seen.aboveHat >= 0 && Math.abs(seen.belowFeet) < 4;
  is(
    `${screen}: everything is on the first screen`,
    !seen.belowTheScreen.length && !seen.outsideTheTile.length && standsFree,
    seen,
  );

  const tiles = await inPage(measureTiles);
  is(
    `${screen}: one description each, level buttons, a real picture`,
    tiles.every((tile) => tile.descriptions === 1 && tile.picture >= 38) && buttonsAreLevel(tiles),
    tiles,
  );
}

// For every tile: how far its figures are below the button and from the sides
function roomAroundFigures() {
  return [...document.querySelectorAll('.way')].map((tile) => {
    const button = box(tile.querySelector('.button'));
    const figures = [...tile.querySelectorAll('.w, .sway, .moon')].map(box);
    const belowButton = figures.filter((figure) => figure.left < button.right && figure.right > button.left);
    return {
      tile: tile.className,
      below: Math.round(Math.min(...belowButton.map((figure) => figure.top), 9999) - button.bottom),
      left: Math.round(Math.min(...figures.map((figure) => figure.left)) - box(tile).left),
      right: Math.round(box(tile).right - Math.max(...figures.map((figure) => figure.right))),
    };
  });
}

function whatIsOnTheScreen() {
  const all = (selector) => [...document.querySelectorAll(selector)];
  const title = document.querySelector('h1');
  const rattle = box(document.querySelector('.host .ra'));
  const sky = box(document.querySelector('.sky'));
  const beside = document.dir === 'rtl' ? textBox(title).left - rattle.right : rattle.left - textBox(title).right;
  const isOutside = (element) => {
    const words = textBox(element);
    const tile = box(element.closest('.way'));
    if (!words.width) return false; // not shown
    const [start, end] = document.dir === 'rtl' ? [5, 0] : [0, 5];
    return words.right > tile.right - end || words.left < tile.left + start || words.bottom > tile.bottom;
  };
  return {
    belowTheScreen: all('.way h2, .way .button, .ground p')
      .filter((element) => box(element).bottom > innerHeight)
      .map((element) => element.textContent),
    outsideTheTile: all('.way h2, .way p, .way .button')
      .filter(isOutside)
      .map((element) => element.textContent),
    besideTitle: Math.round(beside),
    aboveHat: Math.round(rattle.top - sky.top),
    belowFeet: Math.round(sky.bottom - rattle.bottom),
  };
}

function measureTiles() {
  return [...document.querySelectorAll('.way')].map((tile) => {
    const descriptions = [...tile.querySelectorAll('p')].filter((p) => p.getClientRects().length);
    const room = box(tile);
    const isTooWide = (element) => {
      const words = textBox(element);
      return words.width && (document.dir === 'rtl' ? words.left < room.left + 4 : words.right > room.right - 4);
    };
    return {
      top: Math.round(room.top),
      button: Math.round(box(tile.querySelector('.button')).top),
      buttonIsOnScreen: box(tile.querySelector('.button')).bottom <= innerHeight,
      descriptions: descriptions.length,
      lines: descriptions.map((p) => Math.round(p.offsetHeight / parseFloat(getComputedStyle(p).lineHeight))),
      picture: Math.round(box(tile.querySelector('.scene')).height),
      tooWide: [...tile.querySelectorAll('h2, p, .button')].some(isTooWide),
    };
  });
}

// In tiles next to each other the buttons are at the same height
const buttonsAreLevel = (tiles) =>
  tiles.every((a) => tiles.every((b) => a.top !== b.top || Math.abs(a.button - b.button) < 2));

const HEIGHTS = [360, 390, 430, 480, 520, 560, 561, 580, 600, 620, 621, 640, 664, 700, 740, 800, 844, 900, 1000, 1180];

// The layout is only CSS, so one visit is enough for all window sizes
async function everyWindow({ is, cdp, inPage }, name, { smallestPicture, mayBeCut }) {
  for (let width = 320; width <= 2000; width += 20)
    for (const height of HEIGHTS) {
      if ((width < 560 && height < 560) || (width > 1400 && height < 520)) continue;
      await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
      const tiles = await inPage(measureTiles);
      const { belowTheEdge, besideTitle, tooWide } = await inPage(measureWindow);
      const good =
        belowTheEdge <= mayBeCut(width, height) &&
        besideTitle >= 2 &&
        tooWide <= 0 &&
        buttonsAreLevel(tiles) &&
        tiles.every((tile) => tile.descriptions === 1 && tile.picture >= smallestPicture && !tile.tooWide) &&
        (height <= 575 || tiles.every((tile) => tile.buttonIsOnScreen));
      is(`${name} ${width}x${height}`, good, { belowTheEdge, besideTitle, tooWide, tiles });
    }
}

function measureWindow() {
  const title = textBox(document.querySelector('h1'));
  const rattle = box(document.querySelector('.host .ra'));
  return {
    belowTheEdge: Math.round(box(document.querySelector('.first')).bottom - innerHeight),
    besideTitle: Math.round(document.dir === 'rtl' ? title.left - rattle.right : rattle.left - title.right),
    tooWide: document.documentElement.scrollWidth - innerWidth,
  };
}

// How far the pictures at the bottom may reach below the edge of a small screen, in px. Longer words need a bit more.
const isSmall = (width, height) => width < 360 || (height < 621 && width < 600);

async function windows(browser) {
  for (const lang of LANGUAGES) {
    await browser.size(1000, 700);
    await browser.go(pageIn(lang), 900);
    const more = lang === 'en' ? 0 : 20;
    const mayBeCut = (width, height) => (isSmall(width, height) ? (height < 600 ? 60 : 12) : 8) + more;
    await everyWindow(browser, `window${say(lang)}`, { smallestPicture: 38, mayBeCut });
  }
}

// A browser from before 2023: without container queries, the rules in "@supports not" are the ones that count
async function old(browser) {
  const { cdp, go, is, run, site, size, wait } = browser;
  for (const lang of LANGUAGES) {
    await size(1000, 700);
    await go(pageIn(lang));
    const page = await run(`fetch(location.href).then((answer) => answer.text())`);
    const html = page
      .replace(/^@container[^{]*\{[\s\S]*?^\}\n/gm, '')
      .replace('container-type: size;', '')
      .replace('@supports (container-type: size)', '@supports (color: not-a-colour)')
      .replace('@supports not (container-type: size)', '@supports (color: red)')
      .replace(/^ *font-size: clamp\([^;]*cq[^;]*\);\n/gm, '');
    is('the page has no container queries any more', !html.includes('@container') && html.length < page.length);
    await go(new URL('/blank', site).href);
    const { frameTree } = await cdp('Page.getFrameTree');
    await cdp('Page.setDocumentContent', { frameId: frameTree.frame.id, html });
    await wait(900);
    const more = lang === 'en' ? 0 : 20;
    const mayBeCut = (width, height) => (isSmall(width, height) ? 60 : 8) + more;
    await everyWindow(browser, `old browser${say(lang)}`, { smallestPicture: 30, mayBeCut });
  }
}

const CODE = `pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}
`;
// prettier-ignore
const INTRODUCTION_SCREENS = [
  [320, 568], [360, 640], [375, 812], [521, 900], [620, 900], [768, 1024], [999, 700], [1000, 700], [1015, 700],
  [1100, 800], [1320, 800], [1366, 768], [1700, 900], [2560, 1300],
];

async function introduction({ is, go, layoutReady, size, tap, click, key, run, cdp, audit, inPage }) {
  for (const lang of LANGUAGES)
    for (const [width, height] of INTRODUCTION_SCREENS) {
      const screen = `introduction ${width}x${height}${say(lang)}`;
      const press = width < 900 ? tap : click;
      await size(width, height);
      await go(pageIn(lang), 300);
      await layoutReady();
      const before = await inPage(readExample);
      await press('.try button');
      const broken = await inPage(readExample);
      await audit(`${screen}: the broken example is easy to read`);
      await press('.try button');
      const after = await inPage(readExample);

      is(
        `${screen}: right at first`,
        before.code === CODE &&
          before.lines === 5 &&
          before.figureIsFree &&
          (lang === 'en' ? before.says.startsWith('✓ Proved') : before.says.includes('✓')),
        before,
      );
      is(
        `${screen}: broken`,
        broken.code.includes('if x < y { x } else { y }') &&
          (lang === 'en' ? broken.says.startsWith('✗') : broken.says.includes('✗')) &&
          (lang === 'en' ? broken.button === 'Repair the code' : broken.button !== before.button) &&
          broken.eyes === 'wide' &&
          (lang !== 'en' || broken.height === before.height),
        [before.height, broken],
      );
      is(`${screen}: repaired`, JSON.stringify(after) === JSON.stringify(before), after);
    }

  await size(1360, 850);
  await go('index.html');
  await key('Tab');
  is('the language picker comes first', await run(`document.activeElement.matches('.picker summary')`));
  await key('Enter');
  await key('Tab');
  is('the language links work with the keyboard', await run(`document.activeElement.matches('.choices a[hreflang]')`));
  await key('Escape');
  is(
    'Escape closes the picker and restores focus',
    await run(`!document.querySelector('.picker').open && document.activeElement.matches('.picker summary')`),
  );
  await key('Tab');
  is(
    'the next link goes to the project',
    await run(`document.activeElement.href === 'https://github.com/HiradEmami/rattlify'`),
  );
  // Four new stops before the pictures: the news disclosure, pause, previous and next.
  await key('Tab');
  is('search follows GitHub', await run("document.activeElement.matches('.shortcuts .find-site')"));
  for (let i = 0; i < 12 && !(await run(`document.activeElement.matches('.try button')`)); i++) await key('Tab');
  await key('Enter');
  is('introduction with the keyboard', (await inPage(readExample)).says.startsWith('✗'));

  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('index.html');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  const withoutScript = await inPage(() => ({
    button: document.querySelector('.try button').getClientRects().length,
    links: document.querySelectorAll('.way a').length,
  }));
  is('without JavaScript there is no dead button', !withoutScript.button && withoutScript.links === 4, withoutScript);
  await audit('without JavaScript: easy to read and to hit');
}

function readExample() {
  const example = document.querySelector('.try');
  const rattle = box(example.querySelector('.guide .ra'));
  const words = [...document.querySelectorAll('.more h2, .intro li')].flatMap((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return [...range.getClientRects()];
  });
  const touches = (word) =>
    word.left < rattle.right &&
    word.right > rattle.left &&
    word.top < rattle.bottom - 2 &&
    word.bottom > rattle.top + 6;
  return {
    code: example.querySelector('code').textContent,
    says: example.querySelector('[role=status]').textContent,
    button: example.querySelector('button').textContent,
    eyes: example.querySelector('.w').dataset.eye,
    figureIsFree: !words.some(touches),
    height: Math.round(box(example).height),
    lines: [...example.querySelectorAll('.cl')].filter((line) => line.getClientRects().length).length,
  };
}

async function projects({ is, size, go, run, key, inPage, audit, cdp }) {
  const repos = [
    'rattle-foundation/rattle',
    'rattlebell/rattlebell',
    'ohernandezdev/rattlekit',
    'fkodom/rattlings',
    'lhassa8/rattleview',
    'rattlelang/awesome-rattle',
  ];
  for (const lang of LANGUAGES) {
    await size(1366, 768);
    await go(pageIn(lang) + '#projects', 150);
    const links = await inPage(() =>
      [...document.querySelectorAll('#projects a')].filter((a) => a.innerText.trim()).map((a) => a.href),
    );
    is(
      `project links in ${lang}`,
      links.length === repos.length && repos.every((repo) => links.includes('https://github.com/' + repo)),
      links,
    );
    for (const width of [1366, 768, 320]) {
      await size(width, 768, width === 768 ? 'dark' : 'light');
      await audit(`project links in ${lang} at ${width}px`);
    }
  }
  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('index.html#projects');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  await run("document.querySelector('#projects a').focus()");
  for (const repo of repos) {
    is(
      `keyboard reaches ${repo} without JavaScript`,
      (await run('document.activeElement.href')) === 'https://github.com/' + repo,
    );
    await key('Tab');
  }
}

async function christmas(browser) {
  const { is, go, size, setDate, run, click, key, cdp, inPage } = browser;
  const isOn = (seen) => seen.button && seen.snows && seen.festive > 20 && !seen.usual;
  const isOff = (seen) => !seen.snows && !seen.festive && seen.usual > 2 && !seen.moving;
  const isOrdinary = (seen) => isOff(seen) && !seen.button;
  const look = () => inPage(readDecorations);

  await size(1360, 850);
  const DAYS = {
    '2026-11-30': isOrdinary,
    '2026-12-01': isOn,
    '2026-12-31': isOn,
    '2027-01-06': isOn,
    '2027-01-07': isOrdinary,
  };
  for (const [day, isRight] of Object.entries(DAYS)) {
    await setDate(day);
    await go('index.html');
    const seen = await look();
    is(`Christmas on ${day}`, isRight(seen), seen);
  }

  await setDate('2026-12-24');
  await go('index.html');
  let seen = await look();
  is('the snow falls and the button is pressed', seen.moving > 6 && seen.pressed === 'true', seen);
  await click('.tree');
  seen = await look();
  is('the tree takes it all off', isOff(seen) && seen.button && seen.pressed === 'false', seen);
  for (const lang of LANGUAGES) {
    await go(pageIn(lang));
    seen = await look();
    is(`it stays off${say(lang)}`, isOff(seen) && seen.button && seen.pressed === 'false' && seen.name, seen);
  }
  await go('index.html');
  await run(`document.querySelector('.tree').focus()`);
  await key('Enter');
  seen = await look();
  is('the keyboard puts it back', isOn(seen) && seen.pressed === 'true', seen);
  await go('index.html');
  is('and it stays', isOn(await look()));
  await setDate('2027-01-07');
  await go('index.html');
  is('but not after Christmas', isOrdinary(await look()));

  await setDate('2026-12-24');
  await run('localStorage.clear()');
  const source = `Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })`;
  const { identifier } = await cdp('Page.addScriptToEvaluateOnNewDocument', { source });
  await go('index.html');
  is('without storage it is on', isOn(await look()));
  await click('.tree');
  is('and the tree still works', isOff(await look()));
  await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier });

  await size(1360, 850, 'light', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await go('index.html');
  seen = await look();
  is('nothing moves for people who asked for that', isOn(seen) && !seen.moving, seen);

  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('index.html');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  is('without JavaScript it is an ordinary day', isOrdinary(await look()));

  // The layout is only CSS, so one visit is enough for all screens. Without motion, because the audit takes the flakes
  // that drift out of the sky for text that is cut off.
  const still = [{ name: 'prefers-reduced-motion', value: 'reduce' }];
  for (const lang of LANGUAGES) {
    await go(pageIn(lang));
    for (const [width, height] of SCREENS)
      for (const scheme of ['light', 'dark']) {
        const screen = `Christmas ${width}x${height} ${scheme}${say(lang)}`;
        await size(width, height, scheme, still);
        await firstScreen(browser, screen);
        const row = await inPage(measureShortcuts);
        is(`${screen}: four buttons in a row that touch nothing`, row.buttons === 4 && !row.problems.length, row);
      }
  }
}

function readDecorations() {
  const shown = (selector) =>
    [...document.querySelectorAll(selector)].filter((element) => element.getClientRects().length).length;
  const tree = document.querySelector('.tree');
  return {
    button: shown('.tree') === 1,
    pressed: tree.getAttribute('aria-pressed'),
    name: tree.getAttribute('aria-label'),
    festive: shown('.festive'),
    usual: shown('.usual'),
    snows: ['.sky', '.way'].every((sel) => getComputedStyle(document.querySelector(sel), '::after').content === '""'),
    moving: document.getAnimations().filter((animation) => /^(snow|twinkle)$/.test(animation.animationName)).length,
  };
}

function measureShortcuts() {
  const shown = [...document.querySelectorAll('.shortcuts > *')].filter((button) => button.getClientRects().length);
  const buttons = shown.map(box);
  const rattle = box(document.querySelector('.host .ra'));
  const touch = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const problems = buttons.flatMap((button, i) => [
    ...(button.left < 0 || button.right > innerWidth || button.top < 0 ? [`${i} is cut off`] : []),
    ...(Math.abs(button.top - buttons[0].top) > 2 ? [`${i} is not in the row`] : []),
    ...(buttons.some((other, j) => j > i && touch(button, other)) ? [`${i} touches the next one`] : []),
    ...(shown[i].scrollWidth > shown[i].clientWidth + 1 ? [`${i} is too narrow for its words`] : []),
    ...(touch(button, rattle) ? [`${i} touches Rattle`] : []),
  ]);
  return { buttons: buttons.length, problems };
}

const PARTS = { tiles, first, windows, old, introduction, projects, christmas };
const part = process.argv[2];
if (part && !(part in PARTS)) throw new Error(`There is no part ${part}, only ${Object.keys(PARTS).join(', ')}`);

await test(part ? `start ${part}` : 'start', async (browser) => {
  await browser.cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
  // Runs a function of this file in the page. It may use box() and textBox(), and nothing else from here.
  const inPage = (f, ...values) =>
    browser.run(`(() => { ${box} ${textBox} return (${f})(...${JSON.stringify(values)}); })()`);
  // The page looks different at Christmas, so every part starts on the same ordinary day
  let date;
  const setDate = async (day) => {
    if (date) await browser.cdp('Page.removeScriptToEvaluateOnNewDocument', date);
    const source = `Date = class extends Date { constructor(...given) { super(...(given.length ? given : ['${day}T12:00'])); } }`;
    const { identifier } = await browser.cdp('Page.addScriptToEvaluateOnNewDocument', { source });
    date = { identifier };
  };
  for (const name of part ? [part] : Object.keys(PARTS)) {
    await setDate('2026-06-15');
    await PARTS[name]({ ...browser, inPage, setDate });
  }
});

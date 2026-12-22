// The part “sizes” of game.mjs: every moment of the game in sixteen sizes of screen, in every language.
// Nothing covers anything else, nothing is cut off, and the road stays free.

const SIZES = [
  [320, 568],
  [360, 640],
  [375, 667],
  [390, 844],
  [430, 932],
  [568, 320],
  [667, 375],
  [932, 430],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [844, 600],
  [720, 500],
];

export async function sizes(t) {
  for (const lang of t.langs) await sizesIn(lang, t);
}

async function sizesIn(lang, { is, openGame, inPage, size, wait, run }) {
  await openGame({ lang });
  const scenes = Object.entries(SCENES).map(([name, scene]) => `${JSON.stringify(name)}: ${scene}`);
  await run(`window.SCENES = { ${scenes.join(', ')} }; window.findMistakes = ${findMistakes}; undefined`);
  for (const [width, height] of SIZES) {
    await size(width, height);
    await wait(150);
    for (const name of Object.keys(SCENES)) {
      const found = await inPage((name) => {
        SCENES[name]();
        fitPage();
        draw();
        // Every movement jumps to its end, and those without an end to their beginning
        for (const animation of document.getAnimations()) {
          if (animation.effect.getComputedTiming().endTime < 1e6) animation.finish();
          else animation.cancel();
        }
        return findMistakes();
      }, name);
      is(`${lang}, ${width} x ${height}, ${name}`, !found.length, found);
    }
  }
}

// Every moment of the game that looks different, one after the other. They run in the page.
export const SCENES = {
  title: () => showTitle(),
  'title, played before': () => {
    Object.assign(saved, { big: true, best: 12345 });
    showTitle();
  },
  sign: () => {
    beginWave(0);
    openCard('sign');
  },
  'sign with a list': () => {
    beginWave(4);
    openCard('sign');
  },
  'wave 1': () => {
    beginWave(0);
    letPlay(4);
    say(T.say.tooMany.tap, 99);
  },
  'wave 3': () => {
    beginWave(2);
    letPlay(5);
    Object.assign(game, { score: 18250, combo: 24 });
    showNumbers();
    say(T.say.unchecked(T.rules.not.no(0)), 99);
  },
  'wave 5': () => {
    beginWave(4);
    letPlay(5);
    Object.assign(game, { proofParts: PROOF.parts, proved: false });
    showNumbers();
    say(T.say.boxesFell(2), 99);
  },
  proved: () => {
    Object.assign(game, { proofParts: PROOF.parts, proved: false });
    prove();
    say(T.say.proved, 99);
  },
  'big stampede': () => {
    beginWave(5);
    pressButton('startBig');
    letPlay(4);
  },
  'big stampede, stopped': () => letPlay(9, 'good', () => game.big.phase === 'stop'),
  'it does not build': () => prove(),
  'it builds': () => pressButton('check'),
  'the last card': () => {
    Object.assign(game, { watched: 101, missed: 3, score: 18250 });
    openCard('end');
  },
  'two signs to choose from': () => {
    game.round = 1;
    openCard('pick');
  },
  'sign with two limits': () => {
    game.rule = makeRule('between', 10, 40);
    openCard('sign');
  },
  'wave with sums': () => {
    const level = { rule: ['sum'], need: 10, seconds: [5, 5], rate: [1, 1], badShare: 0.4, kinds: {} };
    beginRound(2, level);
    letPlay(5);
    say(T.say.sorry('200 + 55', T.rules.sum.yes(200, 55, 255)), 99);
  },
  lost: () => {
    game.lostBy = { why: T.rules.sum.no(200, 56, 256), label: ['200 +', '56'], wrongTap: false };
    game.newBest = true;
    openCard('lost');
  },
  pause: () => {
    setMode('wave');
    openCard('pause');
  },
};

// Runs in the page and gives back a list of everything that looks wrong
function findMistakes() {
  const found = [];
  const width = document.documentElement.clientWidth;
  const boxOf = (element) => element.getBoundingClientRect();
  const isSeen = (element) => {
    const box = boxOf(element);
    return box.width && box.height && getComputedStyle(element).visibility !== 'hidden';
  };
  const isInside = (box) => box.left >= -1 && box.right <= width + 1 && box.top >= -1 && box.bottom <= innerHeight + 1;
  const doMeet = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
  const card = $('#card');
  const isCardOpen = !card.hidden;

  // Nothing is outside, and nothing lies on something else. Two exceptions: the title is turned a little, the
  // small label at the bridge may lie behind Ra and her bubble.
  const PARTS = ['#pause', '#planks', '.points', '#mute', '#home', '#sign', '#prove', '#say', '#title h1', '#title p'];
  PARTS.push('#title .big', '#title .switch', '#straight', '#best', '#foot a', '#foot a+a', '#languages', '#steps');
  const atBridge = ['#steps', '#prove', '#say'];
  const parts = PARTS.map((name) => ({ name, element: $(name) })).filter(
    ({ element }) => element && !element.hidden && isSeen(element) && element.innerHTML,
  );
  for (const one of isCardOpen ? [] : parts) {
    if (one.name !== '#title h1' && !isInside(boxOf(one.element))) found.push(`${one.name} is outside`);
    for (const other of parts) {
      const both = [one.name, other.name];
      if (one.name >= other.name || both.includes('#title h1')) continue;
      if (both.every((name) => atBridge.includes(name))) continue;
      if (doMeet(boxOf(one.element), boxOf(other.element))) found.push(`${one.name} meets ${other.name}`);
    }
  }

  // Buttons are large enough for a finger
  for (const button of document.querySelectorAll('button,a')) {
    if (!isSeen(button) || isCardOpen !== Boolean(button.closest('#card'))) continue;
    const { width, height } = boxOf(button);
    if (Math.min(width, height) < 43.5) found.push(`too small: ${button.dataset.act || button.textContent}`);
  }

  // Nothing is cut off
  for (const box of document.querySelectorAll('.code,.code code,.sheet,#sign,.signs button,.bib')) {
    if (!isSeen(box) || box.scrollWidth <= box.clientWidth + 1) continue;
    found.push(`cut off: ${box.className} ${box.textContent.slice(0, 30)}`);
  }
  if (document.documentElement.scrollWidth > width) found.push('the page is too wide');

  if (isCardOpen) {
    const sheet = $('.sheet');
    if (boxOf(sheet).left < 8 || boxOf(sheet).right > width - 8) found.push('the card is too wide');
    card.scrollTop = 1e5;
    const lastButton = [...sheet.querySelectorAll('button,a')].pop();
    if (!isInside(boxOf(lastButton))) found.push('the last button can’t be reached');
    card.scrollTop = 0;
    if (boxOf(sheet).top < 0) found.push('the card starts above the screen');
  } else if (game.mode === 'wave') {
    found.push(...findRoadBlocks());
  }
  return found;

  // The sign, Ra and her bubble leave the road free
  function findRoadBlocks() {
    const blocks = [];
    const sign = boxOf($('#sign'));
    const ra = boxOf($('#prove'));
    const bubble = boxOf($('#say'));
    const roadLeft = (progress) => view.middle - view.roadWidth * depth(progress) * 0.5;
    if ($('#say').hidden) blocks.push('there is no bubble to look at');
    if (view.bridge - view.horizon < (view.low ? 150 : 165)) blocks.push('the road is short');
    if (view.low) {
      if (sign.right > roadLeft(0.2)) blocks.push('the sign covers the lanes');
      if (bubble.right > roadLeft(0.75)) blocks.push('the bubble covers the lanes');
      return blocks;
    }
    if (sign.bottom > view.horizon - 6) blocks.push('the sign hides the road');
    if (root.classList.contains('side')) {
      const isLeft = fromRightToLeft; // of the road, like everything that Ra does
      const free = isLeft ? roadLeft(1) - bubble.right : bubble.left - (view.middle + view.roadWidth * 0.5);
      if (free < 0) blocks.push('the bubble covers the lanes');
    } else {
      if (ra.top < view.bridge - view.runnerSize * 0.9) blocks.push('Ra stands on the road');
      if (bubble.top < view.bridge - 10) blocks.push('the bubble hides the road');
    }
    return blocks;
  }
}

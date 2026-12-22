// The buttons, the taps, the keys, and the clock that keeps everything going.

/* ---------- buttons ---------- */
// What happens when somebody presses the button with this data-act
const ACTIONS = {
  play: startGame,
  straight() {
    game.watched = 0;
    game.missed = 0;
    startEndless(0);
  },
  go: startWave,
  startBig() {
    closeCard();
    startBig();
  },
  check() {
    SOUND.mend();
    openCard('builds');
  },
  openRoad,
  keepGoing: () => startEndless(game.score),
  pick0: () => chooseSign(game.offers[0]),
  pick1: () => chooseSign(game.offers[1]),
  again: tryAgain,
  title: showTitle,
  prove,
  pause: pauseGame,
  goOn: continueGame,
  slow(pressed) {
    saved.slow = !saved.slow;
    keep();
    pressed.setAttribute('aria-pressed', saved.slow);
  },
  mute() {
    saved.mute = !saved.mute;
    keep();
    startAudio();
    showSound();
  },
  copy: copyResult,
};

function pauseGame() {
  if (game.mode === 'wave' || game.mode === 'big') openCard('pause');
}
function continueGame() {
  if (audio) startAudio();
  closeCard();
  setMode(modeBehindPause);
  showNumbers();
}

function showSound() {
  for (const one of document.querySelectorAll('[data-act=mute]')) one.setAttribute('aria-pressed', !saved.mute);
}

async function copyResult(pressed) {
  const { watched, missed, round, score, lostBy } = game;
  let result = T.copy.won(watched, missed);
  if (game.card === 'lost') {
    result = T.copy.lost(grouped(score), round, leftToRight(lostBy.label.join(' ')));
  }
  result = withFormulas(result);
  const isOnline = location.protocol.startsWith('http');
  if (isOnline) result += ` ${location.href.split(/[?#]/)[0]}`;
  try {
    await navigator.clipboard.writeText(result);
    pressed.textContent = T.copy.done;
  } catch {
    pressed.textContent = T.copy.failed;
  }
}

// A card can open or close just when somebody taps on the road. Then the tap must not press the button that has
// come under the finger. event.detail is 0 when a button is pressed with a key.
const TOO_SOON = 400; // milliseconds
function isTooSoon(element, event) {
  const sinceOpened = performance.now() - openedAt;
  const sinceClosed = performance.now() - closedAt;
  return (sinceOpened < TOO_SOON && element.closest('#card')) || (sinceClosed < TOO_SOON && event.detail);
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && isTooSoon(link, event)) event.preventDefault();

  const pressed = event.target.closest('[data-act]');
  if (!pressed || isTooSoon(pressed, event)) return;
  const byFinger = event.detail > 0;
  if (pressed.id === 'prove' && byFinger) return; // pointerdown has done it already
  game.withKeys = !byFinger;
  if (byFinger && pressed.closest('#bar')) pressed.blur(); // so that the space bar doesn't press it again
  ACTIONS[pressed.dataset.act](pressed);
});

/* ---------- taps ---------- */
// pointerdown comes at once, while a click comes only when the finger goes up again
$('#prove').addEventListener('pointerdown', (event) => {
  event.preventDefault();
  if (performance.now() - closedAt > TOO_SOON) prove();
});
canvas.addEventListener('pointerdown', (event) => {
  if (event.button) return;
  event.preventDefault();
  game.withKeys = false;
  if (audio) startAudio();
  const { left, top } = canvas.getBoundingClientRect();
  tapAt(event.clientX - left, event.clientY - top);
});
for (const type of ['touchstart', 'contextmenu', 'dblclick']) {
  canvas.addEventListener(type, (event) => event.preventDefault(), { passive: false });
}

/* ---------- keys ---------- */
const LANE_KEYS = { ArrowLeft: -1, ArrowDown: 0, ArrowUp: 0, ArrowRight: 1, 1: -1, 2: 0, 3: 1 };
const PAUSE_KEYS = ['p', 'P', 'Escape'];

addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const { key, repeat } = event;
  const focused = event.target.closest?.('button,a');
  game.withKeys = true;

  // A key that is held down does nothing more
  if (repeat && [' ', 'Enter', ...PAUSE_KEYS].includes(key)) return event.preventDefault();

  if (PAUSE_KEYS.includes(key)) {
    if (game.mode === 'pause') continueGame();
    else pauseGame();
  } else if (game.mode === 'wave' || game.mode === 'big') {
    if (key in LANE_KEYS) {
      event.preventDefault();
      if (!repeat) pressLane(LANE_KEYS[key]);
    } else if (key === ' ' && (!focused || focused.id === 'prove')) {
      event.preventDefault();
      prove();
    }
  } else if (game.mode === 'card' || game.mode === 'pause') {
    // Enter and space press the first button, also if it isn't in focus
    const isReady = performance.now() - openedAt > TOO_SOON;
    if ([' ', 'Enter'].includes(key) && !focused && isReady) {
      event.preventDefault();
      $('#card button').click();
    }
  }
});

/* ---------- when somebody looks away ---------- */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pauseGame();
    audio?.suspend();
  } else {
    audio?.resume();
  }
});
addEventListener('blur', () => {
  if (!navigator.webdriver) pauseGame();
});

/* ---------- the clock ---------- */
// The browser calls this before it draws the next picture, usually 60 times in a second.
let lastFrame = 0;
let isFrozen = false; // the tests stop the clock and call step() themselves

function frame(now) {
  requestAnimationFrame(frame);
  // After a long break, such as another tab, the game goes on where it was
  const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
  lastFrame = now;
  if (isFrozen) return;
  if (game.mode !== 'pause') step(dt);
  hideOldWords();
  draw();
}

/* ---------- here it starts ---------- */
addEventListener('resize', fitPage);
showSound();
showTitle();
requestAnimationFrame(frame);

// A canvas doesn't load fonts by itself, and a font only brings the letters that somebody asks for
const wordsOnCanvas = [
  ...Object.values(T.pops).map((text) => words(text, 1, 1)),
  ...Object.values(T.rules).map((rule) => words(rule.road, 1, 1)),
].join('');
document.fonts?.load(numberFont(20), '0123');
document.fonts?.load(titleFont(20), `0123${wordsOnCanvas}`);
document.fonts?.load(codeFont(16), '0123');
document.fonts?.addEventListener('loadingdone', () => {
  for (const runner of game.runners) runner.measured = null;
  fitPage();
});

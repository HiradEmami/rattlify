// Phones: a flick that runs out close to the beginning of a part of the page glides the last bit, so that the part
// fills the screen. Who drags the page slowly, to read, is left alone.
const isPhone = matchMedia('(max-width:640px),(max-width:1099px) and (max-height:520px)');
const root = document.documentElement;

// reach: the furthest it may carry you, in screens
const parts = [
  { element: $('.hero'), reach: 0.3 },
  ...$$('main>section:not(#bridge)').map((element) => ({ element, reach: 0.36 })),
  { element: $('#sky'), reach: 0.16, onlyDown: true },
  { element: $('footer'), reach: 0.2 },
];

let fingerDown = false;
let byFinger = false; // the page moves because of a finger, and not because of a wheel or a key
let startY = 0; // where the page was when the finger came
let releaseY = 0; // and when it left
let lastY = 0;
let lastTime = 0;
let landTimer = 0;
let landingFrame = 0; // not 0 while the page glides by itself
let caughtAt = -1e9; // when a finger stopped the gliding

const lowestY = () => root.scrollHeight - innerHeight;
const topOf = (element) => Math.min(element.getBoundingClientRect().top + scrollY, lowestY());

function stopLanding() {
  cancelAnimationFrame(landingFrame);
  landingFrame = 0;
  clearTimeout(landTimer);
}
function landSoon() {
  clearTimeout(landTimer);
  landTimer = setTimeout(land, 110);
}

// Looks for a part close by, the way the finger went, and glides there. pace: how fast the page still moves, in pixels
// per second, or 0 if it has come to rest
function land(pace = 0) {
  const zoomed = (window.visualViewport?.scale || 1) > 1.02;
  if (!byFinger || fingerDown || landingFrame || still || !isPhone.matches || zoomed) return;
  if (!pace) {
    clearTimeout(landTimer);
    byFinger = false;
  }

  const y = scrollY;
  const moved = y - startY;
  const way = Math.sign(moved);
  const rolled = Math.abs(y - releaseY); // how far the page went on without the finger
  const flicked = rolled > 12;
  if (Math.abs(moved) < 24 || y <= 0 || y >= lowestY() - 2) return;

  let nearest = null;
  let shortest = 1e9;
  for (const { element, reach, onlyDown } of parts) {
    if (onlyDown && !(flicked && way > 0)) continue;
    const left = (topOf(element) - y) * way;
    // never much further than the flick itself rolled
    const ahead = left > 1 && left < Math.max(48, Math.min(innerHeight * reach, rolled * 1.2));
    const justPassed = flicked && way > 0 && left < -1 && left > -14;
    if ((ahead || justPassed) && Math.abs(left) < shortest) {
      shortest = Math.abs(left);
      nearest = element;
    }
  }
  if (!nearest) return;
  clearTimeout(landTimer);
  byFinger = false;
  landOn(nearest, pace);
}

function landOn(element, pace) {
  let y = scrollY;
  const width = innerWidth;
  const begin = performance.now();
  let before = begin;
  const arriveThere = () => {
    scrollTo(0, topOf(element));
    landingFrame = 0;
  };
  const move = (now) => {
    const passed = Math.min(0.034, Math.max(0.001, (now - before) / 1000));
    before = now;
    if (innerWidth !== width) {
      arriveThere(); // the phone was turned
      return;
    }
    const goal = topOf(element);
    const pull = 90 * Math.min(1, (now - begin) / 240);
    for (let i = 0; i < 4; i++) {
      pace += ((pull * (goal - y) - 19 * pace) * passed) / 4;
      y += (pace * passed) / 4;
    }
    if (Math.abs(goal - y) < 0.6 && Math.abs(pace) < 12) {
      arriveThere();
      return;
    }
    scrollTo(0, y);
    landingFrame = requestAnimationFrame(move);
  };
  landingFrame = requestAnimationFrame(move);
}

// A touch that stops the gliding only stops it. It doesn't press what is under the finger.
addEventListener(
  'pointerdown',
  (event) => {
    if (!landingFrame) return;
    caughtAt = performance.now();
    event.stopPropagation();
  },
  true,
);
addEventListener(
  'click',
  (event) => {
    if (!event.detail || performance.now() - caughtAt >= 700) return;
    event.stopPropagation();
    event.preventDefault();
  },
  true,
);

const early = { passive: true, capture: true };
addEventListener(
  'touchstart',
  () => {
    stopLanding();
    if (!fingerDown) startY = scrollY;
    fingerDown = true;
    byFinger = true;
  },
  early,
);
function fingerUp(event) {
  fingerDown = event.touches.length > 0;
  if (fingerDown) return;
  releaseY = scrollY;
  lastY = scrollY;
  lastTime = performance.now();
  landSoon();
}
addEventListener('touchend', fingerUp, early);
addEventListener('touchcancel', fingerUp, early);

// When a flick is running out, take over while the page still moves
addEventListener(
  'scroll',
  () => {
    if (landingFrame || fingerDown || !byFinger) return;
    landSoon();
    const now = performance.now();
    if (now - lastTime < 40) return;
    const pace = ((scrollY - lastY) / (now - lastTime)) * 1000;
    lastY = scrollY;
    lastTime = now;
    if (Math.abs(pace) < 170 && Math.abs(scrollY - releaseY) > 40) land(pace);
  },
  { passive: true },
);
document.addEventListener('scrollend', () => {
  if (!landingFrame && !fingerDown) land();
});
for (const type of ['wheel', 'keydown', 'mousedown']) {
  addEventListener(
    type,
    () => {
      stopLanding();
      byFinger = false;
    },
    early,
  );
}

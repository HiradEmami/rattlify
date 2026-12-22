// The sky with 65,536 stars, one for each pair of numbers from 0 and 0 to 255 and 255. One of them is the bug.
// Star number i stands for the pair x = i / 256 (whole part) and y = i % 256.
const STARS = 65536;
const sky = $('#sky');
const canvas = $('#cv');
const pen = canvas.getContext('2d');
const testOne = $('#t1');
const testHundred = $('#t100');
const proveButton = $('#prove');
const againButton = $('#again');

const pairOf = (star) => [star >> 8, star & 255];

// Numbers that look random, but are the same on every visit
const brightness = new Float32Array(STARS); // up to 1. One star in 77 is a bright one
const spots = new Uint8Array(STARS); // each star has a field of 3 by 3 pixels and lights up one of them
for (let i = 0; i < STARS; i++) {
  let hash = Math.imul(i ^ (i >>> 7), 2654435761) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 15), 2246822519) >>> 0;
  hash = (hash ^ (hash >>> 13)) >>> 0;
  const random = hash / 4294967296;
  if (random > 0.987) brightness[i] = 1;
  else if (random > 0.86) brightness[i] = 0.5 + random * 0.2;
  else brightness[i] = 0.1 + random * random * 0.45;
  spots[i] = (Math.imul(i + 77, 2246822519) >>> 13) % 9;
}

const tested = new Uint8Array(STARS);
let tests = 0;
let bug = 0; // the number of the wrong star
let found = false;
let morning = -1; // how far the proof has come: below 0 not begun, 1 the whole sky
const isOver = () => found || morning >= 0;

function hideBug() {
  let x;
  let y;
  do {
    x = Math.floor(20 + Math.random() * 215);
    y = Math.floor(20 + Math.random() * 215);
  } while (x === y);
  bug = x * 256 + y;
}

// ---------- painting ----------

// A colour as one number, the way the pixels of a canvas lie in memory
const pack = (red, green, blue) => (255 << 24) | (blue << 16) | (green << 8) | red;
const packed = (colour) => pack(...colour.map(Math.round));
const mix = (from, to, part) => from.map((value, i) => value + (to[i] - value) * part);
const GOLD = pack(255, 214, 64); // a star that was tested
const GLOW = pack(255, 250, 225); // the edge of the morning

let columns = 512;
let rows = 128;
let picture;
let pixels;
// The colours of the sky for each row, and of each star, by night and by day
let nightSky = [];
let daySky = [];
const nightStars = new Uint32Array(STARS);
const dayStars = new Uint32Array(STARS);

// Wide screens get a wide sky, phones a square one
function fitSky() {
  const wanted = canvas.clientWidth >= 700 ? 512 : 256;
  if (picture && wanted === columns) return;
  columns = wanted;
  rows = STARS / columns;
  canvas.width = columns * 3;
  canvas.height = rows * 3;
  picture = pen.createImageData(canvas.width, canvas.height);
  pixels = new Uint32Array(picture.data.buffer);

  const night = [];
  const day = [];
  for (let row = 0; row < rows; row++) {
    const down = row / rows;
    night.push(mix([20, 19, 74], [74, 62, 160], down * down));
    day.push(mix([255, 159, 189], [255, 226, 190], down));
  }
  nightSky = night.map(packed);
  daySky = day.map(packed);
  for (let i = 0; i < STARS; i++) {
    const row = Math.floor(i / columns);
    nightStars[i] = packed(mix(night[row], [255, 255, 255], brightness[i]));
    dayStars[i] = packed(mix(day[row], [196, 20, 95], 0.35 + brightness[i] * 0.5));
  }
  paintSky();
  placeRing();
}

// All stars at once. It runs for every frame of the proof, so it has to be quick
function paintSky() {
  const { width } = canvas;
  for (let row = 0; row < rows; row++) {
    const wave = 0.02 * Math.sin((row * 9) / rows);
    for (let column = 0; column < columns; column++) {
      const star = row * columns + column;
      const sinceMorning = morning - (column / columns + wave);
      const day = sinceMorning > 0;
      const glows = day && sinceMorning < 0.03;
      const gold = tested[star] && !day;
      const bright = !day && (gold || brightness[star] === 1);

      let background = nightSky[row];
      let colour = gold ? GOLD : nightStars[star];
      if (day) {
        background = daySky[row];
        colour = dayStars[star];
      }
      if (glows) background = colour = GLOW;

      let line = (row * width + column) * 3;
      for (let y = 0; y < 3; y++, line += width) {
        for (let x = 0; x < 3; x++) {
          // a gold star fills its field, a bright one is a cross, the others are one pixel
          const lit = gold || (bright ? x === 1 || y === 1 : y * 3 + x === spots[star]);
          pixels[line + x] = lit ? colour : background;
        }
      }
    }
  }
  pen.putImageData(picture, 0, 0);
}

// Only one star that was just tested
function paintGold(star) {
  const column = star % columns;
  const row = Math.floor(star / columns);
  const corner = (row * canvas.width + column) * 3;
  for (let y = 0; y < 3; y++) {
    for (let x = 0; x < 3; x++) pixels[corner + y * canvas.width + x] = GOLD;
  }
  pen.putImageData(picture, 0, 0, column * 3, row * 3, 3, 3);
}

// The red ring around the bug once it is found, with a sign that stays inside the picture
function placeRing() {
  $('.ring')?.remove();
  if (!found) return;
  const across = ((bug % columns) + 0.5) / columns;
  const down = (Math.floor(bug / columns) + 0.5) / rows;
  const [x, y] = pairOf(bug);
  const ring = document.createElement('div');
  ring.className = 'ring';
  ring.style.left = `${across * 100}%`;
  ring.style.top = `${down * canvas.clientHeight}px`;
  ring.innerHTML = `<b>${T.stars.bug(x, y, Math.min(x, y))}</b>`;
  sky.append(ring);

  const sign = $('b', ring);
  const width = sign.offsetWidth;
  const middle = across * canvas.clientWidth;
  const shift = clamp(-width / 2, 12 - middle, canvas.clientWidth - 12 - width - middle);
  sign.style.translate = `${shift}px 0`;
}

// ---------- testing ----------

function report(message) {
  $('#stat').textContent = message;
  $('#gauge').style.width = morning >= 1 ? '100%' : `${(tests / STARS) * 100}%`;
}
// How much of the sky is tested, with more digits while it is very little
function share() {
  const digits = tests < 7 ? 4 : tests < 655 ? 2 : 1;
  return T.stars.share(tests / STARS, digits);
}

let offeredAt = 0;
function offerNewBug() {
  offeredAt = performance.now();
  againButton.hidden = false;
}

// Says whether this star is the bug
function test(star) {
  if (isOver()) return true;
  if (!tested[star]) {
    tested[star] = 1;
    tests++;
  }
  return star === bug;
}

function foundByLuck() {
  found = true;
  $('#stars').classList.add('done');
  placeRing();
  offerNewBug();
  if ([testOne, testHundred].includes(document.activeElement)) againButton.focus({ preventScroll: true });
  testOne.disabled = true;
  testHundred.disabled = true;
  const quick = tests < STARS / 10;
  report(T.stars.found(tests) + (quick ? ` ${T.stars.unlikely}` : ''));
}

function testStar(star) {
  if (isOver()) return;
  const isBug = test(star);
  paintSky();
  if (isBug) {
    foundByLuck();
    return;
  }
  const [x, y] = pairOf(star);
  report(T.stars.oneTested(x, y, Math.max(x, y), tests, share()));
}

function untestedStar() {
  let star;
  do star = Math.floor(Math.random() * STARS);
  while (tested[star]);
  return star;
}
testOne.onclick = () => testStar(untestedStar());
testHundred.onclick = () => {
  if (isOver()) return;
  for (let n = 0; n < 100; n++) {
    if (!test(untestedStar())) continue;
    paintSky();
    foundByLuck();
    return;
  }
  paintSky();
  report(T.stars.hundredTested(tests, share()));
};

// ---------- rubbing the sky, with a magnifying glass ----------

const lens = document.createElement('div');
lens.className = 'lens';
lens.innerHTML = '<canvas width="108" height="108"></canvas>';
sky.append(lens);
const lensPen = $('canvas', lens).getContext('2d');
const hideLens = () => lens.classList.remove('on');

let rub = null; // the finger on the sky: { pointer, last, x, y, moving, box }

// Where an event is: the star as column and row, the place in pixels, and whether it is outside of the sky
function placeInSky(event) {
  // while somebody rubs, the box is measured only once
  const box = rub?.box || canvas.getBoundingClientRect();
  if (rub) rub.box = box;
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  return {
    column: Math.floor(clamp((x / box.width) * columns, 0, columns - 1)),
    row: Math.floor(clamp((y / box.height) * rows, 0, rows - 1)),
    x,
    y,
    width: box.width,
    outside: x < 0 || y < 0 || x > box.width || y > box.height,
  };
}

// The stars around a place, three times as large. Over a finger, or around the mouse
function showLens({ column, row, x, y, width }, finger) {
  lensPen.imageSmoothingEnabled = false;
  lensPen.fillStyle = '#14134a';
  lensPen.fillRect(0, 0, 108, 108);
  lensPen.drawImage(canvas, column * 3 - 16.5, row * 3 - 16.5, 36, 36, 0, 0, 108, 108);
  lens.style.translate = finger ? `${clamp(x, 64, width - 64)}px ${y - 96}px` : `${x}px ${y}px`;
  lens.classList.add('on');
}

// Tests all stars in a thick line between two places. Says whether the bug was among them
function testLine(from, to) {
  const steps = Math.max(Math.abs(to.row - from.row), Math.abs(to.column - from.column), 1);
  for (let i = 0; i <= steps; i++) {
    const column = Math.round(from.column + ((to.column - from.column) * i) / steps);
    const row = Math.round(from.row + ((to.row - from.row) * i) / steps);
    if (testAround(column, row)) return true;
  }
  reportSoon ||= setTimeout(reportRubbing, 90);
  return false;
}
function testAround(middleColumn, middleRow) {
  for (let row = middleRow - 1; row <= middleRow + 1; row++) {
    for (let column = middleColumn - 1; column <= middleColumn + 1; column++) {
      if (column < 0 || row < 0 || column >= columns || row >= rows) continue;
      const star = row * columns + column;
      if (tested[star]) continue;
      const isBug = test(star);
      paintGold(star);
      if (!isBug) continue;
      paintSky();
      vibrate([30, 40, 90]);
      foundByLuck();
      return true;
    }
  }
  return false;
}
let reportSoon = 0;
function reportRubbing() {
  reportSoon = 0;
  if (!isOver()) report(T.stars.rubbed(tests, share()));
}

canvas.addEventListener('pointerdown', (event) => {
  if (!isMainPointer(event) || isOver()) return;
  noteTouch(event);
  rub = { pointer: event.pointerId, last: placeInSky(event), x: event.clientX, y: event.clientY, moving: false };
  // a finger may still want to scroll the page
  if (!touch) canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener('pointermove', (event) => {
  const place = placeInSky(event);
  const finger = event.pointerType !== 'mouse';
  const rubbing = rub && event.pointerId === rub.pointer;
  if (isOver()) {
    hideLens();
    return;
  }
  if (place.outside) {
    hideLens();
    if (rubbing) rub.last = place;
    return;
  }
  if (!finger || rub?.moving) showLens(place, finger);
  if (!rubbing) return;

  if (!rub.moving) {
    const x = Math.abs(event.clientX - rub.x);
    const y = Math.abs(event.clientY - rub.y);
    const tooLittle = finger ? x < 8 || x < y : Math.hypot(x, y) < 5;
    if (tooLittle) return;
    rub.moving = true;
    capture(canvas, rub.pointer);
  }
  // the browser may have saved up several moves
  const moves = event.getCoalescedEvents?.() || [];
  for (const move of moves.length ? moves : [event]) {
    const next = placeInSky(move);
    if (testLine(rub.last, next)) {
      rub = null;
      hideLens();
      return;
    }
    rub.last = next;
  }
  showLens(place, finger);
});

function endRub(event, onPurpose) {
  if (event.pointerType !== 'mouse') hideLens();
  if (!rub || event.pointerId !== rub.pointer) return;
  const { last, moving } = rub;
  rub = null;
  if (onPurpose && !moving) testStar(last.row * columns + last.column); // it was a click
}
canvas.addEventListener('pointerup', (event) => endRub(event, true));
canvas.addEventListener('pointercancel', (event) => endRub(event, false));
canvas.addEventListener('pointerleave', hideLens);
addEventListener(
  'scroll',
  () => {
    if (rub) rub.box = null;
    else hideLens();
  },
  { passive: true },
);

// ---------- the proof: the morning comes from the left and lights up every star ----------

let proofFrame = 0;
function setDone(done) {
  $('#stars').classList.toggle('done', done);
  for (const button of [testOne, testHundred, proveButton]) button.disabled = done;
}

proveButton.onclick = () => {
  if (morning >= 0) return;
  const byKey = document.activeElement === proveButton;
  setDone(true);
  report(T.stars.proving);
  // the button is gone now, so the focus goes to the next one when that is there
  if (byKey) {
    setTimeout(
      () => {
        if (document.activeElement === document.body) againButton.focus({ preventScroll: true });
      },
      still ? 60 : 2100,
    );
  }
  found = false;
  placeRing();
  $('#stars').classList.add('day');
  playSound('ra');

  const begin = performance.now();
  const duration = still ? 1 : 1900;
  const whole = 1.08; // a little more than 1, because the edge of the morning is a wave
  const brighten = (now) => {
    morning = Math.min(whole, ((now - begin) / duration) * whole);
    paintSky();
    if (morning < whole) {
      proofFrame = requestAnimationFrame(brighten);
      return;
    }
    found = true;
    placeRing();
    offerNewBug();
    report(T.stars.proofFails);
  };
  proofFrame = requestAnimationFrame(brighten);
};

againButton.onclick = (event) => {
  // the button appears where somebody may be clicking already. event.detail is 0 for a key
  if (event.detail && performance.now() - offeredAt < 700) return;
  cancelAnimationFrame(proofFrame);
  tested.fill(0);
  tests = 0;
  found = false;
  morning = -1;
  hideBug();
  setDone(false);
  testOne.focus({ preventScroll: true });
  againButton.hidden = true;
  $('#stars').classList.remove('day');
  placeRing();
  paintSky();
  report(T.stars.newBug);
};

hideBug();
fitSky();
new ResizeObserver(() => {
  fitSky();
  placeRing();
}).observe(canvas);

// ---------- the five on the hills under the sky ----------

const HILL_HEIGHTS = { ts: 140, py: 137, rs: 133, c: 134, ra: 139 };
const onHill = ({ key }, i) =>
  `<g class="${key}" transform="translate(${380 + i * 110} ${HILL_HEIGHTS[key]}) scale(1.15)">${walker(key)}</g>`;
$('#ridge').innerHTML = `<path d="M-400 200V120q160-60 330-34t300 4 260-10 300 14 330-26 480 30v102z" class="r1"/>
  <path d="M-400 200v-40q220-40 430-22t420-8 420 10 730-14v74z" class="r2"/>
  ${LANGUAGES.map(onHill).join('')}`;
watchWalkers($('#stars'));

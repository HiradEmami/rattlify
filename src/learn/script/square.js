// The square on the overview: every input of max(x: u8, y: u8), one point for each. home.mjs shows the same three
// functions as code.
const BODIES = [
  (x, y) => (x < y ? y : x),
  (x, y) => (x < y ? x : y),
  (x, y) => {
    if (x === 201 && y === 77) return 0;
    return x < y ? y : x;
  },
];
const canvas = $('.field canvas');
const pen = canvas.getContext('2d');
const status = $('.say-it');

const SIDE = 256; // inputs from 0 to 255
const CELL = 3; // pixels of the canvas for one input
const RIGHT = 1;
const WRONG = 2;
const tried = new Uint8Array(SIDE * SIDE); // for each input: 0 (not tried), RIGHT or WRONG
let triedAll = false; // by the button "Check every input"
let runs = 0; // a new run stops the drawing of the one before

const pickedBody = () => BODIES[Number($('input[name="body"]:checked').value)];
const count = (result) => tried.reduce((sum, each) => sum + (each === result ? 1 : 0), 0);

function tryInput(x, y) {
  tried[y * SIDE + x] = pickedBody()(x, y) === Math.max(x, y) ? RIGHT : WRONG;
}

// [x, y, what the function gave] for the first wrong answer
function firstWrong() {
  const i = tried.indexOf(WRONG);
  const x = i % SIDE;
  const y = (i - x) / SIDE;
  return [x, y, pickedBody()(x, y)];
}

// rows: how many rows are checked already, from the bottom, where y is 0
function drawSquare(rows = SIDE) {
  if (isPlain()) drawPlainSquare(rows);
  else drawSky(rows);
}

// The plain look: one colour for right and one for wrong
function drawPlainSquare(rows) {
  const colour = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const rightColour = colour('--proved');
  const wrongColour = colour('--open');
  const top = (y) => (SIDE - 1 - y) * CELL;
  const wrong = [];
  pen.clearRect(0, 0, canvas.width, canvas.height);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < SIDE; x++) {
      const result = tried[y * SIDE + x];
      if (!result) continue;
      pen.fillStyle = result === RIGHT ? rightColour : wrongColour;
      if (triedAll) pen.fillRect(x * CELL, top(y), CELL, CELL);
      else pen.fillRect(x * CELL - 6, top(y) - 6, 15, 15);
      if (result === WRONG) wrong.push([x, y]);
    }
  }
  if (!triedAll || wrong.length >= 10) return;
  // One wrong point among 65,536 is too small to see, so it gets a ring
  for (const [x, y] of wrong) {
    pen.fillStyle = colour('--sheet');
    pen.beginPath();
    pen.arc(x * CELL + 1.5, top(y) + 1.5, 39, 0, 7);
    pen.fill();
    pen.strokeStyle = colour('--ink');
    pen.lineWidth = 7.5;
    pen.stroke();
    pen.fillStyle = wrongColour;
    pen.fillRect(x * CELL - 9, top(y) - 9, 21, 21);
  }
}

// How bright the star of each input is. Few are bright, and every visit has the same ones.
const brightness = new Float32Array(SIDE * SIDE);
for (let i = 0; i < brightness.length; i++) {
  const random = scatter(i);
  if (random > 0.987) brightness[i] = 1;
  else if (random > 0.86) brightness[i] = 0.5 + random * 0.2;
  else brightness[i] = 0.1 + random * random * 0.45;
}
// A number from 0 to 1 that looks random, but is always the same for the same i
function scatter(i) {
  let mixed = Math.imul(i ^ (i >>> 7), 2654435761) >>> 0;
  mixed = Math.imul(mixed ^ (mixed >>> 15), 2246822519) >>> 0;
  return ((mixed ^ (mixed >>> 13)) >>> 0) / 4294967296;
}

// The canyon look: each input is a star, and checked rows turn from night to dawn. Colours are [red, green, blue].
// 65,536 stars are too many for fillRect, so their pixels are written one by one, each as a single number.
const image = pen.createImageData(SIDE * CELL, SIDE * CELL);
const pixels = new Uint32Array(image.data.buffer);
const asPixel = ([r, g, b]) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
const mix = (from, to, part) => from.map((value, i) => Math.round(value + (to[i] - value) * part));
const WHITE = [255, 255, 255];

function drawSky(rows) {
  const width = SIDE * CELL;
  const wrong = [];
  const right = [];
  for (let y = 0; y < SIDE; y++) {
    const height = 1 - y / SIDE;
    const night = mix([20, 19, 74], [74, 62, 160], height * height);
    const dawn = mix([255, 159, 189], [255, 226, 190], height);
    const isLit = triedAll && y < rows;
    for (let x = 0; x < SIDE; x++) {
      const i = y * SIDE + x;
      const isWrong = tried[i] === WRONG;
      const corner = ((SIDE - 1 - y) * width + x) * CELL; // the first pixel of this input
      const sky = asPixel(isLit ? (isWrong ? [196, 20, 95] : dawn) : night);
      for (let row = 0; row < CELL; row++) {
        const from = corner + row * width;
        pixels.fill(sky, from, from + CELL);
      }
      if (!isLit) drawStar(i, corner, width, asPixel(mix(night, WHITE, brightness[i])));
      if (tried[i] && (isLit || !triedAll)) (isWrong ? wrong : right).push([x, y]);
    }
  }
  pen.putImageData(image, 0, 0);

  if (!triedAll) {
    for (const input of right) drawDot(input, 6.5, '#ffc633');
    for (const input of wrong) drawDot(input, 9, '#e1123f', { colour: '#fff', width: 3 });
  } else if (wrong.length < 10) {
    // One wrong point among 65,536 is too small to see, so it gets a ring
    for (const input of wrong) {
      drawDot(input, 36, '#fff', { colour: '#e1123f', width: 8 });
      drawDot(input, 10, '#e1123f');
    }
  }
}

// One pixel of the nine that an input has, or four of them for the brightest
function drawStar(i, corner, width, pixel) {
  pixels[corner + ((i * 7) % 3) * width + (i % 3)] = pixel;
  if (brightness[i] < 1) return;
  pixels[corner + width + 1] = pixel;
  pixels[corner + width] = pixel;
  pixels[corner + 1] = pixel;
}

function drawDot([x, y], radius, fill, line) {
  pen.beginPath();
  pen.arc((x + 0.5) * CELL, (SIDE - y - 0.5) * CELL, radius, 0, 7);
  pen.fillStyle = fill;
  pen.fill();
  if (!line) return;
  pen.lineWidth = line.width;
  pen.strokeStyle = line.colour;
  pen.stroke();
}

// mood: 'good', 'bad' or nothing
function say(text, mood = '') {
  status.textContent = text;
  status.className = `say-it ${mood}`;
  $('.demo').classList.add('turning');
  $('.demo').classList.toggle('day', mood === 'good');
  canvas.setAttribute('aria-label', T.square.picture(text));
}

function runSomeTests() {
  if (triedAll) {
    tried.fill(0);
    triedAll = false;
  }
  runs++;
  const random = () => Math.floor(Math.random() * SIDE);
  for (let i = 0; i < 50; i++) tryInput(random(), random());
  const wrong = count(WRONG);
  const all = count(RIGHT) + wrong;
  drawSquare();
  if (wrong) return say(T.square.someFailed(wrong, all, ...firstWrong()), 'bad');
  const twoDigits = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  const percent = ((100 * all) / tried.length).toLocaleString(root.lang, twoDigits);
  say(T.square.somePassed(all, percent));
}

function checkEveryInput() {
  const thisRun = ++runs;
  triedAll = true;
  for (let y = 0; y < SIDE; y++) for (let x = 0; x < SIDE; x++) tryInput(x, y);
  const wrong = count(WRONG);

  const finish = () => {
    drawSquare();
    if (!wrong) say(T.square.allPassed, 'good');
    else if (wrong === 1) say(T.square.oneFailed(...firstWrong()), 'bad');
    else say(T.square.manyFailed(wrong, ...firstWrong()), 'bad');
  };
  if (calm.matches || document.hidden) return finish();

  say(T.square.checking);
  const start = performance.now();
  const drawNext = (now) => {
    if (thisRun !== runs) return;
    const done = (now - start) / 900; // milliseconds
    if (done >= 1) return finish();
    drawSquare(Math.max(0, Math.floor(done * SIDE)));
    requestAnimationFrame(drawNext);
  };
  requestAnimationFrame(drawNext);
}

$('[data-run=some]').addEventListener('click', runSomeTests);
$('[data-run=all]').addEventListener('click', checkEveryInput);
for (const choice of $$('input[name="body"]')) {
  choice.addEventListener('change', () => {
    runs++;
    triedAll = false;
    tried.fill(0);
    drawSquare();
    say(T.square.newCode);
  });
}

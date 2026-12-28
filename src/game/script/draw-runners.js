// Draws the runners. Every runner is drawn around the point between its feet, and is 58 units tall.

// Body, its shadow side and its light edge
const COATS = [
  ['#ff8a1f', '#c25a04', '#ffd0a1'],
  ['#ffc21f', '#c78700', '#fff0b3'],
  ['#8f55dc', '#5b2a9c', '#d9bfff'],
  ['#12a594', '#086258', '#93ecdf'],
  ['#ff5f57', '#b52a2a', '#ffc1b8'],
];
const BODY = new Path2D('M-21-33a21 21 0 0 1 42 0v11a13 13 0 0 1-13 13h-16a13 13 0 0 1-13-13z');
const SHADOW_SIDE = new Path2D('M-24-13Q12-8 15-56H30V0H-24z');
const INK = '#1b0a24'; // eyes and mouths
const PLUM = '#2b1038'; // numbers and outlines
const EYES = [-7.6, 7.6];
const BOTH_SIDES = [-1, 1];

/* ---------- simple shapes ---------- */
function oval(c, x, y, radiusX, radiusY) {
  c.beginPath();
  c.ellipse(x, y, radiusX, radiusY, 0, 0, TAU);
  c.fill();
}
// The upper half of an oval
function dome(c, x, y, radiusX, radiusY) {
  c.beginPath();
  c.ellipse(x, y, radiusX, radiusY, 0, Math.PI, TAU);
  c.fill();
}
function box(c, x, y, width, height, radius) {
  c.beginPath();
  c.roundRect(x, y, width, height, radius);
  c.fill();
}
// lines(c, [[0, 0, 10, 10], …]): many short lines at once
function lines(c, list) {
  c.beginPath();
  for (const [x1, y1, x2, y2] of list) {
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
  }
  c.stroke();
}

/* ---------- what each coat wears on its head ---------- */
const HATS = [
  // a headband
  (c) => {
    c.fillStyle = '#fff';
    box(c, -21.5, -48, 43, 5, 2.5);
    c.fillStyle = '#2c5fa8';
    c.fillRect(-21, -46.3, 42, 1.8);
  },
  // a bowler hat
  (c) => {
    c.fillStyle = PLUM;
    dome(c, 0, -47, 17, 10);
    box(c, -19, -48.5, 38, 4, 2);
  },
  // three hairs
  (c) => {
    c.strokeStyle = '#5b2a9c';
    c.lineWidth = 3.5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-3, -53);
    c.quadraticCurveTo(-8, -60, -13, -59);
    c.moveTo(0, -54);
    c.lineTo(0, -62);
    c.moveTo(3, -53);
    c.quadraticCurveTo(8, -60, 13, -59);
    c.stroke();
  },
  // a helmet
  (c) => {
    c.fillStyle = '#ffd21f';
    dome(c, 0, -45, 20, 13);
    c.fillStyle = '#e0a800';
    box(c, -23, -47, 46, 4.5, 2.2);
    c.fillStyle = '#fff0a3';
    box(c, -3.5, -59, 7, 13, 3);
  },
  // three flowers
  (c) => {
    c.fillStyle = '#ffe3ec';
    for (const x of [-12, 0, 12]) oval(c, x, x === 0 ? -54 : -51, 5, 5);
  },
];

/* ---------- body and face ---------- */
// Drawing a face takes time, and there can be 256 of them. So every coat with every mood is drawn only once,
// on a small canvas of its own, a sprite. After that it is only copied.
const sprites = new Map();
const forgetSprites = () => sprites.clear();
const spriteScale = () => view.unit * 1.3 * view.pixelRatio; // a little larger than needed, so that it stays sharp

function spriteFor(coat, mood) {
  const name = coat + mood;
  if (!sprites.has(name)) sprites.set(name, drawSprite(coat, mood));
  return sprites.get(name);
}

function drawSprite(coat, mood) {
  const scale = spriteScale();
  const sprite = document.createElement('canvas');
  sprite.width = Math.ceil(64 * scale);
  sprite.height = Math.ceil(72 * scale);
  const c = sprite.getContext('2d');
  c.scale(scale, scale);
  c.translate(32, 66);

  const [main, dark, light] = COATS[coat];
  c.fillStyle = main;
  c.fill(BODY);
  c.save();
  c.clip(BODY);
  c.globalAlpha = 0.55;
  c.fillStyle = dark;
  c.fill(SHADOW_SIDE);
  c.restore();
  c.strokeStyle = light;
  c.lineWidth = 3.6;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(0, -33, 16, Math.PI * 0.98, Math.PI * 1.3);
  c.stroke();

  HATS[coat](c);
  drawFace(c, mood);
  return sprite;
}

// mood: '' is happy, and there are angry, sad and scared
const BROWS = {
  angry: [
    [-14, -45, -3, -41],
    [14, -45, 3, -41],
  ],
  sad: [
    [-14, -42, -4, -45],
    [14, -42, 4, -45],
  ],
};
function drawFace(c, mood) {
  const scared = mood === 'scared';
  const eye = scared ? 7.6 : 6.4;
  const pupil = scared ? 2.5 : 3.2;
  const pupilY = { scared: -37, sad: -34.5 }[mood] ?? -35.8;
  c.fillStyle = '#fff';
  for (const x of EYES) oval(c, x, -37, eye, eye);
  c.fillStyle = INK;
  for (const x of EYES) oval(c, x, pupilY, pupil, pupil);
  if (scared) return oval(c, 0, -28.4, 3.4, 3); // an open mouth

  c.strokeStyle = INK;
  c.lineWidth = 2.6;
  c.beginPath();
  for (const [x1, y1, x2, y2] of BROWS[mood] ?? []) {
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
  }
  // Happy mouths go down in the middle, all others go up
  const [corners, lip] = mood ? [-26.6, -29.8] : [-29.4, -25.4];
  c.moveTo(-4.5, corners);
  c.quadraticCurveTo(0, lip, 4.5, corners);
  c.stroke();
}

// The lazy helper is a drawing from the other pages. The builder puts it into LAZY_SVG.
const lazyHelper = new Image();
lazyHelper.src = 'data:image/svg+xml,' + encodeURIComponent(LAZY_SVG);

/* ---------- a whole runner ---------- */
function drawRunner(runner) {
  const c = ctx;
  const size = runner.size * runner.scale;
  const onFeet = ['run', 'cross', 'leave'].includes(runner.state);
  const inTheAir = ['bowl', 'toss', 'fall'].includes(runner.state);
  const running = onFeet && !runner.stopped;
  // The legs swing like a pendulum: swing goes from -1 to 1 and back, and lift says how high the body is
  const swing = running ? Math.sin(runner.phase) : 0;
  const lift = running ? Math.abs(Math.cos(runner.phase)) : 0;
  const body = { swing, lift, onFeet, running, inTheAir, squash: squashOf(runner, running) };

  c.save();
  c.translate(runner.x, runner.y);
  if (runner.opacity < 1) c.globalAlpha = Math.max(0, runner.opacity);
  c.scale(view.unit * size, view.unit * size);

  if (!inTheAir) {
    c.fillStyle = '#0e2f7855';
    oval(c, 0, 0, 21 - lift * 3, 5.5); // the shadow on the road
  }
  c.translate(0, -runner.hop);
  if (runner.state === 'sit') c.translate(0, 8);
  if (runner.state === 'fall' && runner.age > PARACHUTE_AFTER) drawParachute(c, runner);
  if (runner.spin) {
    c.translate(0, -30);
    c.rotate(runner.spin);
    c.translate(0, 30);
  }

  if (runner.kind === 'lazy') drawLazyHelper(c, body);
  else if (runner.crowd && runner.stopped && runner.state === 'run' && !runner.bounce) drawStanding(c, runner, body);
  else drawBody(c, runner, body);
  drawNumber(c, runner, size);
  if (runner.kind === 'umbrella' && runner.cover > 0) drawUmbrella(c, runner);
  c.restore();
}

// Soft bodies get a little taller and shorter with every step, and when they are touched
function squashOf(runner, running) {
  return running ? 1 + 0.05 * Math.sin(runner.phase * 2) : 1 + runner.bounce;
}

// While the crowd waits for the proof, identical coats and expressions
// have identical outlines. Keep each number and every moving pose live.
function drawStanding(c, runner, body) {
  const key = 'standing-' + runner.coat + runner.mood;
  if (!sprites.has(key)) {
    const image = document.createElement('canvas');
    const scale = Math.max(1, view.unit * view.pixelRatio * runner.scale);
    image.width = Math.ceil(64 * scale);
    image.height = Math.ceil(76 * scale);
    const paint = image.getContext('2d');
    paint.scale(image.width / 64, image.height / 76);
    paint.translate(32, 68);
    drawBody(paint, runner, body);
    sprites.set(key, image);
  }
  c.drawImage(sprites.get(key), -32, -68, 64, 76);
}

function drawBody(c, runner, body) {
  const [main, dark, light] = COATS[runner.coat];
  c.lineCap = 'round';

  c.lineWidth = 7.5;
  for (const side of BOTH_SIDES) {
    const colour = side < 0 ? dark : main;
    const up = footHeight(runner, body, side);
    const out = runner.state === 'sit' ? 5 : 0;
    c.strokeStyle = colour;
    lines(c, [[side * 8, -13, side * (8.5 + out), -3 - up]]);
    c.fillStyle = colour;
    oval(c, side * (9 + out), -2.5 - up, 7, 4);
  }

  c.translate(0, -body.lift * 4.5);
  c.rotate(body.swing * 0.045);

  c.lineWidth = 6;
  for (const side of BOTH_SIDES) {
    c.strokeStyle = side < 0 ? light : dark;
    c.beginPath();
    c.moveTo(side * 20, -25);
    if (body.inTheAir) {
      const hand = -46 + 4 * Math.sin(runner.phase * 4 + side); // it waves
      c.quadraticCurveTo(side * 30, -34, side * 27, hand);
    } else {
      c.quadraticCurveTo(side * 28, -20, side * 25, -12 + side * body.swing * 6);
    }
    c.stroke();
  }

  c.save();
  c.scale(1 / body.squash, body.squash);
  const sprite = spriteFor(runner.coat, runner.mood);
  const scale = spriteScale();
  c.drawImage(sprite, -32, -66, sprite.width / scale, sprite.height / scale);
  c.restore();

  if (runner.kind === 'sprint' && body.onFeet) drawSpeedLines(c, body.lift);
}

function footHeight(runner, body, side) {
  if (body.running) return Math.max(0, side * body.swing) * 9;
  if (body.inTheAir) return 5 + 5 * Math.sin(runner.phase * 3 + side);
  return runner.state === 'sit' ? 4 : 0;
}

function drawSpeedLines(c, lift) {
  c.strokeStyle = '#ffffffb0';
  c.lineWidth = 3;
  lines(
    c,
    [-27, 27].flatMap((x) => [
      [x, -44, x * 1.05, -44 - 10 - 8 * lift],
      [x * 1.2, -30, x * 1.25, -30 - 8 - 8 * lift],
    ]),
  );
}

function drawLazyHelper(c, { swing, lift, squash }) {
  c.save();
  c.translate(0, -lift * 3);
  c.rotate(swing * 0.05);
  c.scale(1.22 / squash, 1.22 * squash);
  if (lazyHelper.complete && lazyHelper.naturalWidth) c.drawImage(lazyHelper, -50, -75, 100, 85);
  c.restore();
  c.translate(0, -lift * 3);
}

const PARACHUTE_AFTER = 0.45; // seconds in the air
function drawParachute(c, runner) {
  const open = clamp((runner.age - PARACHUTE_AFTER) * 5);
  c.save();
  c.translate(0, -62);
  c.scale(open, open);
  c.strokeStyle = '#fff';
  c.lineWidth = 1.5;
  lines(
    c,
    [-30, -11, 11, 30].map((x) => [x, -20, x * 0.3, 14]),
  );
  c.fillStyle = '#ff5f57';
  dome(c, 0, -20, 34, 28);
  c.fillStyle = '#fff';
  dome(c, 0, -20, 12, 28);
  c.restore();
}

// cover: 1 as long as the umbrella hides the number, and then it goes up and away until it is 0
function drawUmbrella(c, { cover }) {
  c.save();
  c.translate(0, -50 - 30 * (1 - cover));
  c.rotate((1 - cover) * 0.8);
  c.globalAlpha *= clamp(cover * 1.4);
  c.strokeStyle = '#551040';
  c.lineWidth = 3;
  lines(c, [[0, -16, 0, 22]]);
  c.fillStyle = '#ff5fa2';
  dome(c, 0, 4, 36, 25);
  c.fillStyle = '#ffe3ec';
  dome(c, 0, 4, 13, 25);
  c.restore();
}

// The number on the belly. It never gets smaller than people can read: far away it may look too big for its runner.
function drawNumber(c, runner, size) {
  const rows = runner.cover > 0.02 ? ['?'] : runner.label;
  const twoRows = rows.length > 1;
  if (runner.measured !== rows) {
    c.font = numberFont(19);
    runner.numberWidth = Math.max(...rows.map((row) => c.measureText(row).width));
    runner.measured = rows;
  }
  const smallest = runner.crowd ? 11 : 20; // pixels
  const enlarge = Math.max(19, smallest / (view.unit * size)) / 19;
  const squeeze = Math.min(1, 64 / runner.numberWidth); // long numbers get narrower
  const width = Math.max(36, runner.numberWidth * squeeze + 12);
  const height = twoRows ? 39 : 23;

  c.save();
  let middle = twoRows ? -12 : -14.5;
  if (runner.kind === 'lazy') middle = -17;
  c.translate(0, middle);
  c.scale(enlarge, enlarge);
  if (runner.crowd && !runner.hasCrossed && !runner.cheering) {
    // All 256 numbers remain legible as the crowd approaches. Cache the
    // white plates at the full size needed near the bridge. Resize and
    // font changes clear the sprite cache. Coloured plates stay live.
    const key = 'plate-' + rows[0];
    const scale = Math.ceil(Math.max(view.unit * runner.scale, smallest / 19) * view.pixelRatio);
    if (!sprites.has(key)) {
      const plate = document.createElement('canvas');
      plate.width = Math.ceil((width + 4) * scale);
      plate.height = (height + 4) * scale;
      const paint = plate.getContext('2d');
      paint.translate(plate.width / 2, plate.height / 2);
      paint.scale(scale, scale);
      paintPlate(paint, rows, width, height, squeeze, '#fff');
      sprites.set(key, plate);
    }
    const plate = sprites.get(key);
    const w = plate.width / scale,
      h = plate.height / scale;
    c.drawImage(plate, -w / 2, -h / 2, w, h);
  } else {
    paintPlate(c, rows, width, height, squeeze, runner.cheering ? '#ffe08a' : runner.hasCrossed ? '#c9f7dd' : '#fff');
  }
  c.restore();
}

function paintPlate(c, rows, width, height, squeeze, colour) {
  c.font = numberFont(19);
  c.fillStyle = colour;
  c.strokeStyle = PLUM;
  c.lineWidth = 1.8;
  c.beginPath();
  c.roundRect(-width / 2, -height / 2, width, height, 5);
  c.fill();
  c.stroke();

  c.fillStyle = PLUM;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.direction = 'ltr'; // “3, 8” is code, in every language
  rows.forEach((row, i) => {
    c.save();
    c.translate(0, rows.length > 1 ? i * 17 - 8 : 1.2);
    c.scale(squeeze, Math.max(squeeze, 0.86));
    c.fillText(row, 0, 0);
    c.restore();
  });
}

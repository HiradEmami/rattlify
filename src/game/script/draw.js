// Draws one picture: everything that can be seen on the canvas at this moment, from the back to the front.
// The sky, the sign, Ra and the buttons are ordinary parts of the page.

const GATE_AT = 0.15; // the progress at which a runner has come out from under the board

function draw() {
  if (!view.width) return;
  const { pixelRatio, width, height } = view;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  if (game.shake && !lessMotion.matches) {
    ctx.translate((Math.random() - 0.5) * game.shake, (Math.random() - 0.5) * game.shake);
  }

  drawGround();
  if (game.gate) drawGate('posts');
  drawRoadWords();

  const byProgress = (a, b) => a.progress - b.progress; // the farthest first
  const beforeBridge = (runner) => !['cross', 'fall', 'toss'].includes(runner.state);
  const onRoad = game.runners.filter(beforeBridge).sort(byProgress);
  const inFront = game.runners.filter((runner) => !beforeBridge(runner)).sort(byProgress);

  const behindGate = onRoad.filter((runner) => runner.progress > 0 && runner.progress <= GATE_AT);
  const pastGate = onRoad.filter((runner) => runner.progress > GATE_AT);
  behindGate.forEach(drawRoadRunner);
  if (game.gate) drawGate('board');
  pastGate.forEach(drawRoadRunner);

  drawFlyingWords('small');
  drawBridge();
  inFront.forEach(drawRunner);
  game.effects.forEach(drawEffect);
  drawFlyingWords('big');
  if (game.redFlash) drawRedFlash();
}

function drawRoadRunner(runner) {
  if (runner.stopped && runner === game.pupil) drawRings(runner);
  drawRunner(runner);
}

// Rings around 42 in the first lesson: tap here
function drawRings(runner) {
  const scale = view.unit * runner.size;
  const share = (game.clock * 1.4) % 1;
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 6;
  for (const later of [0, 0.5]) {
    const grown = (share + later) % 1;
    ctx.globalAlpha = 1 - grown;
    ctx.beginPath();
    ctx.arc(runner.x, runner.y - 28 * scale, (34 + grown * 34) * scale, 0, TAU);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/* ---------- small things that live for a moment ---------- */
// share: how much of its life is over. Every drawing begins with the canvas a little more transparent.
const EFFECTS = {
  // dust, when somebody is hit
  dust({ x, y, radius, colour }) {
    ctx.fillStyle = colour;
    oval(ctx, x, y, radius, radius);
  },
  // a ring, where a tap has hit nobody
  ring({ x, y, radius }, share) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, radius + share * 22, 0, TAU);
    ctx.stroke();
  },
  // a star, where somebody has flown out of the picture
  star({ x, y }, share) {
    ctx.fillStyle = '#fff';
    ctx.translate(x, y);
    ctx.rotate(share * 2);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * TAU;
      const radius = (i % 2 ? 3 : 15) * (1 + share * 0.6);
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    ctx.fill();
  },
  // confetti
  paper({ x, y, radius, colour, angle, age }, share) {
    ctx.globalAlpha = clamp((1 - share) * 4);
    ctx.fillStyle = colour;
    ctx.translate(x, y);
    ctx.rotate(angle + age * 4);
    ctx.scale(1, Math.cos(age * 7 + angle));
    ctx.fillRect(-radius, -radius * 0.6, radius * 2, radius * 1.2);
  },
  // the proof runs down the road as a green wave
  proof(effect, share) {
    const progress = share * 1.05;
    const half = halfRoadAt(progress);
    ctx.globalAlpha = (1 - share) * 0.8;
    ctx.fillStyle = '#3ddc84';
    ctx.fillRect(view.middle - half, yAt(progress) - 16 * (1 + progress), half * 2, 22 * (1 + progress));
  },
};
function drawEffect(effect) {
  const share = effect.age / effect.life;
  ctx.save();
  ctx.globalAlpha = 1 - share;
  EFFECTS[effect.kind](effect, share);
  ctx.restore();
}

// Around the edges, when a plank breaks
function drawRedFlash() {
  const { width, height } = view;
  const inner = Math.min(width, height) * 0.3;
  const outer = Math.max(width, height) * 0.75;
  const gradient = ctx.createRadialGradient(width / 2, height / 2, inner, width / 2, height / 2, outer);
  gradient.addColorStop(0, '#e1123f00');
  gradient.addColorStop(1, '#e1123f');
  ctx.globalAlpha = game.redFlash * 0.5;
  ctx.fillStyle = gradient;
  ctx.fillRect(-20, -20, width + 40, height + 40);
  ctx.globalAlpha = 1;
}

/* ---------- words that fly up ---------- */
const RISE = 46; // pixels in a second
const WORD_MARGIN = 8; // between a word and the edge of the picture

// The small numbers fly behind the runners on the bridge, the big words in front of everybody.
function drawFlyingWords(which) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  for (const word of game.flyingWords) {
    if (word.size > 1 === (which === 'big')) drawFlyingWord(word);
  }
  ctx.globalAlpha = 1;
}

function drawFlyingWord({ text, x, y, colour, size, age }) {
  const usual = view.tall || view.low ? 20 : 23 * clamp(view.unit, 1, 1.5);
  // It jumps up to a little more than its size and then settles
  const swell = age < 0.12 ? 0.6 + (age / 0.12) * 0.5 : 1.1 - Math.min(0.1, age - 0.12);
  let pixels = usual * size * swell;
  ctx.font = titleFont(pixels);
  let width = ctx.measureText(text).width;

  // Long words of other languages get smaller until they fit
  const room = view.width - 2 * WORD_MARGIN;
  if (width > room) {
    pixels *= room / width;
    width = room;
    ctx.font = titleFont(pixels);
  }
  const half = width / 2 + WORD_MARGIN;
  const inside = clamp(x, half, Math.max(half, view.width - half));
  const risen = y - age * RISE;

  ctx.globalAlpha = clamp((1 - age) * 3.2);
  ctx.lineWidth = pixels * 0.28;
  ctx.strokeStyle = PLUM;
  ctx.strokeText(text, inside, risen);
  ctx.fillStyle = colour;
  ctx.fillText(text, inside, risen);
}

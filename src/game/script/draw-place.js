// Draws the place: the field, the road, the canyon and the bridge.

/* ---------- the ground ---------- */
// It never moves, so it is drawn only once for every size of screen, on a canvas of its own, and then copied.
let ground = null;
function forgetGround() {
  ground = null;
}

function drawGround() {
  ground ??= paintGround();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(ground, 0, 0);
  ctx.restore();
}

function paintGround() {
  const picture = document.createElement('canvas');
  picture.width = canvas.width;
  picture.height = canvas.height;
  const c = picture.getContext('2d');
  c.scale(view.pixelRatio, view.pixelRatio);
  paintField(c);
  paintRoad(c);
  paintStones(c);
  paintCanyon(c);
  return picture;
}

// shades(c, 10, 90, [[0, 'red'], [1, 'blue']]): red at y = 10, blue at y = 90
function shades(c, top, bottom, stops) {
  const gradient = c.createLinearGradient(0, top, 0, bottom);
  for (const [at, colour] of stops) gradient.addColorStop(at, colour);
  return gradient;
}

function paintField(c) {
  const { width, horizon, bridge } = view;
  const [far, middle, near] = colours().field;
  c.fillStyle = shades(c, horizon, bridge, [
    [0, far],
    [0.25, middle],
    [1, near],
  ]);
  c.fillRect(0, horizon, width, bridge - horizon);
}

function paintRoad(c) {
  const { middle, horizon, bridge } = view;
  const { roadside, road, strip } = colours();
  // A piece of the road, from one progress to another
  const piece = (from, to, wider = 1) => {
    const far = halfRoadAt(from) * wider;
    const near = halfRoadAt(to) * wider;
    c.beginPath();
    c.moveTo(middle - far, yAt(from));
    c.lineTo(middle + far, yAt(from));
    c.lineTo(middle + near, yAt(to));
    c.lineTo(middle - near, yAt(to));
    c.fill();
  };
  c.fillStyle = roadside;
  piece(0, 1, 1.05);
  c.fillStyle = shades(c, horizon, bridge, [
    [0, road[0]],
    [1, road[1]],
  ]);
  piece(0, 1);
  c.fillStyle = strip;
  c.globalAlpha = 0.8;
  piece(CLOSE, 1);
  c.globalAlpha = 1;

  // The broken lines between the lanes. Near the bridge they are longer and wider.
  c.strokeStyle = '#ffffffa0';
  for (const lane of [-0.5, 0.5]) {
    for (let i = 0; i < 8; i++) {
      const from = Math.pow(i / 8, 1.5);
      const to = Math.pow((i + 0.45) / 8, 1.5);
      c.lineWidth = 1.5 + 4 * to;
      lines(c, [[xAt(lane, from), yAt(from), xAt(lane, to), yAt(to)]]);
    }
  }
}

// Stones and cactuses beside the road. They only look random: the same seed always gives the same places.
function paintStones(c) {
  let seed = 7;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const { stones } = colours();
  for (let i = 0; i < 46; i++) {
    const progress = Math.pow(next(), 0.8) * 0.97;
    const side = next() < 0.5 ? -1 : 1;
    const x = view.middle + side * (halfRoadAt(progress) * 1.12 + next() * view.width * 0.5);
    const y = yAt(progress);
    const size = (4 + next() * 10) * depth(progress);
    c.fillStyle = stones[i % 3 ? 0 : 1];
    dome(c, x, y, size * 1.5, size * 0.9);
    if (i % 5 === 0) paintCactus(c, x, y, size);
  }
}
function paintCactus(c, x, y, size) {
  c.strokeStyle = '#2fa866';
  c.lineCap = 'round';
  c.lineWidth = size * 0.8;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x, y - size * 3.6);
  c.moveTo(x, y - size * 1.5);
  c.lineTo(x + size * 1.5, y - size * 1.5);
  c.lineTo(x + size * 1.5, y - size * 2.6);
  c.stroke();
}

function paintCanyon(c) {
  const { width, height, bridge } = view;
  const { canyon, edge, river } = colours();
  const deep = height - bridge;
  c.fillStyle = shades(c, bridge, height, [
    [0, canyon[0]],
    [0.5, canyon[1]],
    [1, canyon[2]],
  ]);
  c.fillRect(0, bridge, width, deep);
  c.fillStyle = edge;
  c.fillRect(0, bridge - 2, width, 6 + height * 0.005);

  // waves
  c.fillStyle = river;
  c.globalAlpha = 0.5;
  for (let i = 0; i < 5; i++) {
    const y = bridge + deep * (0.2 + i * 0.17);
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= width + 40; x += 40) c.lineTo(x, y + Math.sin(x * 0.013 + i * 2) * 5);
    c.lineTo(width, y + 8);
    c.lineTo(0, y + 8);
    c.fill();
  }
  c.globalAlpha = 1;
}

/* ---------- the rule on the road ---------- */
// The rule stands on the sign, but people look at the bridge. So it is painted on the yellow strip too.
function drawRoadWords() {
  if (!game.rule || game.mode === 'title') return;
  const { rule } = game;
  const text = rule.kind === 'place' ? T.rules.place.road(game.places - 1) : rule.road;
  const y = yAt((CLOSE + 1) / 2);
  const room = view.roadWidth * depth(0.9) * 0.94;
  const pixels = Math.min((view.bridge - yAt(CLOSE)) * 0.8, 70);
  const c = ctx;
  c.save();
  c.font = titleFont(pixels);
  const width = c.measureText(text).width;
  c.translate(view.middle, y + pixels * 0.05);
  c.scale(Math.min(1, room / width), 0.82); // long words get narrower
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = colours().paint;
  c.globalAlpha = 0.7;
  c.fillText(text, 0, 0);
  c.restore();
}

/* ---------- the gate ---------- */
// After a proof the caller's own line of code stands across the road: if x < 10 { cross(x) }.
// First the posts are drawn, and after the farthest runners the board, so that they come out from under it.
function drawGate(part) {
  const { gate } = game; // 0 to 1: it falls from the sky and swings a little
  const down = 1 - (1 - gate) ** 2 * Math.cos(gate * 7);
  const halfWidth = view.roadWidth * 0.31;
  const height = view.runnerSize * 0.5 + 12;
  const underSign = view.low ? 0 : view.signEnd + height + 28;
  const y = Math.max(view.horizon + 4, underSign) - (1 - down) * view.horizon * 0.7;
  ctx.save();
  ctx.translate(view.middle, y);
  if (part === 'posts') drawGatePosts(halfWidth, height);
  else drawGateBoard(halfWidth, height);
  ctx.restore();
}

function drawGatePosts(halfWidth, height) {
  ctx.strokeStyle = '#8a5220';
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(6, view.runnerSize * 0.07);
  lines(
    ctx,
    BOTH_SIDES.map((side) => [side * halfWidth, 4, side * halfWidth, -height - 8]),
  );
}

function drawGateBoard(halfWidth, height) {
  const c = ctx;
  const code = game.rule.caller;
  c.font = codeFont(16);
  c.direction = 'ltr';
  const codeWidth = c.measureText(code).width;
  const boardWidth = Math.min(view.width - 16, Math.max(halfWidth * 2 + 34, codeWidth + 26));
  const enlarge = Math.min(1.7, (boardWidth - 24) / codeWidth);
  const boardHeight = 16 * enlarge + 14;
  c.fillStyle = INK;
  c.strokeStyle = '#3ddc84';
  c.lineWidth = 3;
  c.beginPath();
  c.roundRect(-boardWidth / 2, -height - boardHeight / 2, boardWidth, boardHeight, 8);
  c.fill();
  c.stroke();

  // Letter by letter, so that Fira Code doesn't join <= to one sign
  c.translate(0, -height);
  c.scale(enlarge, enlarge);
  c.textAlign = 'left';
  c.textBaseline = 'middle';
  let x = -codeWidth / 2;
  for (const [kind, piece] of codePieces(code)) {
    c.fillStyle = CODE_COLOURS[kind] || '#f6eefc';
    for (const letter of piece) {
      c.fillText(letter, x, 1);
      x += c.measureText(letter).width;
    }
  }
}

/* ---------- the bridge ---------- */
// Where the five planks begin and end, as a share of the way over the bridge. The last one ends outside the picture.
const PLANK_EDGES = [0, 0.15, 0.33, 0.53, 0.76, 1.03];
const plankEdge = (i) => 1 + PLANK_EDGES[i] * 0.5; // the same as a progress

function drawBridge() {
  for (let i = PLANKS - 1; i >= 0; i--) {
    const from = plankEdge(i);
    const to = plankEdge(i + 1);
    const plank = { i, top: yAt(from), bottom: yAt(to) - 5, halfTop: halfRoadAt(from), halfBottom: halfRoadAt(to) };
    plank.height = plank.bottom - plank.top;
    if (game.planks[i]) drawHole(plank, game.planks[i].age);
    else drawPlank(plank);
  }
  for (const side of BOTH_SIDES) drawRope(side);
}

// Two halves fall into the canyon, and broken ends stay
function drawHole({ top, bottom, halfTop, halfBottom, height }, age) {
  const c = ctx;
  if (age < 1.1) {
    for (const side of BOTH_SIDES) {
      c.save();
      c.translate(view.middle + side * halfTop * 0.52, top + age * age * (view.height - view.bridge) * 1.2);
      c.rotate(side * age * 1.3);
      c.scale(1 - age * 0.35, 1 - age * 0.35);
      c.globalAlpha = clamp(1.3 - age);
      c.fillStyle = '#c07f3c';
      c.fillRect(-halfTop * 0.46, 0, halfTop * 0.92, height);
      c.restore();
    }
  }
  c.fillStyle = '#b9763a';
  for (const side of BOTH_SIDES) {
    const x1 = view.middle + side * halfTop;
    const x2 = view.middle + side * halfBottom;
    const end = view.runnerSize * 0.16;
    c.beginPath();
    c.moveTo(x1, top);
    c.lineTo(x1 - side * end, top + 2);
    c.lineTo(x1 - side * end * 0.6, top + height * 0.4);
    c.lineTo(x2 - side * end * 1.2, top + height * 0.7);
    c.lineTo(x2 - side * end * 0.7, bottom);
    c.lineTo(x2, bottom);
    c.fill();
  }
}

function drawPlank(plank) {
  const c = ctx;
  const { i, halfTop, halfBottom, height } = plank;
  const { middle } = view;
  // It bends under a runner, and a mended one comes down from above
  const mending = game.mending[i];
  const down = game.bends[i] * 7 - mending * 46;
  const top = plank.top + down;
  const bottom = plank.bottom + down;
  const shape = (y1, half1, y2, half2) => {
    c.beginPath();
    c.moveTo(middle - half1, y1);
    c.lineTo(middle + half1, y1);
    c.lineTo(middle + half2, y2);
    c.lineTo(middle - half2, y2);
    c.fill();
  };

  c.globalAlpha = 1 - mending * 0.9;
  c.fillStyle = i % 2 ? '#d99a52' : '#e6ab66';
  shape(top, halfTop, bottom, halfBottom);
  if (game.proved) {
    c.globalAlpha = 0.5 * (1 - mending);
    c.fillStyle = '#3ddc84'; // now it is safe
    c.fill();
    c.globalAlpha = 1 - mending * 0.9;
  }
  const front = Math.max(3, height * 0.2);
  c.fillStyle = '#8a5220';
  shape(bottom - front, halfBottom, bottom, halfBottom);

  // nails, and the grain of the wood
  c.fillStyle = '#6b3b14';
  for (const side of BOTH_SIDES) {
    oval(c, middle + side * halfTop * 0.94, top + height * 0.4, 2 + i * 0.7, 2 + i * 0.5);
  }
  c.strokeStyle = '#b9763a';
  c.lineWidth = 1.5 + i * 0.3;
  c.lineCap = 'round';
  lines(
    c,
    [-0.62, -0.1, 0.45].map((k) => {
      const x = middle + halfTop * (k + i * 0.05);
      return [x, top + height * 0.3, x + halfTop * 0.2, top + height * 0.33];
    }),
  );
  if (game.cracks[i]) drawCrack(plank, top, bottom);
  c.globalAlpha = 1;
}

function drawCrack({ halfTop, height }, top, bottom) {
  const c = ctx;
  const { middle } = view;
  c.strokeStyle = '#4a2508';
  c.lineWidth = Math.max(3, height * 0.09);
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(middle - halfTop * 0.12, top);
  c.lineTo(middle + halfTop * 0.02, top + height * 0.3);
  c.lineTo(middle - halfTop * 0.07, top + height * 0.55);
  c.lineTo(middle + halfTop * 0.08, bottom);
  c.moveTo(middle + halfTop * 0.02, top + height * 0.3);
  c.lineTo(middle + halfTop * 0.16, top + height * 0.42);
  c.stroke();
}

// The rope on one side, with its post
function drawRope(side) {
  const c = ctx;
  const { middle, bridge, height, roadWidth, runnerSize } = view;
  const rise = runnerSize * 0.5; // how high the rope hangs
  const x1 = middle + side * roadWidth * 0.55;
  const x2 = middle + side * roadWidth * depth(1.5) * 0.56;
  const y1 = bridge - rise;
  const y2 = height - rise * 0.7;

  c.lineCap = 'round';
  c.strokeStyle = '#ffe9b0';
  c.lineWidth = Math.max(3, runnerSize * 0.05);
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo(mix(x1, x2, 0.5), mix(y1, height, 0.6), x2, y2);
  c.stroke();
  // short ropes hold the planks
  c.lineWidth = Math.max(2, runnerSize * 0.03);
  for (const k of [0.28, 0.6, 0.9]) {
    const x = mix(x1, x2, k);
    const y = mix(y1, y2, k) + Math.sin(k * Math.PI) * (height - bridge) * 0.09;
    lines(c, [[x, y, x - side * 3, y + rise * (1 + k * 0.5)]]);
  }

  // the post, its dark side, and the knot
  const dark = x1 + runnerSize * 0.035;
  const knot = runnerSize * 0.07;
  c.strokeStyle = '#8a5220';
  c.lineWidth = Math.max(8, runnerSize * 0.13);
  lines(c, [[x1, bridge + 6, x1, y1 - 6]]);
  c.strokeStyle = '#6b3b14';
  c.lineWidth = Math.max(3, runnerSize * 0.045);
  lines(c, [[dark, bridge + 6, dark, y1]]);
  c.strokeStyle = '#ffe9b0';
  c.lineWidth = Math.max(4, runnerSize * 0.065);
  lines(c, [[x1 - knot, y1, x1 + knot, y1]]);
}

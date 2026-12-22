// What the player does with the runners: taps, keys, and the proof.

// Which runner is meant? A finger covers a lot, so a tap may miss by some pixels, and the nearest one counts.
function tapAt(x, y) {
  if (!['wave', 'big'].includes(game.mode) || game.ending) return;
  if (game.blocked > 0) return SOUND.dull();

  let nearest = null;
  let nearestRank = Infinity;
  for (const runner of game.runners) {
    if (!(isRunning(runner) || canBeSaved(runner)) || runner.progress <= 0.015) continue;
    // Around the runner lies an oval, at least as wide as a finger. The distance is 1 at its edge.
    const size = view.unit * runner.size * runner.scale;
    const radiusX = Math.max(runner.crowd ? 20 : 33, 29 * size + 8);
    const radiusY = Math.max(runner.crowd ? 24 : 36, 37 * size + 9);
    const distance = Math.hypot((x - runner.x) / radiusX, (y - (runner.y - 27 * size)) / radiusY);
    const rank = distance - (isBad(runner) ? BAD_ONE_FIRST : 0);
    if (distance < 1 && rank < nearestRank) {
      nearestRank = rank;
      nearest = runner;
    }
  }
  if (nearest) touch(nearest);
  else addEffect('ring', 0.25, { x, y, radius: 8 });
}

// The arrow keys hit the first runner in a lane
function pressLane(lane) {
  if (game.ending) return;
  if (game.blocked > 0) return SOUND.dull();
  const inLane = game.runners
    .filter((runner) => isRunning(runner) || canBeSaved(runner))
    .filter((runner) => !runner.cheering && runner.progress > 0.02)
    // The lazy helper walks between two lanes. As long as it is a good one, no key can hit it by mistake.
    .filter((runner) => Math.abs(runner.lane - lane) < (runner.kind === 'lazy' && !isBad(runner) ? 0.3 : 0.55))
    .sort((a, b) => b.progress - a.progress);
  if (!inLane.length) return;
  // In the big stampede nobody can see who is the very first
  const bad = game.mode === 'big' ? inLane.slice(0, 5).find(isBad) : null;
  touch(bad || inLane[0]);
}

function touch(runner) {
  if (game.mode === 'big') return touchInBig(runner);
  if (game.proved) return cheer(runner, POINTS.cheered * multiplier() * doublePoints());
  if (runner.cover > 0.5 && isRunning(runner)) {
    runner.bounce = 0.3;
    say(T.say.hidden, 2);
    return;
  }
  const inLesson = game.scene && !game.hadGift;
  if (inLesson && !isBad(runner)) {
    runner.bounce = 0.3;
    say(T.say.keep3, 99);
    SOUND.dull();
    return;
  }
  if (isBad(runner)) hit(runner);
  else wrongTap(runner);
}

// After the proof nobody has to be stopped. Good ones are happy about a tap, once.
function cheer(runner, points) {
  runner.bounce = 0.3;
  if (isBad(runner) || runner.cheering) return;
  runner.cheering = true;
  game.score += points;
  flyWordFrom(runner, 70, `+${points}`, '#ffe08a', 0.9);
  SOUND.across();
  showNumbers();
}

/* ---------- a right tap ---------- */
function hit(runner) {
  const lastMoment = runner.progress > 1; // it is on the first plank already
  const close = runner.progress > CLOSE;
  let points = POINTS.far;
  if (lastMoment) points = POINTS.saved;
  else if (close) points = POINTS.close;
  else if (runner.progress > HALF_WAY) points = POINTS.halfWay;
  points *= multiplier() * doublePoints();

  // Everyone it knocks over belongs to the same chain
  const chain = { count: 1, multiplier: multiplier(), points, word: null };
  runner.breaks = null;
  bowlOver(runner, chain);
  countRightTap(points);
  let text = `+${points}`;
  if (lastMoment) text = T.pops.saved(points);
  else if (close) text = T.pops.close(points);
  chain.word = flyWordFrom(runner, 70, text, close ? '#ffc633' : '#fff', close ? 1.25 : 1);
  writeProof(close ? PROOF.closeHit : 1);

  game.freeze = Math.max(game.freeze, 0.045);
  game.shake = Math.max(game.shake, 3);
  SOUND.hit(game.combo - 1);
  SOUND.flyAway();
  navigator.vibrate?.(12);
  showNumbers();
}

function bowlOver(runner, chain) {
  enter(runner, 'bowl', 'scared');
  runner.chain = chain;
  runner.cover = 0;
  runner.stopped = false;
  const belly = runner.y - 26 * view.unit * runner.size * runner.scale;
  addDust(runner.x, belly, runner.crowd ? 5 : 9, chain.count > 1 ? '#ffd98f' : '#fff');
}

// Called while a runner rolls back. from: where it was in the last picture
function hitThoseBehind(runner, from) {
  for (const other of game.runners) {
    const isInTheWay =
      other !== runner &&
      isRunning(other) &&
      Math.abs(other.lane - runner.lane) < 0.45 &&
      other.progress <= from &&
      other.progress > runner.progress - 0.05 &&
      other.progress > 0.01;
    if (!isInTheWay) continue;
    if (isBad(other)) knockOver(other, runner.chain);
    else if (!other.bounce) other.bounce = -0.35;
  }
}

function knockOver(runner, chain) {
  chain.count++;
  const points = POINTS.knocked * chain.count * chain.multiplier * doublePoints();
  bowlOver(runner, chain);
  if (game.mode !== 'wave') return;
  countRightTap(points);
  writeProof(1);

  // One word for the whole chain. The new one takes the place of the old one.
  chain.points += points;
  const before = chain.word;
  game.flyingWords = game.flyingWords.filter((word) => word !== before);
  const x = before ? before.x : runner.x;
  const y = before ? risenY(before) : runner.y - 60 * view.unit * runner.size;
  const text = chain.count === 2 ? T.pops.double(chain.points) : T.pops.strike(chain.points);
  chain.word = flyWord(text, x, y, '#ffc633', 1.05 + chain.count * 0.1);

  SOUND.knock(chain.count);
  game.freeze = Math.max(game.freeze, 0.07);
  game.shake = Math.max(game.shake, 3 + chain.count * 2);
  showNumbers();
}

function countRightTap(points) {
  game.caught++;
  game.combo++;
  game.rightInARow++;
  game.score += points;
  game.longestCombo = Math.max(game.longestCombo, game.combo);
  if (game.rightInARow % PACE.rightInARow === 0) game.pace = Math.min(PACE.most, game.pace * PACE.up);
}

/* ---------- a wrong tap ---------- */
// Wild tapping must not help. So it costs half a plank, a piece of the proof and the row, and for a moment no tap counts.
function wrongTap(runner) {
  enter(runner, 'sit', 'sad');
  runner.cover = 0;
  game.wrongTaps++;
  game.combo = 0;
  game.rightInARow = 0;
  const proofIsSafe = game.hadGift && !(game.toldToProve && game.proofParts < PROOF.parts);
  if (!proofIsSafe) game.proofParts = Math.max(0, game.proofParts - PROOF.mistake);
  game.blocked = BLOCKED;
  game.shake = Math.max(game.shake, 5);
  SOUND.oops();
  navigator.vibrate?.([20, 40, 20]);
  flyWordFrom(runner, 70, T.pops.oops, '#ffd1df', 1.1);

  const i = weakestPlank();
  if (game.cracks[i]) {
    game.cracks[i] = false;
    game.planks[i] = { age: 0 };
    SOUND.snap();
  } else {
    game.cracks[i] = true;
  }
  const why = game.rule.yes(runner.values);
  say(T.say.sorry(leftToRight(runner.label.join(' ')), why), 3.5);
  showNumbers();
  if (!planksLeft()) loseGame(runner, why, { wrongTap: true });
}

/* ---------- the proof ---------- */
function writeProof(parts) {
  // In the second wave the last part is a present, so it can't be ready before that
  const most = game.level.gift && !game.hadGift ? PROOF.parts - 1 : PROOF.parts;
  if (game.proved || game.proofParts >= most) return;
  game.proofParts = Math.min(most, game.proofParts + parts);
  if (game.proofParts >= PROOF.parts) {
    SOUND.proofReady();
    say(tapOrKeys(T.say.proofReady), 4);
  }
  showNumbers();
}

function prove() {
  if (game.mode === 'big') return proveInBig();
  if (game.mode !== 'wave' || game.proved || game.proofParts < PROOF.parts || game.ending) return;
  Object.assign(game, {
    proved: true,
    hasUsedProof: true,
    proofParts: 0,
    flowWanted: 1,
    gate: 0.001, // now it begins to fall
    freeze: 0.12,
    shake: 8,
    afterProof: game.rule.runners ? 0 : SENDING.badAfterProof,
    followers: [],
  });
  delete root.dataset.ask;

  // A bad one on the first plank is thrown back, and all others on the road go home
  for (const runner of game.runners.filter(canBeSaved)) {
    runner.breaks = null;
    bowlOver(runner, { count: 1, multiplier: 1, points: 0, word: null });
  }
  SOUND.proved();
  navigator.vibrate?.(40);
  const badOnes = game.runners.filter((runner) => isRunning(runner) && isBad(runner));
  badOnes.forEach(leave);
  game.caught += badOnes.length;
  const count = badOnes.length;
  const points = POINTS.turnedBack * count * (count + 1) * multiplier() * doublePoints();
  game.score += points;
  if (count) {
    const text = T.pops.turnBack(count, grouped(points));
    flyWord(text, view.middle, mix(view.horizon, view.bridge, 0.5), '#a5f0c5', 1.15);
  }
  addEffect('proof', 0.9);
  say(T.say.proved, 6);
  showNumbers();
}

// The big stampede: all 256 numbers of a u8 at once. Nobody can stop 56 bad ones by hand, and that is the point of it.
// game.big.phase: come (they run, and the player taps), stop (Ra stops them), card (two cards explain the proof),
// go (the good ones cross), done.

const BIG_BAD = BIG.runners - BIG.limit;

function startBig() {
  clearRoad();
  game.rule = makeRule('small', BIG.limit);
  game.level = null;
  const wide = view.width >= 700;
  const columns = wide ? 12 : 8;
  game.big = {
    phase: 'come',
    caught: 0,
    across: 0,
    front: -0.02, // the progress of the first row
    rowGap: wide ? 0.06 : 0.046,
    hasRumbled: false,
  };
  shuffle([...Array(BIG.runners).keys()]).forEach((x, i) => {
    const row = Math.floor(i / columns);
    const shift = row % 2 ? 0.22 : -0.22; // every second row stands in the gaps of the one before
    addRunner([x], {
      crowd: true,
      row,
      lane: mix(-1.34, 1.34, ((i % columns) + 0.5 + shift) / columns),
      scale: wide ? 0.4 : 0.46,
      lag: (Math.random() - 0.5) * 0.012,
      progress: -1,
      opacity: 0,
    });
  });
  game.watched -= BIG.runners; // the last card counts only the runners of the five waves
  game.proofParts = 0;
  setMode('big');
  game.tempo = 150;
  showSign();
  showNumbers();
  say(T.say.allAtOnce, 3);
}

function stepBig(dt) {
  const { big } = game;
  if (big.phase === 'come') comeCloser(big, dt);
  if (big.phase === 'go') {
    big.front += dt * BIG.speedAfterProof;
    const someLeft = game.runners.some((runner) => isRunning(runner) || runner.state === 'cross');
    if (!someLeft) {
      big.phase = 'done';
      inSeconds(0.5, celebrate);
    }
  }
  for (const runner of game.runners.filter(isRunning)) {
    runner.progress = big.front - runner.row * big.rowGap + runner.lag;
    runner.opacity = clamp(runner.progress * 40);
    if (big.phase === 'go' && runner.progress >= 1) crossInBig(runner, big);
  }
}

function comeCloser(big, dt) {
  big.front += dt * (saved.slow ? BIG.slowerSpeed : BIG.speed);
  // The ground rumbles with every second half beat
  const onBeat = game.halfBeats % 2 === 1;
  if (onBeat && !big.hasRumbled) {
    SOUND.rumble();
    game.shake = Math.max(game.shake, 2 + big.front * 5);
  }
  big.hasRumbled = onBeat;
  if (big.front < BIG.stopAt) return;

  big.phase = 'stop';
  for (const runner of game.runners) runner.stopped = true;
  game.proofParts = PROOF.parts;
  root.dataset.ask = '1';
  SOUND.whistle();
  showNumbers();
  say(T.say.stop(big.caught), 999);
}

function touchInBig(runner) {
  const { big } = game;
  if (big.phase === 'come' && isBad(runner)) {
    bowlOver(runner, { count: 1, multiplier: 1, points: 0, word: null });
    big.caught++;
    game.score += POINTS.big;
    flyWord(`+${POINTS.big}`, runner.x, runner.y - 34, '#fff', 0.8);
    SOUND.hit(big.caught);
    game.shake = 3;
    showNumbers();
  } else if (big.phase === 'come') {
    runner.bounce = 0.3;
    runner.mood = 'sad';
    SOUND.oops();
    game.blocked = BIG.blocked;
    say(T.say.smallerThan200(runner.values[0]), 1.5);
    showNumbers();
  } else if (big.phase === 'go' && !isBad(runner) && !runner.cheering) {
    runner.cheering = true;
    runner.bounce = 0.3;
    game.score += POINTS.bigCheered;
    flyWord(`+${POINTS.bigCheered}`, runner.x, runner.y - 34, '#ffe08a', 0.8);
    SOUND.across();
    showNumbers();
  }
}

// The button first shows that the program doesn't build: cross(x) without an if
function proveInBig() {
  if (game.big.phase !== 'stop') return;
  game.big.phase = 'card';
  SOUND.doesNotBuild();
  openCard('fail');
}

// Then the player has put in the if, and the road is open
function openRoad() {
  closeCard();
  setMode('big');
  Object.assign(game.big, { phase: 'go', across: 0 });
  Object.assign(game, { proved: true, gate: 0.001, proofParts: 0, shake: 10 });
  SOUND.proved();
  addEffect('proof', 0.9);
  say(T.say.openRoad, 99);
  showNumbers();
  for (const runner of game.runners.filter(isRunning)) {
    runner.stopped = false;
    runner.mood = '';
    if (isBad(runner)) {
      leave(runner);
      runner.age = -Math.random() * 0.5; // not all at the same moment
    }
  }
}

function crossInBig(runner, big) {
  enter(runner, 'cross');
  runner.hasCrossed = true;
  big.across++;
  game.score += POINTS.bigAcross;
  if (big.across % 4 === 0) SOUND.acrossBig(big.across);
  showNumbers();
}

function celebrate() {
  addConfetti(170);
  SOUND.won();
  saved.big = true;
  saved.best = Math.max(saved.best, game.score);
  keep();
  openCard('end');
}

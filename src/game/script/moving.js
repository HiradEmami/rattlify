// What happens while time goes by. dt is always the time since the last picture, in seconds.

function step(dt) {
  game.clock += dt;
  game.redFlash = Math.max(0, game.redFlash - dt * 1.8);
  game.shake = Math.max(0, game.shake - dt * 40);
  for (const word of game.flyingWords) word.age += dt;
  game.flyingWords = game.flyingWords.filter((word) => word.age < 1);
  if (game.freeze > 0) {
    game.freeze -= dt;
    return;
  }

  doWhatIsDue();
  game.blocked = Math.max(0, game.blocked - dt);
  game.flow += (game.flowWanted - game.flow) * Math.min(1, dt * 6);
  if (game.gate) game.gate = Math.min(1, game.gate + dt * 2.6);
  stepMusic(dt);
  stepPlanks(dt);

  if (game.mode === 'wave') {
    sendRunners(dt);
    remindOfProof(dt);
  } else if (game.mode === 'big') {
    stepBig(dt);
  } else if (game.mode === 'title' && !lessMotion.matches) {
    playAlone(dt);
  }

  // Behind a card only those who are in the air go on
  const held = game.mode === 'card';
  const faster = game.proved && game.mode === 'wave' ? FASTER_AFTER_PROOF : 1;
  for (const runner of game.runners) {
    if (held && ['run', 'cross'].includes(runner.state)) continue;
    moveRunner(runner, dt, dt * game.flow * faster);
  }
  game.runners = game.runners.filter((runner) => !isGone(runner));
  moveEffects(dt);
}

function doWhatIsDue() {
  const isDue = ([time]) => time <= game.clock;
  const due = game.later.filter(isDue);
  game.later = game.later.filter((one) => !isDue(one));
  for (const [, what] of due) what();
}

function stepMusic(dt) {
  const halfBeat = 30 / game.tempo;
  game.sinceHalfBeat += dt;
  if (game.sinceHalfBeat < halfBeat) return;
  game.sinceHalfBeat %= halfBeat;
  playMusic(game.halfBeats);
  game.halfBeats++;
}

function stepPlanks(dt) {
  for (let i = 0; i < PLANKS; i++) {
    if (game.planks[i]) game.planks[i].age += dt;
    game.bends[i] = Math.max(0, game.bends[i] - dt * 5);
    game.mending[i] = Math.max(0, game.mending[i] - dt * 2.4);
  }
}

/* ---------- the runners ---------- */
// roadTime: the same as dt, but slower in slow motion and faster after the proof
function moveRunner(runner, dt, roadTime) {
  runner.age += dt;
  // After a touch the body swings back to its usual height
  if (runner.bounce > 0) runner.bounce = Math.max(0, runner.bounce - dt);
  else runner.bounce = Math.min(0, runner.bounce + dt);

  MOVES[runner.state](runner, dt, roadTime);
  if (runner.state !== 'toss') place(runner);
}

// Such a runner will not be seen again
function isGone(runner) {
  if (runner.flownAway || runner.progress > 1.56) return true;
  return runner.opacity <= 0 && (!runner.crowd || runner.state === 'leave');
}

function enter(runner, state, mood = runner.mood) {
  runner.state = state;
  runner.mood = mood;
  runner.age = 0;
}

// -1 or 1: the nearer side of the road
function nearerSide(runner) {
  if (runner.lane < -0.2) return -1;
  if (runner.lane > 0.2) return 1;
  return randomOf([-1, 1]);
}

// One function for every state of a runner
const MOVES = {
  run(runner, dt, roadTime) {
    if (runner.stopped) return;
    if (runner.crowd) {
      runner.phase += dt * 13; // where it is says stepBig() in finale.js
      return;
    }
    runner.time += roadTime / runner.seconds;
    runner.progress = progressAfter(runner.time);
    runner.phase += roadTime * ({ sprint: 19, lazy: 7 }[runner.kind] ?? 12);
    if (runner.kind === 'umbrella') runner.cover = clamp((0.42 - runner.progress) * 7);
    if (runner.kind === 'hop') maybeChangeLane(runner);
    if (runner.changesTo !== null) changeLane(runner, roadTime);

    const atGate = game.mode === 'wave' && game.proved && runner.progress > 0.03;
    if (atGate && isBad(runner)) {
      leave(runner);
      game.score += POINTS.turnedBackLater;
      SOUND.dull();
      showNumbers();
    } else if (runner.progress >= 1) {
      arrive(runner);
    }
  },

  cross(runner, dt, roadTime) {
    runner.progress += (runner.breaks === null ? 0.6 : 0.42) * roadTime;
    runner.phase += roadTime * 13;
    let overHole = null; // how far it is over a hole, from 0 to 1
    for (let i = 0; i < PLANKS; i++) {
      const from = plankEdge(i);
      const to = plankEdge(i + 1);
      if (runner.progress <= from || runner.progress >= to) continue;
      if (game.planks[i]) overHole = (runner.progress - from) / (to - from);
      else game.bends[i] = Math.max(game.bends[i], 0.8);
      if (runner.breaks === i && runner.progress > mix(from, to, 0.4)) {
        breakPlank(runner);
        break;
      }
    }
    const jumps = runner.state === 'cross' && overHole !== null;
    runner.hop = jumps ? Math.sin(overHole * Math.PI) * 26 : 0;
  },

  // It was hit and rolls back up the road. Bad ones in its way are knocked over, good ones only duck.
  bowl(runner, dt) {
    const from = runner.progress;
    runner.progress -= dt * 1.9;
    runner.spin -= dt * 15;
    runner.hop = Math.abs(Math.sin(runner.age * 9)) * 16 + 6;
    runner.phase += dt * 9;
    if (!runner.crowd) hitThoseBehind(runner, from);
    if (runner.progress < 0.03) {
      enter(runner, 'toss');
      const { x, y, size } = runner;
      runner.tossedFrom = { x, y, size };
      runner.side = nearerSide(runner) * (0.8 + Math.random() * 0.35);
      MOVES.toss(runner, dt);
    }
  },

  // From the horizon it flies out of the picture, and becomes a star
  toss(runner, dt) {
    const share = clamp(runner.age / 0.62);
    const from = runner.tossedFrom;
    runner.phase += dt * 9;
    runner.spin -= dt * 14;
    runner.x = from.x + runner.side * view.width * 0.34 * share;
    runner.y = from.y - Math.sin(share * 1.5) * view.horizon * (view.tall ? 0.66 : 0.84);
    runner.size = from.size * (1 - share * 0.82);
    if (share < 1) return;
    runner.flownAway = true;
    addEffect('star', 0.5, { x: runner.x, y: runner.y - 20 * view.unit * runner.size });
    SOUND.star();
  },

  // A good one that was tapped sits on the road for a second, and then goes home
  sit(runner) {
    if (runner.age > 1) leave(runner);
  },

  leave(runner, dt) {
    if (runner.age <= 0) return; // in the big stampede they don't all leave at once
    runner.lane += runner.side * dt * (runner.crowd ? 1.5 : 1.2);
    runner.phase += dt * 10;
    if (Math.abs(runner.lane) > 1.75) runner.opacity -= dt * 3;
  },

  fall(runner, dt) {
    const parachute = runner.age > PARACHUTE_AFTER;
    runner.fallSpeed = parachute ? mix(runner.fallSpeed, 70, Math.min(1, dt * 7)) : runner.fallSpeed + dt * 1500;
    runner.drop += runner.fallSpeed * dt;
    runner.phase += dt * 6;
    runner.spin = parachute ? Math.sin(runner.age * 3) * 0.18 : 0;
    if (runner.age > 2) runner.opacity -= dt * 2;
  },
};

function leave(runner) {
  enter(runner, 'leave', 'sad');
  runner.cover = 0;
  runner.side = nearerSide(runner);
}

/* ---------- changing lanes ---------- */
// Once, if the other lane is free
function maybeChangeLane(runner) {
  if (runner.hasHopped || runner.progress <= 0.3) return;
  runner.hasHopped = true;
  const to = runner.lane === 0 ? randomOf([-1, 1]) : 0;
  const isInTheWay = (other) =>
    other !== runner &&
    isRunning(other) &&
    Math.abs(other.lane - to) < 0.6 &&
    Math.abs(other.progress - runner.progress) < 0.2;
  if (game.runners.some(isInTheWay)) return;
  Object.assign(runner, { changesFrom: runner.lane, changesTo: to, changed: 0 });
  SOUND.hop();
}
function changeLane(runner, roadTime) {
  runner.changed = Math.min(1, runner.changed + roadTime * 2.4);
  runner.lane = mix(runner.changesFrom, runner.changesTo, runner.changed);
  runner.hop = Math.sin(runner.changed * Math.PI) * 22;
  if (runner.changed === 1) {
    runner.changesTo = null;
    runner.hop = 0;
  }
}

/* ---------- at the bridge ---------- */
function arrive(runner) {
  if (isBad(runner)) {
    enter(runner, 'cross', 'angry');
    runner.breaks = weakestPlank();
    return;
  }
  enter(runner, 'cross');
  runner.hasCrossed = true;
  const lazy = runner.kind === 'lazy';
  const points = (lazy ? POINTS.lazyAcross : POINTS.across) * multiplier() * doublePoints();
  game.across++;
  game.rightInARow++;
  game.score += points;
  SOUND.across();
  flyWordFrom(runner, 72, lazy ? T.pops.lazy(points) : `+${points}`, '#a5f0c5', lazy ? 1.1 : 0.8);
  if (lazy && !game.proved && !game.hasMetLazyHelper) {
    game.hasMetLazyHelper = true;
    say(T.say.lazy(points), 3.5);
  }
  showNumbers();
}

// The bridge doesn't check anybody. A bad one breaks the plank under it.
function breakPlank(runner) {
  const i = runner.breaks;
  const isHole = game.planks[i]; // another one has just broken it
  enter(runner, 'fall', 'scared');
  runner.fallSpeed = -120; // first it jumps
  game.missed++;
  game.combo = 0;
  game.rightInARow = 0;
  showNumbers();
  if (isHole) return;

  game.planks[i] = { age: 0 };
  game.cracks[i] = false;
  game.pace = Math.max(PACE.least, game.pace * PACE.down);
  game.freeze = 0.5;
  game.shake = 14;
  game.redFlash = 1;
  SOUND.snap();
  navigator.vibrate?.([60, 30, 90]);
  say('');
  inSeconds(1, () => say(T.say.unchecked(game.rule.no(runner.values)), 4.5));
  showNumbers();
  if (!planksLeft()) loseGame(runner, game.rule.no(runner.values));
}

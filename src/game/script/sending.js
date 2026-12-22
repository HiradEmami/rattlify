// Sends the runners: who comes next, when, in which lane and with which number.

// How much of the wave is over, from 0 to 1
const waveShare = () => clamp((game.rule.runners ? game.sent : game.across) / game.need);

// How long a runner is on the road. Players who do well get faster ones.
const roadSeconds = (seconds) => seconds / game.pace / (saved.slow ? SLOWER : 1);

// Is the beginning of the lane free, so that nobody runs into somebody else? gap: in seconds
function isLaneFree(lane, gap) {
  const inTheWay = (runner) =>
    isRunning(runner) &&
    runner.kind !== 'lazy' &&
    Math.abs(runner.lane - lane) < 0.7 &&
    runner.time * runner.seconds < gap;
  return !game.runners.some(inTheWay);
}
const usualGap = () => (view.low ? SENDING.gapOnLowScreen : SENDING.gap);

// Numbers that nobody on the road has already, if there are any. make: the rule's good() or bad()
function newValues(make) {
  let values;
  for (let i = 0; i < 6; i++) {
    values = make();
    const label = game.rule.label(values).join();
    if (!game.runners.some((runner) => isRunning(runner) && runner.label.join() === label)) break;
  }
  return values;
}

/* ---------- one runner ---------- */
function sendRunner() {
  const { level } = game;
  const share = waveShare();
  const seconds = roadSeconds(mix(level.seconds[0], level.seconds[1], share));
  if (game.followers.length) return sendFollower(seconds);

  const lanes = shuffle([-1, 0, 1]).filter((lane) => isLaneFree(lane, usualGap()));
  const most =
    (level.badShare < SENDING.fewBad ? SENDING.onRoadFewBad : SENDING.onRoad) -
    (view.low ? SENDING.lessOnLowScreen : 0);
  if (!lanes.length || game.runners.filter(isRunning).length >= most) return;
  game.due -= 1;
  game.sent++;

  if (!game.lazySent && share > SENDING.lazyAt) return sendLazyHelper(seconds);

  const bad = chooseBad();
  const values = chooseValues(bad);
  const { kind, lane } = chooseKind(lanes);
  addRunner(values, { lane, seconds, kind });

  const mayBeFollowed = bad && !kind && !game.rule.runners && !game.proved;
  if (mayBeFollowed && chance(SENDING.followers)) {
    const gap = SENDING.followerGap * (saved.slow ? SENDING.slowerFollowerGap : 1);
    const count = chance(SENDING.twoFollowers) ? 2 : 1;
    game.followers = [1, 2].slice(0, count).map((n) => ({ lane, at: game.clock + n * gap }));
  }
}

// Sometimes more bad ones come in the same lane: hit the first, and it knocks over the others
function sendFollower(seconds) {
  const [{ lane, at }] = game.followers;
  if (game.clock < at) return;
  game.followers.shift();
  addRunner(newValues(game.rule.bad), { lane, seconds });
  game.sent++;
}

// The lazy helper does just enough: it wears the last number that is still allowed
function sendLazyHelper(seconds) {
  game.lazySent = true;
  const { lazy } = game.rule;
  const values = lazy === 'last place' ? [game.places - 1] : lazy;
  addRunner(values, { lane: randomOf([-0.5, 0.5]), seconds, kind: 'lazy' });
  SOUND.giggle();
}

function chooseBad() {
  let bad = chance(game.level.badShare);
  if (!game.rule.runners) {
    if (game.sameInARow >= SENDING.badInARow) bad = false;
    if (game.sameInARow <= -SENDING.goodInARow) bad = true;
    if (game.proved && game.afterProof > 0) {
      game.afterProof--;
      bad = game.afterProof % 2 === 1;
    }
  }
  game.sameInARow = bad ? Math.max(1, game.sameInARow + 1) : Math.min(-1, game.sameInARow - 1);
  return bad;
}

// First the numbers that have to come in this wave
function chooseValues(bad) {
  const i = game.must.findIndex((values) => game.rule.ok(values) !== bad);
  if (i >= 0) return game.must.splice(i, 1)[0];
  return newValues(bad ? game.rule.bad : game.rule.good);
}

function chooseKind(lanes) {
  const ordinary = { kind: '', lane: lanes[0] };
  let luck = Math.random();
  if (game.sent <= SENDING.specialAfter) return ordinary;
  for (const [kind, share] of Object.entries(game.level.kinds)) {
    if (luck >= share) {
      luck -= share;
      continue;
    }
    if (kind !== 'sprint') return { kind, lane: lanes[0] };
    const free = lanes.find((lane) => isLaneFree(lane, SENDING.gapForSprint));
    if (free === undefined) return ordinary;
    SOUND.sprint();
    return { kind, lane: free };
  }
  return ordinary;
}

/* ---------- a wave ---------- */
// Called for every picture. dt: the seconds since the one before
function sendRunners(dt) {
  if (game.ending) return;
  if (game.scene) return game.scene(dt);
  const { level, rule } = game;
  const share = waveShare();
  const goodOnRoad = game.runners.filter((runner) => isRunning(runner) && !isBad(runner)).length;
  const moreToCome = rule.runners
    ? game.sent < game.need
    : game.across + goodOnRoad < game.need || (game.proved && game.afterProof > 0);
  game.rush = share > SENDING.rushMusic && moreToCome;

  if (shouldBoxesFall(share)) dropBoxes(level.drop.places);
  if (level.gift && !game.hadGift && !game.proved && share >= GIFT.share) return giveProof();

  if (moreToCome) {
    const rushing = clamp((share - SENDING.rushFrom) / SENDING.rushGrows);
    const rate = mix(level.rate[0], level.rate[1], rushing);
    game.due = Math.min(game.due + rate * dt * (game.proved ? SENDING.afterProof : 1), 1.6);
    if (game.followers.length || game.due >= 1) sendRunner();
  } else if (isRoadBoring()) {
    sendFillers(dt);
  } else if (!game.runners.some((runner) => ['run', 'cross', 'fall', 'bowl'].includes(runner.state))) {
    endWave();
  }
}

// The last good ones still have a long way to go, and the player has nothing to do
function isRoadBoring() {
  const farAway = (runner) => isRunning(runner) && !isBad(runner) && runner.progress < 0.45;
  return !game.rule.runners && !game.proved && planksLeft() > 3 && game.runners.some(farAway);
}
function sendFillers(dt) {
  const { level } = game;
  game.due = Math.min(game.due + level.rate[1] * SENDING.fillers * dt, 1.2);
  if (game.due < 1) return;
  const lane = shuffle([-1, 0, 1]).find((one) => isLaneFree(one, SENDING.gap));
  if (lane === undefined) return;
  game.due -= 1;
  addRunner(newValues(game.rule.bad), { lane, seconds: roadSeconds(level.seconds[1]) });
}

// Boxes fall off the list on the sign. Nobody should be close to the bridge whose place is gone then.
function shouldBoxesFall(share) {
  const { drop } = game.level;
  if (!drop || game.boxesFell || share < drop.share) return false;
  return !game.runners.some((runner) => isRunning(runner) && runner.progress > 0.5 && runner.values[0] >= drop.places);
}
function dropBoxes(places) {
  game.boxesFell = true;
  game.places = places;
  showSign({ jolt: true });
  game.freeze = Math.max(game.freeze, 0.4);
  SOUND.snap();
  say(T.say.boxesFell(places - 1), 4);
}

/* ---------- two scenes ---------- */
// The very first seconds of the first game: one that may not cross, and one that may
function firstLesson() {
  let part = 'send 42';
  game.scene = () => {
    if (part === 'send 42') {
      game.pupil = addRunner([42], { seconds: 2.6 });
      say(T.rules.small.no(42, 10), 99);
      part = 'wait for the tap';
    }
    if (part === 'wait for the tap' && isRunning(game.pupil)) {
      if (game.pupil.progress > 0.55 && !game.pupil.stopped) {
        game.pupil.stopped = true;
        say(tapOrKeys(T.say.stop42), 99);
      }
    } else if (part === 'wait for the tap') {
      game.pupil = null;
      addRunner([3], { seconds: 3.2 });
      say(T.say.let3Cross, 99);
      part = 'let 3 cross';
    }
    if (part === 'let 3 cross' && game.across) {
      saved.taught = true;
      keep();
      say(T.say.lessonDone, 6);
      inSeconds(0.8, () => {
        game.scene = null;
      });
      part = 'over';
    }
  };
}

// In the second wave the first proof is a present, and then come more runners than two hands can stop
function giveProof() {
  game.hadGift = true;
  game.followers = [];
  game.proofParts = PROOF.parts;
  showNumbers();
  SOUND.proofReady();
  say(T.say.proofAsGift, 9);

  let sent = 0;
  let next = game.clock + GIFT.wait;
  game.scene = () => {
    if (sent < GIFT.runners && game.clock >= next) {
      const make = sent % 5 === 3 ? game.rule.good : game.rule.bad;
      addRunner(newValues(make), { lane: (sent % 3) - 1, seconds: GIFT.seconds });
      sent++;
      next = game.clock + GIFT.gap;
      SOUND.step();
    }
    const badOnes = game.runners.filter((runner) => isRunning(runner) && isBad(runner));
    const allSent = sent === GIFT.runners;
    const close = badOnes.some((runner) => runner.progress > 0.5);
    const askAgain = game.toldToProve && !game.proved && badOnes.length > 0 && $('#say').hidden;
    if ((allSent && close && !game.toldToProve) || askAgain) {
      game.toldToProve = true;
      game.flowWanted = GIFT.flow;
      root.dataset.ask = '1';
      say(tapOrKeys(T.say.tooMany), 99);
    }
    if (game.proved || (allSent && !badOnes.length)) {
      game.scene = null;
      game.flowWanted = 1;
      delete root.dataset.ask;
    }
  };
}

// Who has never used a proof hears about it again and again
function remindOfProof(dt) {
  const busy = game.hasUsedProof || game.proved || game.scene || game.ending || game.proofParts < PROOF.parts;
  if (busy) {
    game.sinceReminder = PROOF.remindEvery - PROOF.remindFirst;
    return;
  }
  game.sinceReminder += dt;
  if (game.sinceReminder > PROOF.remindEvery) {
    game.sinceReminder = 0;
    say(tapOrKeys(T.say.proofStillReady), 4);
  }
}

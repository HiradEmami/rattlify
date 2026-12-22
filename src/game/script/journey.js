// The steps of a game: five waves, the big stampede, and then endless rounds. Between them stand the cards.

function startGame() {
  startAudio();
  clearGame();
  Object.assign(game, {
    wave: 0,
    round: 0,
    lastKinds: [],
    jokes: [],
    hasUsedProof: false,
    hasMetLazyHelper: false,
    watched: 0,
    caught: 0,
    missed: 0,
    wrongTaps: 0,
    longestCombo: 0,
  });
  nextSign();
}

function startEndless(score) {
  startAudio();
  clearGame();
  Object.assign(game, {
    round: 1,
    score,
    bestBefore: saved.best,
    lastKinds: [],
    jokes: [],
    hasUsedProof: true,
    longestCombo: 0,
  });
  nextSign();
}

// Only the endless rounds count for the best score, and the end of the big stampede
function keepBestScore() {
  if (!game.round || game.score <= saved.best) return;
  saved.best = game.score;
  keep();
}

function nextSign() {
  game.scoreAtStart = game.score;
  keepBestScore();
  if (game.round) {
    openCard('pick');
  } else if (game.wave < WAVES.length) {
    setLevel(WAVES[game.wave]);
    openCard('sign');
  } else {
    game.rule = makeRule('small', BIG.limit);
    openCard('big');
  }
}

// One of the two signs in the endless rounds. Every round is a little faster.
function chooseSign(offer) {
  const faster = Math.max(ENDLESS_FASTEST, ENDLESS_FASTER ** (game.round - 1));
  const [kind] = offer.rule;
  game.mistakesBefore = game.missed + game.wrongTaps;
  setLevel({
    ...offer,
    seconds: offer.seconds.map((seconds) => seconds * faster),
    rate: offer.rate.map((rate) => rate / faster),
  });
  if (game.rule.joke) game.jokes.push(kind);
  const isKnown = game.rule.joke || saved.knows.includes(kind);
  if (isKnown) startWave();
  else openCard('sign'); // a new kind of rule is explained once
}

function startWave() {
  closeCard();
  clearRoad();
  if (game.level.gift) game.proofParts = Math.min(game.proofParts, PROOF.parts - 1);
  setMode('wave');
  const faster = game.round ? 24 + game.round * 4 : game.wave * 7;
  game.tempo = Math.min(152, 104 + faster);
  game.due = SENDING.start;
  SOUND.go();
  showSign();
  showNumbers();
  const isVeryFirst = !game.wave && !game.round && !saved.taught;
  if (isVeryFirst) firstLesson();
  else if (game.round) say(game.rule.joke ? game.rule.explain : '', 4);
  else say(T.say.waves[game.wave], 4);
}

function endWave() {
  game.ending = true;
  game.rush = false;
  const { after } = game.rule; // a joke is explained, and that takes longer to read
  if (after) say(after, 7);
  else say(game.proved ? T.say.didNotLook : randomOf(T.say.wellDone), 4);
  let wait = game.proved ? 1.3 : 0.8;
  if (after) wait = 4;

  // Every one of the five waves mends a plank, and every endless round without a mistake
  const deserved = !game.round || game.missed + game.wrongTaps === game.mistakesBefore;
  const needed = game.planks.some(Boolean) || game.cracks.some(Boolean);
  const mends = deserved && needed;
  inSeconds(wait, () => {
    if (mends) mendBridge();
    inSeconds(mends ? 1.2 : 0.3, goOn);
  });
}

function mendBridge() {
  const i = game.planks.findIndex(Boolean);
  game.cracks.fill(false);
  if (i >= 0) {
    game.planks[i] = null;
    game.mending[i] = 1;
  }
  SOUND.mend();
  if (game.round) say(T.say.mendedRound);
  else say(i >= 0 ? T.say.mendedPlank : T.say.mendedCracks);
  showNumbers();
}

function goOn() {
  if (game.round) {
    game.lastKinds = [game.rule.kind, ...game.lastKinds].slice(0, 2);
    game.round++;
  } else {
    game.wave++;
  }
  nextSign();
}

// The last plank is gone. why: the sentence that says what was wrong
function loseGame(runner, why, { wrongTap = false } = {}) {
  game.ending = true;
  game.flowWanted = 0.25;
  game.lostBy = { label: runner.label, why, wrongTap };
  SOUND.lost();
  inSeconds(1.5, () => {
    keepBestScore();
    game.newBest = game.score > game.bestBefore;
    openCard('lost');
  });
}

// The same wave once more with a whole bridge, or new endless rounds
function tryAgain() {
  const score = game.scoreAtStart;
  clearGame();
  if (game.round) return startEndless(0);
  game.score = score;
  setLevel(WAVES[game.wave]);
  startWave();
}

/* ---------- the title ---------- */
function showTitle() {
  keepBestScore();
  closeCard();
  clearGame();
  Object.assign(game, { wave: 0, round: 0, level: null });
  setMode('title');
  showFirstScreen();
  if (lessMotion.matches) standStill();
  view.width = 0; // so that fitPage() puts everybody in a new place
  fitPage();
}

// Behind the title a game plays itself, and it never ends
function playAlone(dt) {
  if (!game.level) setTitleLevel();
  game.due = Math.min(1.5, game.due + dt * 0.9);
  if (game.followers.length || game.due >= 1) sendRunner();
  for (const runner of game.runners) {
    const isClose = runner.progress > 0.6 + runner.coat * 0.06;
    if (isRunning(runner) && isBad(runner) && isClose) {
      bowlOver(runner, { count: 1, multiplier: 1, points: 0, word: null });
    }
  }
}

// For those who want less motion: a picture of three runners
function standStill() {
  setTitleLevel();
  addRunner([7], { lane: 1, progress: 0.3, stopped: true });
  addRunner([3], { lane: -1, progress: 0.5, stopped: true });
  addRunner([42], { lane: 0, progress: 0.78, stopped: true });
}
function setTitleLevel() {
  setLevel({ ...WAVES[0], need: Infinity });
  game.lazySent = true;
}

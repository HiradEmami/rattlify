// Everything that is going on at this moment. Drawing reads it, and the clock, the taps and the buttons change it.

const wholeBridge = () => ({
  planks: Array(PLANKS).fill(null), // null is a whole plank. A broken one is { age }, the seconds since it broke.
  cracks: Array(PLANKS).fill(false), // a plank with a crack breaks at the next mistake
  bends: Array(PLANKS).fill(0), // how much it bends under a runner, from 1 to 0
  mending: Array(PLANKS).fill(0), // a mended plank comes down from above, from 1 to 0
});

const game = {
  mode: 'title', // title, card, wave, big (the big stampede) or pause. The stylesheet shows and hides things by it.
  card: '', // the card that was shown last, see cards.js
  wave: 0, // 0 to 4 are the five waves, 5 is the big stampede
  round: 0, // 1 and more: the endless rounds
  level: null, // how hard this wave is: one of WAVES, or an offer in the endless rounds
  rule: null, // what the sign says, see rules.js
  places: 5, // how many places the list on the sign has left
  withKeys: false, // did the player use the keyboard last? Then Ra talks about keys.

  // The clock, in seconds. It stands still while the game is paused.
  clock: 0,
  later: [], // what will happen at a certain time: [clock, what]
  freeze: 0, // a hit stops everything for a moment, so that one can feel it
  flow: 1, // how fast time goes by, for slow motion …
  flowWanted: 1, // … and where it is going
  halfBeats: 0, // the music
  sinceHalfBeat: 0,
  tempo: 108, // beats in a minute

  // On the canvas
  runners: [],
  effects: [], // dust, confetti …
  flyingWords: [],
  shake: 0,
  redFlash: 0,
  gate: 0, // how far the gate has come down, from 0 to 1

  // The player
  score: 0,
  scoreAtStart: 0, // of this wave, to try it again
  combo: 0, // right taps one after the other. They multiply the points.
  rightInARow: 0, // the same, but good ones that get across count too. They make the runners faster.
  pace: 1, // how fast they are, see PACE
  blocked: 0, // seconds until a tap counts again
  proofParts: 0, // how much of the proof is written
  proved: false, // nobody bad gets past the gate any more
  hasUsedProof: false, // if not, Ra reminds the player
  sinceReminder: 0,
  hasMetLazyHelper: false, // Ra explains it once

  // For the last cards
  watched: 0,
  caught: 0,
  missed: 0,
  wrongTaps: 0,
  longestCombo: 0,
  bestBefore: 0, // the best score before this game
  newBest: false,
  lostBy: null, // who broke the last plank: { label, why, wrongTap }

  // Endless rounds
  offers: [], // the two signs to choose from
  lastKinds: [], // the kinds of rules of the last two rounds
  jokes: [], // the jokes that were told already
  mistakesBefore: 0, // before this round. A round without new ones mends a plank.
  ...wholeBridge(),
};

/* ---------- questions about the game ---------- */
const isBad = (runner) => !game.rule.ok(runner.values);
const isRunning = (runner) => runner.state === 'run';
// A bad one on the first plank, just before it breaks
const canBeSaved = (runner) => runner.state === 'cross' && runner.breaks !== null && game.mode === 'wave';
const planksLeft = () => game.planks.filter((plank) => !plank).length;
const multiplier = () => MULTIPLIERS.find(({ inARow }) => game.combo >= inARow)?.times ?? 1;
const doublePoints = () => (game.level?.double ? 2 : 1);

// The plank that the next mistake hits: one with a crack, or else one in the middle
function weakestPlank() {
  const whole = [2, 3, 1, 4, 0].filter((i) => !game.planks[i]);
  return whole.find((i) => game.cracks[i]) ?? whole[0];
}

function inSeconds(seconds, what) {
  game.later.push([game.clock + seconds, what]);
}

/* ---------- new runners ---------- */
function addRunner(values, more) {
  const runner = {
    values, // the numbers: [x] or [a, b]
    label: game.rule.label(values), // how they are written, in one or two rows
    kind: '', // '' is an ordinary runner, and the special ones are in SPECIAL
    mood: '', // '' is happy, and there are angry, sad and scared
    // run: on the road.  cross: on the bridge.  fall: from the bridge, with a parachute.
    // bowl: was hit and rolls back.  toss: flies out of the picture.  sit: a good one that was tapped.  leave: walks off the road.
    state: 'run',
    age: 0, // seconds in this state

    // Where it is. From these three come x, y and size.
    lane: 0,
    time: 0, // the share of its time on the road that is over
    progress: 0, // see view.js
    seconds: 4.5, // how long it needs to the bridge
    hop: 0, // pixels above the ground, when it jumps
    drop: 0, // pixels below the bridge, when it falls
    spin: 0,
    stopped: false,
    changesTo: null, // the lane it is jumping to
    breaks: null, // the plank that will break under it

    // How it looks
    scale: 1,
    opacity: 1,
    cover: 0, // how much an umbrella hides the number
    bounce: 0, // for a moment after a touch: a little taller, or shorter if it is less than 0
    phase: Math.random() * 6, // the swinging of its legs
    coat: randomInt(0, COATS.length - 1),
    ...more,
  };
  runner.seconds *= SPECIAL[runner.kind] ?? 1;
  if (runner.kind === 'umbrella') runner.cover = 1;
  place(runner);
  game.runners.push(runner);
  if (!game.proved) game.watched++;
  return runner;
}

function place(runner) {
  const smaller = runner.kind === 'sprint' ? 0.86 : 1;
  runner.size = depth(Math.max(runner.progress, 0)) * smaller;
  runner.x = xAt(runner.lane, runner.progress);
  runner.y = yAt(runner.progress) + runner.drop;
}

/* ---------- starting again ---------- */
// For a new wave: an empty road
function clearRoad() {
  Object.assign(game, {
    runners: [],
    effects: [],
    flyingWords: [],
    later: [],
    freeze: 0,
    flow: 1,
    flowWanted: 1,
    redFlash: 0,
    gate: 0,
    blocked: 0,
    proved: false,
    big: null, // the big stampede, see finale.js

    // Who comes next, see sending.js
    due: 0, // runners that should start now. It grows with time, and everyone who starts takes 1 away.
    rush: false,
    scene: null, // somebody else sends the runners: the first lesson, or the present of the second wave
    pupil: null, // the one who waits in the lesson
    afterProof: 0, // how many still have to come after the proof
    hadGift: false,
    toldToProve: false,
    ending: false,
  });
  delete root.dataset.ask;
}

// For a new game
function clearGame() {
  clearRoad();
  Object.assign(game, { ...wholeBridge(), score: 0, combo: 0, rightInARow: 0, pace: 1, proofParts: 0 });
}

function setLevel(level) {
  const rule = makeRule(...level.rule);
  Object.assign(game, {
    level,
    rule,
    need: rule.runners ?? level.need, // so many good ones have to get across. In a joke: so many runners come.
    across: 0,
    sent: 0,
    sameInARow: 0, // 2 are two bad ones one after the other, -2 two good ones
    must: rule.must.map((values) => [...values]),
    followers: [], // bad ones that come behind a bad one: { lane, at }
    lazySent: Boolean(rule.joke), // the lazy helper comes once in a wave, and not in a joke
    boxesFell: false,
    scene: null,
    ending: false,
  });
  if (rule.places) game.places = rule.places;
}

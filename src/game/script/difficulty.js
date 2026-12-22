// Everything that makes the game easy or hard. Change a number, build the page and play.
// Then let the bots play too: node tests/game-bots.mjs says which of them can still win.

/* ---------- the five waves before the big stampede ---------- */
// rule      what the sign says, see rules.js
// need      so many good runners have to get across
// seconds   how long a runner is on the road, at the start of the wave and at its end
// rate      how many runners start in a second, at the start of the wave and in the rush at its end
// badShare  how many of them break the rule: 0.45 are 45 of 100
// kinds     how many of them are special, see SPECIAL
// gift      in the middle of this wave Ra gives away a whole proof
// drop      when this share of the wave is over, boxes fall off the list on the sign, until only so many places are left
const WAVES = [
  { rule: ['small', 10], need: 7, seconds: [4.4, 3.9], rate: [1.5, 2.2], badShare: 0.45, kinds: {} },
  { rule: ['upto', 10], need: 8, seconds: [4.7, 4.2], rate: [1.25, 2], badShare: 0.45, kinds: {}, gift: true },
  { rule: ['not', 0], need: 16, seconds: [4.1, 3.5], rate: [2, 3.2], badShare: 0.3, kinds: { sprint: 0.18 } },
  {
    rule: ['even'],
    need: 12,
    seconds: [4.4, 3.7],
    rate: [1.45, 2.3],
    badShare: 0.46,
    kinds: { umbrella: 0.22, sprint: 0.1 },
  },
  {
    rule: ['place', 5],
    need: 13,
    seconds: [4.3, 3.6],
    rate: [1.5, 2.4],
    badShare: 0.43,
    kinds: { hop: 0.24, umbrella: 0.08, sprint: 0.06 },
    drop: { share: 0.45, places: 3 },
  },
];

/* ---------- the endless rounds after it ---------- */
// Hard rules get more time and fewer runners.
const ENDLESS = {
  small: { seconds: [4.2, 3.6], rate: [1.45, 2.2], badShare: 0.44 },
  upto: { seconds: [4.2, 3.6], rate: [1.45, 2.2], badShare: 0.44 },
  not: { seconds: [4, 3.4], rate: [2, 3], badShare: 0.3 },
  even: { seconds: [4.2, 3.6], rate: [1.45, 2.2], badShare: 0.46 },
  tens: { seconds: [4.2, 3.6], rate: [1.45, 2.2], badShare: 0.44 },
  between: { seconds: [4.4, 3.8], rate: [1.35, 2], badShare: 0.44 },
  place: { seconds: [4.3, 3.7], rate: [1.4, 2.1], badShare: 0.42 },
  sum: { seconds: [5.4, 4.8], rate: [0.95, 1.35], badShare: 0.44 },
  order: { seconds: [5, 4.5], rate: [1.05, 1.5], badShare: 0.44 },
  nobody: { seconds: [4.2, 3.8], rate: [1.5, 2], badShare: 1 },
  everybody: { seconds: [4.2, 3.8], rate: [1.5, 2], badShare: 0 },
};
const ENDLESS_KINDS = { sprint: 0.1, umbrella: 0.1, hop: 0.12 };
const ENDLESS_FASTER = 0.935; // every round has only this share of the time of the one before …
const ENDLESS_FASTEST = 0.37; // … but never less than this share of the first one
const endlessNeed = (round) => 10 + Math.min(6, round); // so many good runners have to get across

/* ---------- the big stampede ---------- */
const BIG = {
  runners: 256, // every number that a u8 can be
  limit: 200, // the rule: smaller than 200
  speed: 0.17, // how much of the road the first row runs in a second
  slowerSpeed: 0.13, // the same with “Slower runners”
  stopAt: 0.93, // here Ra stops them, just before the bridge
  speedAfterProof: 0.42,
  blocked: 0.2, // seconds without a hit after a good one was tapped
};

/* ---------- speed ---------- */
// Special runners need more or less of the time that the others have.
// sprint: runs fast.  lazy: the lazy helper, slow, with the last number that is allowed.
// umbrella: hides its number on the first part of the road.  hop: changes the lane.
const SPECIAL = { sprint: 0.62, lazy: 1.22 };
const SLOWER = 0.7; // the switch “Slower runners”: only 70 % of the speed
const FASTER_AFTER_PROOF = 2; // after the proof there is little to do, so time runs faster
// Whoever plays well gets faster runners, and whoever loses a plank slower ones.
const PACE = {
  rightInARow: 10, // after every ten right ones in a row …
  up: 1.03, // … they get 3 % faster
  most: 1.25,
  down: 0.94, // after every lost plank 6 % slower
  least: 0.8,
};

/* ---------- who comes, and when ---------- */
const SENDING = {
  start: 0.9, // how much of the first runner is there already when a wave starts: at 1 it runs
  rushFrom: 0.3, // from this share of the wave on they come more and more often …
  rushGrows: 0.4, // … for so much of the wave
  rushMusic: 0.55, // from here on there are drums
  afterProof: 2.4, // so much more often they come after the proof
  badAfterProof: 10, // and at least so many come then, every second one a bad one, to show that nobody bad gets past
  onRoad: 9, // not more at the same time
  onRoadFewBad: 12, // in a wave with few bad ones
  fewBad: 0.35,
  lessOnLowScreen: 2, // on a phone on its side the road is short
  gap: 0.85, // seconds between two in the same lane
  gapOnLowScreen: 1.15,
  gapForSprint: 2.2, // a fast one needs a free lane
  badInARow: 3, // not more bad ones one after the other
  goodInARow: 4, // and not more good ones
  specialAfter: 3, // the first three are ordinary ones
  lazyAt: 0.34, // at this share of the wave the lazy helper comes
  followers: 0.34, // how often more bad ones follow a bad one in the same lane
  twoFollowers: 0.45, // and how often these are two
  followerGap: 0.62, // seconds between them
  slowerFollowerGap: 1.35, // so many times more with “Slower runners”
  fillers: 0.5, // while the last good ones are still on their way, bad ones come half as often as in the rush
};

// The present in the second wave: many runners at once, more than two hands can stop
const GIFT = {
  share: 0.55, // at this share of the wave
  runners: 11,
  wait: 0.5, // seconds until the first one
  gap: 0.2, // seconds between them
  seconds: 4.6, // how long they are on the road
  flow: 0.1, // how fast time runs while Ra asks for the proof
};

/* ---------- points ---------- */
const CLOSE = 0.8; // from here on the road is yellow
const HALF_WAY = 0.45;
const POINTS = {
  far: 10, // a hit far away
  halfWay: 20,
  close: 30, // on the yellow strip
  saved: 50, // on the first plank, at the very last moment
  knocked: 20, // for the second one in a chain 2 × 20, for the third 3 × 20 …
  across: 5, // a good one has crossed
  lazyAcross: 50, // the lazy helper has crossed
  turnedBack: 5, // the proof sends n home: 5 × n × (n + 1)
  turnedBackLater: 10, // everyone after that
  cheered: 10, // a tap on a good one after the proof
  big: 10, // a hit in the big stampede
  bigCheered: 5,
  bigAcross: 5,
};
// So many right taps in a row multiply the points
const MULTIPLIERS = [
  { inARow: 35, times: 5 },
  { inARow: 20, times: 4 },
  { inARow: 10, times: 3 },
  { inARow: 5, times: 2 },
];

/* ---------- planks and the proof ---------- */
const PLANKS = 5;
const PROOF = {
  parts: 15, // so many hits until the proof is ready
  closeHit: 2, // a hit on the yellow strip counts twice
  mistake: 3, // a wrong tap loses so many parts
  remindFirst: 4, // seconds until Ra reminds somebody who has never used a proof …
  remindEvery: 7, // … and then again and again
};
const BLOCKED = 0.45; // seconds without a hit after a wrong tap, so that wild tapping doesn't help
// A tap counts for the nearest runner. Bad ones are a little more attractive, so that a good one next to it is safe.
const BAD_ONE_FIRST = 0.34;

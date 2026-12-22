// Where a walker is and what it looks like at a certain second of its way over the bridge.
const START = 22; // here everybody stands in the beginning
const SPEED = 62; // how far somebody walks in a second
const MISSING = 6; // the plank that isn't there
const THE_END = 11; // after so many seconds everything stands still
const PROOF_TIME = 1.3; // Rattle proves that the plank is there before it sets off

const middleOfPlank = (n) => 77.5 + (n - 1) * 30;
const secondsTo = (x) => (x - START) / SPEED;

// Side by side on a wide screen they set off one after the other, after so many seconds
const DELAY = { ts: 0, py: 0.35, rs: 0.7, c: 1.05, ra: 0 };

// What plank 6 brings, and after how many seconds you know it. The delay is already in there.
const ENDINGS = {
  ts: { result: 'undefined', knownAfter: 3.6 },
  py: { result: 'IndexError', knownAfter: 4.3 },
  rs: { result: 'panicked', knownAfter: 3.5 },
  c: { result: '1234', knownAfter: 5.2 },
  ra: { result: T.bridge.wontBuild, knownAfter: 0.5 },
};

// A pose has also parts that only some have: coin, net, barrier, alarm, light, sack, gate, refuses, rattles
const standing = () => ({
  x: 0,
  y: 0,
  step: 0, // how far the legs are in their round, as an angle
  stride: 0, // how far the feet go
  lean: 0, // in degrees
  eye: 'open',
  mouth: 'smile',
  opacity: 1,
  ghost: 0, // 1: you can look through it
});

function walk(pose, seconds, stride = 9, pace = 11) {
  pose.x = START + SPEED * seconds;
  pose.stride = stride;
  pose.step = seconds * pace;
}

// To one of the planks 1 to 5. At the end a little jump, and a coin with the number from the plank
function crossing(language, n, seconds) {
  const pose = standing();
  const wayTime = secondsTo(middleOfPlank(n));
  const after = seconds - wayTime;
  pose.x = START + SPEED * clamp(seconds, 0, wayTime);
  pose.stride = seconds > 0 && seconds < wayTime ? 9 : 0;
  pose.step = seconds * 11;
  if (after > 0 && after < 1.05) pose.y = -Math.abs(Math.sin(after * 6)) * 9;
  pose.coin = clamp(after * 4);
  if (language === 'c') pose.eye = 'shut';
  return pose;
}

// To plank 6, where everybody has a way of their own. after: the seconds since they came to the gap
const FATES = {
  // walks on through the air and turns into a ghost
  ts(seconds) {
    const pose = standing();
    const wayTime = secondsTo(212);
    const after = seconds - wayTime;
    if (seconds < wayTime) {
      walk(pose, seconds);
      return pose;
    }
    pose.x = 212 + Math.min(after * 34, 44);
    pose.step = wayTime * 11 + after * 8;
    pose.stride = seconds < THE_END ? 8 : 5;
    pose.ghost = clamp(after * 1.6);
    pose.y = -4 * pose.ghost * (1 + Math.sin(after * 2.5)) * 0.5 - 2 * pose.ghost;
    return pose;
  },

  // runs on the spot for a moment, falls, and swings in the net
  py(seconds) {
    const runs = 0.55;
    const falls = 0.6;
    const deep = 76;
    const pose = standing();
    const after = seconds - secondsTo(228);
    if (seconds < secondsTo(228)) {
      walk(pose, seconds);
      return pose;
    }
    pose.x = 228;
    const falling = after - runs;
    if (falling < falls) {
      pose.eye = 'wide';
      pose.mouth = 'o';
    }
    if (after < runs) {
      pose.stride = 10;
      pose.step = after * 32;
    } else if (falling < falls) {
      pose.y = deep * (falling / falls) ** 2;
      pose.stride = 8;
      pose.step = after * 20;
      pose.lean = falling * 30;
    } else {
      const swinging = falling - falls;
      pose.y = deep + 20 * Math.exp(-2.1 * swinging) * Math.cos(8 * swinging) * (swinging > 0 ? 1 : 0);
      pose.lean = 18 * Math.exp(-1.2 * swinging);
      pose.eye = 'x';
      pose.mouth = 'flat';
      pose.net = pose.y + 4;
    }
    return pose;
  },

  // brakes in front of the barrier, which drops and bounces a little
  rs(seconds) {
    const pose = standing();
    const after = seconds - secondsTo(172);
    if (after < 0) walk(pose, seconds);
    else {
      pose.x = 172 + 8 * ease(after * 3);
      pose.lean = -16 * Math.exp(-2 * after) * Math.cos(9 * after) - 3;
      pose.eye = 'wide';
      pose.mouth = 'o';
    }
    const dropped = clamp((after + 0.12) / 0.16);
    const sinceDown = after - 0.04;
    const bounce = dropped === 1 ? -5 * Math.abs(Math.sin(sinceDown * 14)) * Math.exp(-6 * sinceDown) : 0;
    pose.barrier = -112 * (1 - dropped * dropped) + bounce;
    pose.alarm = after > 0.1 ? after : 0;
    return pose;
  },

  // walks into the house, the light goes on, and it comes out with a sack
  c(seconds) {
    const pose = standing();
    const after = seconds - secondsTo(240);
    const backOutside = clamp((after - 1.3) * 4);
    pose.eye = 'shut';
    if (after < 0) {
      walk(pose, seconds, 8, 10);
      pose.opacity = clamp(-after * 4);
    } else {
      pose.x = 240;
      pose.opacity = backOutside;
    }
    pose.light = after > 0.3;
    pose.sack = backOutside;
    return pose;
  },

  // doesn't get past its own gate
  ra(seconds) {
    const pose = standing();
    pose.x = 21;
    pose.refuses = seconds > 0.4;
    pose.mouth = pose.refuses ? 'flat' : 'smile';
    pose.rattles = pose.refuses && seconds < 6 ? seconds : 0;
    return pose;
  },
};

function poseAt(language, n, seconds) {
  if (n === MISSING) return FATES[language](seconds);
  if (language !== 'ra') return crossing(language, n, seconds);
  const pose = crossing(language, n, seconds - PROOF_TIME);
  pose.gate = ease((seconds - 0.8) * 3);
  return pose;
}

// After how many seconds a walker's result is known
function knownAfter(language, n) {
  if (n === MISSING) return ENDINGS[language].knownAfter - DELAY[language];
  return secondsTo(middleOfPlank(n)) + (language === 'ra' ? PROOF_TIME : 0);
}

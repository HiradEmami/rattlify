// The rules on the signs.
//
// The numbers on a runner are always a list: [x] for one number, [a, b] for two.
// code     the rule on the sign, in Rattle
// ok       may these numbers cross?
// no, yes  one sentence why not, or why
// good     makes numbers that may cross, mostly close to the limit, where it is hard to decide
// bad      makes numbers that may not
// must     these come in every wave
// lazy     what the lazy helper wears: the last number that is still allowed
// samples  one good and one bad runner, for the card that explains the rule
//
// Only some have these:
// signature  what cross() takes, if it isn't one number called x
// caller     the line of Rust that checks the rule, if it can't be made from the code
// label      how the numbers stand on a runner, if it isn't one number
// places     how many places the list has
// joke       a joke. Its wave ends after so many `runners`, because nobody could ever get across, or nobody is bad.

// Mostly one of the close numbers, sometimes any
const mostly = (close, any) => () => [chance(0.62) ? randomOf(close) : any()];
const LARGEST = 255; // a u8 is a number from 0 to 255

// Numbers that one could take for n in a hurry
function lookAlikes(n) {
  if (n === 0) return [10, 100, 8, 6, 9, 20, 200];
  const sameDigitTwice = n * 11; // 77 for 7
  return [n - 1, n + 1, sameDigitTwice > LARGEST ? n - 2 : sameDigitTwice, n + 10, n + 100];
}

const RULES = {
  small: (n) => ({
    code: `x < ${n}`,
    ok: ([x]) => x < n,
    no: ([x]) => T.rules.small.no(x, n),
    yes: ([x]) => T.rules.small.yes(x, n),
    good: mostly([n - 1, n - 2, n - 3, 0], () => randomInt(0, n - 1)),
    bad: mostly([n, n + 1, n + 2, n + 10], () => randomInt(n, Math.min(LARGEST, n * 12))),
    must: [[n - 1], [n]],
    lazy: [n - 1],
    samples: [[n - 1], [n]],
  }),

  upto: (n) => ({
    code: `x ≤ ${n}`,
    ok: ([x]) => x <= n,
    no: ([x]) => T.rules.upto.no(x, n),
    yes: ([x]) => {
      if (x < n) return T.rules.upto.yes(x, n);
      const secondWave = game.wave === 1 && !game.round;
      return secondWave ? T.rules.upto.allowedNow(n) : T.rules.upto.equal(n);
    },
    good: mostly([n, n, n - 1, n - 2, 0], () => randomInt(0, n)),
    bad: mostly([n + 1, n + 2, n + 10, Math.min(LARGEST, n * 10)], () => randomInt(n + 1, Math.min(LARGEST, n * 12))),
    must: [[n], [n + 1]],
    lazy: [n],
    samples: [[n], [n + 1]],
  }),

  not: (n) => ({
    code: `x ≢ ${n}`,
    ok: ([x]) => x !== n,
    no: () => T.rules.not.no(n),
    yes: ([x]) => T.rules.not.yes(x, n),
    good: mostly(lookAlikes(n), () => {
      const x = randomInt(0, LARGEST);
      return x === n ? n + 1 : x;
    }),
    bad: () => [n],
    must: [[n ? n + 1 : 10], [n]],
    lazy: [n ? n - 1 : 1],
    samples: [[n ? n + 1 : 10], [n]],
  }),

  even: () => ({
    code: 'x % 2 ≡ 0',
    ok: ([x]) => x % 2 === 0,
    no: ([x]) => T.rules.even.no(x),
    yes: ([x]) => T.rules.even.yes(x),
    good: mostly([110, 130, 152, 174, 190, 0, 72, 254, 98], () => randomInt(0, 127) * 2),
    bad: mostly([201, 221, 245, 87, 149, 43, 255, 1, 69], () => randomInt(0, 127) * 2 + 1),
    must: [[0], [201]],
    lazy: [0],
    samples: [[110], [201]],
  }),

  tens: () => ({
    code: 'x % 10 ≡ 0',
    ok: ([x]) => x % 10 === 0,
    no: ([x]) => T.rules.tens.no(x, x % 10),
    yes: ([x]) => (x ? T.rules.tens.yes(x) : T.rules.tens.zero),
    good: mostly([100, 200, 110, 10, 0], () => randomInt(0, 25) * 10),
    bad: mostly([101, 105, 109, 1, 201, 11], () => randomInt(0, 24) * 10 + randomInt(1, 9)),
    must: [[0], [101]],
    lazy: [0],
    samples: [[0], [101]],
  }),

  between: (a, b) => ({
    code: `(${a} ≤ x) × (x ≤ ${b})`,
    ok: ([x]) => a <= x && x <= b,
    no: ([x]) => (x < a ? T.rules.between.tooSmall(x, a) : T.rules.between.tooBig(x, b)),
    yes: ([x]) => T.rules.between.yes(x, a, b),
    good: mostly([a, b, a + 1, b - 1], () => randomInt(a, b)),
    bad: mostly([a - 1, b + 1, a - 2, b + 2, b + 10, Math.min(LARGEST, b * 10)], () =>
      chance(0.5) ? randomInt(0, a - 1) : randomInt(b + 1, LARGEST),
    ),
    must: [[a], [b + 1]],
    lazy: [b],
    samples: [[b], [b + 1]],
  }),

  // The places of a list. Boxes can fall off it, so it's game.places that counts, and not n.
  place: (n) => ({
    signature: 'xs: &[u8], i: usize',
    code: 'i < length xs.now',
    caller: 'if i < xs.len() { cross(xs, i) }',
    places: n,
    ok: ([i]) => i < game.places,
    no: ([i]) => T.rules.place.no(i, game.places - 1),
    yes: ([i]) => T.rules.place.yes(i),
    good: () => [chance(0.5) ? randomOf([0, game.places - 1]) : randomInt(0, game.places - 1)],
    bad: () => [chance(0.7) ? game.places + randomInt(0, 1) : randomInt(game.places, 12)],
    must: [[0], [n], [n - 1]],
    lazy: 'last place',
    samples: [[n - 1], [n]],
    title: T.rules.place.title(n - 1),
    road: T.rules.place.road(n - 1),
    explain: T.rules.place.explain(n, n - 1),
  }),

  sum: () => ({
    signature: 'a: u8, b: u8',
    code: 'a + b ≤ 255',
    caller: 'if b <= 255 - a { cross(a, b) }',
    label: ([a, b]) => [`${a} +`, String(b)],
    ok: ([a, b]) => a + b <= LARGEST,
    no: ([a, b]) => T.rules.sum.no(a, b, a + b),
    yes: ([a, b]) => T.rules.sum.yes(a, b, a + b),
    good: () =>
      randomOf([
        [200, 55],
        [250, 5],
        [100, 100],
        [155, 100],
        [200, 50],
        [128, 127],
        [0, 255],
        [150, 100],
        [10, 10],
      ]),
    bad: () =>
      randomOf([
        [200, 56],
        [250, 6],
        [200, 100],
        [128, 128],
        [255, 1],
        [156, 100],
        [200, 60],
        [250, 10],
        [255, 255],
      ]),
    must: [
      [200, 55],
      [200, 56],
    ],
    lazy: [250, 5],
    samples: [
      [200, 55],
      [200, 56],
    ],
  }),

  order: () => ({
    signature: 'low: u8, high: u8',
    code: 'low ≤ high',
    caller: 'if low <= high { cross(low, high) }',
    label: ([low, high]) => [`${low}, ${high}`],
    ok: ([low, high]) => low <= high,
    no: ([low, high]) => T.rules.order.no(low, high),
    yes: ([low, high]) => (low === high ? T.rules.order.equal(low) : T.rules.order.yes(low, high)),
    good: () => {
      const low = randomInt(0, 8);
      return chance(0.3) ? [low, low] : [low, randomInt(low + 1, 9)];
    },
    bad: () => {
      const low = randomInt(1, 9);
      return [low, randomInt(0, low - 1)];
    },
    must: [
      [3, 8],
      [8, 3],
      [4, 4],
    ],
    lazy: [4, 4],
    samples: [
      [4, 4],
      [8, 3],
    ],
  }),

  // The two jokes
  nobody: () => ({
    code: 'x < 0',
    ok: () => false,
    no: ([x]) => T.rules.nobody.no(x),
    yes: () => '',
    good: () => [randomInt(0, LARGEST)],
    bad: mostly([0, 1, 10, 100], () => randomInt(0, LARGEST)),
    must: [[0], [1]],
    samples: [],
    joke: true,
    runners: 9,
  }),

  everybody: () => ({
    code: 'x ≤ 255',
    ok: () => true,
    no: () => '',
    yes: ([x]) => T.rules.everybody.yes(x),
    good: mostly([255, 254, 0, 200], () => randomInt(0, LARGEST)),
    bad: mostly([255], () => randomInt(0, LARGEST)),
    must: [[255], [0]],
    samples: [],
    joke: true,
    runners: 9,
  }),
};

// The caller's line of code that keeps the rule. This is Rust, and Rust writes some signs in another way than Rattle.
function callerOf(code) {
  const condition = code
    .replace(/^\((.*)\) × \((.*)\)$/, '$1 && $2')
    .replace(/≤/g, '<=')
    .replace(/≢/g, '!=')
    .replace(/≡/g, '==');
  return `if ${condition} { cross(x) }`;
}

// A whole rule, with its words: makeRule('small', 10). What stands in RULES counts more than what is the same for most rules.
function makeRule(kind, ...numbers) {
  const made = RULES[kind](...numbers);
  const text = T.rules[kind];
  return {
    kind,
    signature: 'x: u8',
    caller: callerOf(made.code),
    label: ([x]) => [String(x)], // what stands on the runner, in one or two rows
    title: words(text.title, ...numbers),
    road: words(text.road, ...numbers),
    explain: words(text.explain, ...numbers),
    after: text.after,
    ...made,
  };
}

// Two signs to choose from in the endless rounds: an easy one, and a harder one that counts double
function offerSigns(round) {
  const limit = () => randomOf([20, 25, 40, 50, 60, 75, 100, 120, 150, 200]);
  const easy = [['small', limit()], ['upto', limit()], ['not', randomInt(3, 20)], ['tens'], ['even']];
  const hard = [
    ['sum'],
    ['order'],
    ['between', randomOf([10, 20, 30]), randomOf([40, 50, 60])],
    ['place', randomInt(3, 7)],
  ];
  if (round > 1) {
    // a joke is funny only once
    for (const joke of ['nobody', 'everybody']) if (!game.jokes.includes(joke)) hard.push([joke]);
  }
  // not the same kind as in the last two rounds
  const choose = (signs) => {
    const others = signs.filter(([kind]) => !game.lastKinds.includes(kind));
    return randomOf(others.length ? others : signs);
  };
  return [offer(choose(easy), round, false), offer(choose(hard), round, true)];
}
function offer([kind, ...numbers], round, double) {
  const boxesFall = kind === 'place' && numbers[0] > 4;
  return {
    rule: [kind, ...numbers],
    ...ENDLESS[kind],
    need: endlessNeed(round),
    kinds: ENDLESS_KINDS,
    double,
    drop: boxesFall ? { share: 0.5, places: numbers[0] - 2 } : null,
  };
}

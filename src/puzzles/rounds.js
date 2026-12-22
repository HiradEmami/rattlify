// The eight puzzles, without their words: those are in text/, under the same names.
//
// promises  What you can ask for. Each one is a function that says whether an answer keeps it.
// ways      How the helper answers, the laziest way first and the honest one last.
// inputs    What every promise and every way is really tried on. The first one is shown after a puzzle is solved.
// brings    How to write an input and an answer, see write.js.
// gives
// lesson    The lesson of the course that goes on from here.

export const lastOf = (list) => list[list.length - 1];
const sorted = (list) => [...list].sort((a, b) => a - b);
const isSame = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
export const without = (list, others) => list.filter((x) => !others.includes(x));

// Every list with the numbers from 0 to max, up to a length: allLists(1, 2) is [[], [0], [1], [0, 0], [0, 1], …]
const allLists = (max, longest) => {
  const all = [[]];
  let ofLastLength = [[]];
  for (let length = 1; length <= longest; length++) {
    ofLastLength = ofLastLength.flatMap((list) => Array.from({ length: max + 1 }, (_, x) => [...list, x]));
    all.push(...ofLastLength);
  }
  return all;
};
// Everything that you can take out of a list: subsets(['a', 'b']) is [[], ['a'], ['b'], ['a', 'b']]
const subsets = (list) => list.reduce((sets, x) => [...sets, ...sets.map((set) => [...set, x])], [[]]);

const atLeastAll = (list, answer) => list.every((x) => answer >= x);
const isInList = (list, answer) => list.includes(answer);
const isRightFor = (test) => (number, answer) => number !== test || answer === 2 * test;

export const ROUNDS = [
  {
    id: 'biggest',
    lesson: 'ensures',
    brings: 'list',
    gives: 'number',
    inputs: [[3, 9, 4], [7], [1000, 2], ...allLists(3, 4).slice(1)],
    promises: { atLeast: atLeastAll, inList: isInList, bigger: (list, answer) => list.every((x) => answer > x) },
    ways: { zero: () => 0, million: () => 1e6, first: (list) => list[0], honest: (list) => Math.max(...list) },
  },
  {
    id: 'order',
    lesson: 'weak-contracts',
    brings: 'list',
    gives: 'list',
    inputs: [[2, 5, 2], [1000, 0], ...allLists(3, 4)],
    promises: {
      inOrder: (list, answer) => answer.every((x, i) => i === 0 || answer[i - 1] <= x),
      asLong: (list, answer) => answer.length === list.length,
      hasAll: (list, answer) => list.every((x) => answer.includes(x)),
      sameNumbers: (list, answer) => isSame(sorted(list), sorted(answer)),
    },
    ways: {
      untouched: (list) => list,
      nothing: () => [],
      zeros: (list) => list.map(() => 0),
      upToThousand: () => Array.from({ length: 1001 }, (_, i) => i),
      repeatLast: (list) => {
        const once = sorted(new Set(list));
        return list.map((_, i) => once[Math.min(i, once.length - 1)]);
      },
      honest: sorted,
    },
  },
  {
    id: 'guest',
    lesson: 'weak-contracts',
    brings: 'search', // a name and a list of names
    gives: 'place', // the number of the name on the list, or 0 for “not there”
    inputs: [
      ['ben', ['ana', 'ben', 'cleo']],
      ['dora', ['ana', 'ben', 'cleo']],
      ...['ana', 'ben', 'dora'].flatMap((name) => subsets(['ana', 'ben', 'cleo']).map((list) => [name, list])),
    ],
    promises: {
      hit: ([name, list], place) => place === 0 || list[place - 1] === name,
      miss: ([name, list], place) => place !== 0 || !list.includes(name),
      alwaysNumber: (input, place) => place !== 0,
    },
    ways: { notThere: () => 0, numberOne: () => 1, honest: ([name, list]) => list.indexOf(name) + 1 },
  },
  {
    // Here the roles are swapped: you are the lazy one and pick a password that keeps the rules of a website
    id: 'password',
    lesson: 'misleading',
    youAreLazy: true,
    promises: {
      long: (password) => password.length > 7,
      capital: (password) => /\p{Lu}/u.test(password),
      number: (password) => /\p{N}/u.test(password),
      sign: (password) => /[^\p{L}\p{M}\p{N} ]/u.test(password),
    },
    picks: ['short', 'hard', 'common', 'goats'],
    tooMuchWork: 'hard', // keeps all rules, but isn't lazy
  },
  {
    id: 'bill',
    lesson: 'propositions',
    brings: 'bill', // dollars and friends
    gives: 'payments', // what each friend pays
    inputs: [
      [10, 3],
      [12, 4],
      ...Array.from({ length: 21 }, (_, dollars) => [1, 2, 3, 4, 5].map((friends) => [dollars, friends])).flat(),
    ],
    promises: {
      sum: ([dollars], payments) => payments.reduce((a, b) => a + b, 0) === dollars,
      equal: (bill, payments) => new Set(payments).size === 1,
      near: (bill, payments) => Math.max(...payments) - Math.min(...payments) <= 1,
      notNegative: (bill, payments) => payments.every((dollars) => dollars >= 0),
    },
    ways: {
      nobody: ([, friends]) => Array(friends).fill(0),
      firstFriend: ([dollars, friends]) => Array.from({ length: friends }, (_, i) => (i === 0 ? dollars : 0)),
      honest: ([dollars, friends]) =>
        Array.from({ length: friends }, (_, i) => Math.floor(dollars / friends) + (i < dollars % friends ? 1 : 0)),
    },
  },
  {
    // Here you promise something about your list, and what the helper promises is fixed
    id: 'empty',
    lesson: 'requires',
    brings: 'anyList',
    gives: 'number',
    inputs: [[3, 9, 4], [], ...allLists(3, 4)],
    helperPromises: { atLeast: atLeastAll, inList: isInList },
    promises: {
      single: (list) => list.length < 2,
      some: (list) => list.length > 0,
      sorted: (list) => isSame(list, sorted(list)),
    },
    canBeAnswered: (list) => list.length > 0,
    ways: { onlyOne: (list) => list[0], readLast: lastOf, honest: (list) => Math.max(...list) },
  },
  {
    id: 'photos',
    lesson: 'old-new-now',
    brings: 'photos', // what is on the phone, and what is on the laptop
    gives: 'photos',
    inputs: [
      [['beach', 'cat'], ['birthday']],
      ...subsets(['beach', 'cat', 'birthday']).flatMap((phone) =>
        subsets(['cat', 'birthday', 'snow']).map((laptop) => [phone, laptop]),
      ),
    ],
    promises: {
      arrived: ([phone], [, newLaptop]) => phone.every((photo) => newLaptop.includes(photo)),
      stays: ([phone], [newPhone]) => phone.every((photo) => newPhone.includes(photo)),
      gone: (before, [newPhone]) => newPhone.length === 0,
      kept: ([, laptop], [, newLaptop]) => laptop.every((photo) => newLaptop.includes(photo)),
      nothingNew: ([phone, laptop], [newPhone, newLaptop]) =>
        [...newPhone, ...newLaptop].every((photo) => phone.includes(photo) || laptop.includes(photo)),
    },
    ways: {
      nothing: (before) => before,
      deleted: ([, laptop]) => [[], laptop],
      copied: ([phone, laptop]) => [phone, [...laptop, ...without(phone, laptop)]],
      replaced: ([phone]) => [[], phone],
      extraPhoto: ([phone, laptop]) => [[], [...laptop, ...without(phone, laptop), 'foot']],
      honest: ([phone, laptop]) => [[], [...laptop, ...without(phone, laptop)]],
    },
  },
  {
    id: 'twice',
    lesson: 'what-is-rattle',
    brings: 'number',
    gives: 'number',
    inputs: [7, 2, 10, 100, 1000, ...Array.from({ length: 200 }, (_, i) => i)],
    promises: {
      two: isRightFor(2),
      even: (number, answer) => answer % 2 === 0,
      ten: isRightFor(10),
      every: (number, answer) => answer === number + number,
      hundred: isRightFor(100),
    },
    // These promises only test one number. The helper learns the answers by heart.
    tests: { two: 2, ten: 10, hundred: 100 },
    ways: (tests) => {
      const honest = (number) => number + number;
      if (tests.length === 0) return { zero: () => 0, honest };
      if (tests.length === 1) return { always: () => 2 * tests[0], honest };
      return { byHeart: (number) => (tests.includes(number) ? 2 * number : 0), honest };
    },
  },
];

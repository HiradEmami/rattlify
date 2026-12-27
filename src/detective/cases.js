// Each entry is a small executable model. The first run is public evidence.
// The three theories agree on that run. Only the player's experiments can distinguish them.
const mean = (a, b) => Math.floor((a + b) / 2);
const count = (readings, limit) => readings.filter((x) => x > limit).length;
export const CASES = [
  {
    id: 'bell',
    lesson: 'ensures',
    first: [4],
    tests: [[2], [5], [6], [9]],
    job: (n) => Number(n >= 4),
    fault: 1,
    theories: [(n) => Number(n >= 6), (n) => Number(n > 4), (n) => Number(n === 5)],
    fix: 'ring = (n ≥ 4)',
  },
  {
    id: 'gold',
    lesson: 'prove-min',
    first: [2, 2, 7],
    tests: [
      [3, 8, 2],
      [5, 5, 8],
      [9, 4, 1],
      [1, 3, 7],
    ],
    job: Math.max,
    fault: 0,
    theories: [(a, b) => Math.max(a, b), (a) => a, (_, b) => b],
    fix: 'max(max(a, b), c)',
  },
  {
    id: 'fare',
    lesson: 'average-practice',
    first: [3, 3],
    tests: [
      [2, 2],
      [1, 3],
      [4, 5],
      [5, 5],
    ],
    job: mean,
    fault: 2,
    theories: [
      (a, b) => 2 * Math.floor(mean(a, b) / 2),
      (a, b) => mean(a, b) - Number(a % 2 === 1 || b % 2 === 1),
      (a, b) => Math.floor(a / 2) + Math.floor(b / 2),
    ],
    fix: '⌊(a + b) / 2⌋',
  },
  {
    id: 'flood',
    lesson: 'count-loop',
    first: [5, 6, 9],
    tests: [
      [5, 5, 8],
      [4, 5, 8],
      [7, 8, 9],
      [1, 5, 9],
    ],
    job: (...xs) => count(xs, 5),
    fault: 2,
    theories: [(...xs) => xs.length, (...xs) => count(xs, 5) + 1, (...xs) => count(xs, 4)],
    fix: 'if x > 5 { count += 1 }',
  },
  {
    id: 'seat',
    lesson: 'weak-contracts',
    first: [2, 7, 7],
    tests: [
      [1, 2, 7],
      [7, 1, 7],
      [7, 7, 3],
      [7, 7, 7],
    ],
    job: (...xs) => xs.indexOf(7),
    fault: 0,
    theories: [(...xs) => xs.lastIndexOf(7), (...xs) => xs.indexOf(7) + 1, (...xs) => xs.length - 1],
    fix: '[7, 7, 3] → 0',
  },
  {
    id: 'swap',
    lesson: 'old-new-now',
    first: [2, 7],
    tests: [
      [7, 7],
      [1, 4],
      [9, 7],
      [0, 9],
    ],
    job: (a, b) => [b, a],
    fault: 1,
    theories: [(a, b) => [Math.max(a, b), Math.max(a, b)], (_, b) => [b, b], () => [7, 7]],
    fix: '(a, b) → (b, a)',
  },
];

export const display = (value) => (Array.isArray(value) ? '(' + value.join(', ') + ')' : String(value));
export function experiment(file, index) {
  const args = index === -1 ? file.first : file.tests[index];
  const forecasts = file.theories.map((fn) => display(fn(...args)));
  return {
    index,
    input: args.join(', '),
    expected: display(file.job(...args)),
    observed: forecasts[file.fault],
    forecasts,
  };
}

// Reject even a lucky guess until the evidence rules out every alternative.
export function investigate(file, seen, choice) {
  const log = seen.map((index) => experiment(file, index));
  const conflicts = file.theories.map((_, i) => log.find((row) => row.forecasts[i] !== row.observed));
  if (conflicts[choice]) return { kind: 'conflict', row: conflicts[choice] };
  if (conflicts.filter((row) => !row).length !== 1) return { kind: 'open' };
  return { kind: 'solved' };
}

export function evidence(raw, file) {
  const unique = (list, n) =>
    Array.isArray(list) ? [...new Set(list.filter((i) => Number.isInteger(i) && i >= 0 && i < n))] : [];
  const seen = unique(raw?.seen, file.tests.length);
  const misses = unique(raw?.misses, file.theories.length).filter(
    (i) => investigate(file, seen, i).kind === 'conflict',
  );
  const solved = raw?.solved === true && investigate(file, seen, file.fault).kind === 'solved';
  return { seen, misses, hint: raw?.hint === true, solved, completed: solved || raw?.completed === true };
}

export function caseLink(hash) {
  const match = /^#([a-z]+)(?:\/([2-4])-([0-2])([hn]))?$/.exec(hash);
  const found = CASES.find((file) => file.id === match?.[1]);
  return {
    file: found ?? CASES[0],
    invalid: !!hash && !found,
    target: found && match[2] ? { tests: Number(match[2]), misses: Number(match[3]), hint: match[4] === 'h' } : null,
  };
}

import { ROUNDS, judge } from '../break/rounds.js';

// The left panel keeps every original promise. The player adds any subset of these four.
export const additions = {
  max: [
    ['r ≤ a + b', 'sum', (r, a, b) => r <= a + b],
    ['r > a', 'greater', (r, a) => r > a],
    ['r ∈ {a, b}', 'either', (r, a, b) => r === a || r === b],
    ['r ≤ 9', 'digit', (r) => r <= 9],
  ],
  double: [
    ['r ≥ 2n', 'atLeastTwice', (r, n) => r >= 2 * n],
    ['r ≤ 9', 'digit', (r) => r <= 9],
    ['r ≥ n', 'atLeastInput', (r, n) => r >= n],
    ['r ≤ 2n', 'atMostTwice', (r, n) => r <= 2 * n],
  ],
  gap: [
    ['r ≥ a − b', 'forward', (r, a, b) => r >= a - b],
    ['r ≤ |a − b|', 'distance', (r, a, b) => r <= Math.abs(a - b)],
    ['r = a − b', 'subtract', (r, a, b) => r === a - b],
    ['r ≥ b − a', 'reverse', (r, a, b) => r >= b - a],
  ],
  middle: [
    ['2r = a + b', 'exact', (r, a, b) => 2 * r === a + b],
    ['2r + 1 ≥ a + b', 'round', (r, a, b) => 2 * r + 1 >= a + b],
    ['2r ≤ a + b', 'half', (r, a, b) => 2 * r <= a + b],
    ['r ≤ 9', 'digit', (r) => r <= 9],
  ],
  square: [
    ['r ≥ n', 'atLeastInput', (r, n) => r >= n],
    ['r ≤ 3n', 'triple', (r, n) => r <= 3 * n],
    ['r ≥ 2n', 'atLeastTwice', (r, n) => r >= 2 * n],
    ['r − f(n − 1) = 2n − 1', 'odd', (r, n, _, run) => n === 0 || r - run(n - 1) === 2 * n - 1],
  ],
  lock: [
    ['a > b ⇒ r = 0', 'larger', (r, a, b) => a <= b || r === 0],
    ['a + b = 9 ⇒ r = 0', 'nine', (r, a, b) => a + b !== 9 || r === 0],
    ['a < b ⇒ r = 0', 'smaller', (r, a, b) => a >= b || r === 0],
    ['a ≥ b ⇒ r = 1', 'atLeast', (r, a, b) => a < b || r === 1],
  ],
};

const inputs = Array.from({ length: 10 }, (_, i) => i);
const returns = Array.from({ length: 82 }, (_, i) => i);
const examplePrograms = {
  max: ['9'],
  double: ['4'],
  gap: ['|a − b|', '×', '2'],
  middle: ['min(a, b)'],
  square: ['n', '×', '3'],
  lock: ['a', '≥', 'b'],
};

export function original(round, preferred) {
  return inspect(round, 0, preferred ?? judge(round, examplePrograms[round.id]).example);
}

// Only show a wrong output if it can belong to a whole function. For a square the result at
// n depends on n-1. Keep all reachable prefixes, then remove any that cannot extend to n=9.
function sequences(accept) {
  const rows = [];
  for (const n of inputs) {
    const previous = n === 0 ? [0] : rows[n - 1];
    rows.push(returns.filter((r) => previous.some((p) => accept(n, undefined, r, p))));
  }
  for (let n = 8; n >= 0; n--) {
    rows[n] = rows[n].filter((r) => rows[n + 1].some((next) => accept(n + 1, undefined, next, r)));
  }
  return rows;
}

export function inspect(round, mask, preferred) {
  const { id, args, job, promises } = round;
  const selected = additions[id].filter((_, i) => mask & (1 << i));
  const pairs = args.length === 2 ? inputs.flatMap((a) => inputs.map((b) => [a, b])) : inputs.map((n) => [n]);
  const total = pairs.length * returns.length;
  // A contract that bans a correct result is not a repair, even if it admits no wrong answers.
  for (const pair of pairs) {
    const [a, b] = pair;
    const wanted = job(...pair);
    const blocked = selected.find(([, , ok]) => !ok(wanted, a, b, job));
    if (blocked) return { kind: 'strict', example: { inputs: pair, wanted }, blocked: blocked[0] };
  }
  const rules = [...promises, ...selected.map((choice) => choice[2])];
  const accept = (a, b, r, other) => rules.every((ok) => ok(r, a, b, () => other));
  const chains = id === 'square' ? sequences(accept) : null;
  let remaining = 0,
    example;
  for (const pair of pairs) {
    const [a, b] = pair;
    const wanted = job(...pair);
    // For the symmetric contract, the same result must work for the reversed pair as well.
    const allowed = chains
      ? chains[a]
      : returns.filter((r) => accept(a, b, r, r) && (id !== 'middle' || accept(b, a, r, r)));
    for (const actual of allowed) {
      if (actual === wanted) continue;
      remaining++;
      if (!example || (preferred?.actual === actual && String(preferred.inputs) === String(pair)))
        example = { inputs: pair, actual, wanted };
    }
  }
  return { kind: remaining ? 'weak' : 'won', remaining, total, example };
}

export function route(hash) {
  const match = /^#([a-z]+)(?:\/([1-9]|1[0-5])([hn]))?$/.exec(hash);
  const found = ROUNDS.find((r) => r.id === match?.[1]);
  return {
    round: found ?? ROUNDS[0],
    invalid: !!hash && !found,
    target: found && match[2] ? { tries: Number(match[2]), hint: match[3] === 'h' } : null,
  };
}

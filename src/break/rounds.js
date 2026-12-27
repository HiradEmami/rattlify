// This is a tiny expression game, not a Rattle compiler. Evaluate only the pieces on the board.
// Check the entire advertised domain, starting with an example that makes a useful illustration.
const digits = [3, 7, 2, 0, 1, 4, 5, 6, 8, 9];
const terms = {
  a: (a) => a,
  b: (_, b) => b,
  n: (n) => n,
  0: () => 0,
  1: () => 1,
  2: () => 2,
  3: () => 3,
  4: () => 4,
  9: () => 9,
  'max(a, b)': Math.max,
  'min(a, b)': Math.min,
  '|a − b|': (a, b) => Math.abs(a - b),
  '⌊(a + b) / 2⌋': (a, b) => Math.floor((a + b) / 2),
};
const operators = {
  '+': (x, y) => x + y,
  '−': (x, y) => x - y,
  '×': (x, y) => x * y,
  '=': (x, y) => Number(x === y),
  '≥': (x, y) => Number(x >= y),
  '≤': (x, y) => Number(x <= y),
};
const arithmetic = ['+', '−', '×'];
export const ROUNDS = [
  {
    id: 'max',
    args: ['a', 'b'],
    values: ['a', 'b', '1', '9', 'max(a, b)'],
    ops: arithmetic,
    job: Math.max,
    promises: [(r, a, b) => r >= a && r >= b],
  },
  {
    id: 'double',
    args: ['n'],
    values: ['n', '0', '1', '2', '4'],
    ops: arithmetic,
    job: (n) => n * 2,
    promises: [(r) => r % 2 === 0, (r, n) => n !== 2 || r === 4],
  },
  {
    id: 'gap',
    args: ['a', 'b'],
    values: ['a', 'b', '0', '1', '2', '|a − b|'],
    ops: arithmetic,
    job: (a, b) => Math.abs(a - b),
    promises: [(r) => r >= 0, (r, a, b) => (r === 0) === (a === b)],
  },
  {
    id: 'middle',
    args: ['a', 'b'],
    values: ['a', 'b', '1', 'min(a, b)', 'max(a, b)', '⌊(a + b) / 2⌋'],
    ops: arithmetic,
    job: (a, b) => Math.floor((a + b) / 2),
    promises: [(r, a, b) => r >= Math.min(a, b) && r <= Math.max(a, b), (r, a, b, run) => r === run(b, a)],
  },
  {
    id: 'square',
    args: ['n'],
    values: ['n', '0', '1', '2', '3', '9'],
    ops: arithmetic,
    job: (n) => n * n,
    promises: [(r, n) => n !== 0 || r === 0, (r, n) => n !== 3 || r === 9, (r, n, _, run) => n === 0 || r > run(n - 1)],
  },
  {
    id: 'lock',
    args: ['a', 'b'],
    values: ['a', 'b', '0', '1', '9'],
    ops: ['=', '≥', '≤'],
    job: (a, b) => Number(a === b),
    promises: [(r) => r === 0 || r === 1, (r, a, b) => a !== b || r === 1, (r, a, b) => a !== 0 || b !== 9 || r === 0],
  },
];

export function edit(round, tokens, token) {
  if (round.ops.includes(token) && tokens.length) return [tokens[0], token];
  if (!round.values.includes(token)) return tokens;
  return tokens.length < 2 ? [token] : [tokens[0], tokens[1], token];
}

export function judge(round, tokens) {
  const [left, op, right] = tokens;
  if (
    !round.values.includes(left) ||
    !(tokens.length === 1 || (tokens.length === 3 && round.ops.includes(op) && round.values.includes(right)))
  )
    return null;
  const run = (a, b) => (op ? operators[op](terms[left](a, b), terms[right](a, b)) : terms[left](a, b));
  const two = round.args.length === 2;
  const failures = round.promises.map(() => null);
  let miss = null,
    first = null,
    count = 0;
  for (const a of digits) {
    for (const b of two ? digits : [undefined]) {
      const actual = run(a, b);
      const wanted = round.job(a, b);
      const example = { inputs: two ? [a, b] : [a], actual, wanted };
      count++;
      first ??= example;
      if (wanted !== actual) miss ??= example;
      round.promises.forEach((rule, index) => {
        if (!rule(actual, a, b, run)) failures[index] ??= example;
      });
    }
  }
  const broken = failures.find(Boolean);
  return { kind: broken ? 'failed' : miss ? 'won' : 'honest', count, failures, example: broken || miss || first };
}

import { parse, call } from '../playground/engine.js';
import { encode } from '../playground/links.js';
import { outcomes } from './model.js';
// Original classroom exercises. Each function has both passing and failing
// promises and some calls outside its requirements. Keep d1 examples stable.
const samples = [
  [
    `fn bonus(score: u8, add: u8) -> u8
    requires { score + add ≤ 255 }
    ensures { result > score }
{ score + add }`,
    [
      [5, 1],
      [250, 5],
      [0, 2],
      [9, 0],
      [0, 0],
      [255, 0],
      [255, 1],
      [250, 6],
      [200, 100],
    ],
  ],
  [
    `fn buy(coins: u8, cost: u8) -> u8
    requires { cost ≤ coins }
    ensures { result > 0 }
{ coins - cost }`,
    [
      [10, 2],
      [6, 0],
      [2, 1],
      [0, 0],
      [10, 10],
      [3, 3],
      [2, 7],
      [8, 9],
      [0, 1],
    ],
  ],
  [
    `fn split(total: u8, size: u8) -> u8
    requires { size > 0 }
    ensures { result * size ≡ total }
{ total / size }`,
    [
      [12, 3],
      [5, 1],
      [0, 4],
      [8, 3],
      [3, 5],
      [11, 2],
      [8, 0],
      [0, 0],
      [7, 0],
    ],
  ],
  [
    `fn double(n: u8) -> u8
    requires { n < 128 }
    ensures { result ≤ 100 }
{ n * 2 }`,
    [[50], [0], [20], [51], [64], [127], [128], [200], [255]],
  ],
  [
    `fn bigger(a: u8, b: u8) -> u8
    requires { a ≠ b }
    ensures { result ≡ a }
{ if a > b { a } else { b } }`,
    [
      [8, 5],
      [1, 0],
      [11, 10],
      [4, 6],
      [0, 1],
      [2, 8],
      [0, 0],
      [12, 12],
      [4, 4],
    ],
  ],
  [
    `fn change(n: u8, step: u8) -> u8
    requires { step > 0 }
    ensures { result ≡ 0 }
{ n % step }`,
    [
      [12, 4],
      [0, 7],
      [10, 1],
      [11, 4],
      [7, 2],
      [3, 9],
      [7, 0],
      [0, 0],
      [12, 0],
    ],
  ],
  [
    `fn cap(n: u8, limit: u8) -> u8
    requires { limit ≥ 1 }
    ensures { result ≡ n }
{ if n > limit { limit } else { n } }`,
    [
      [4, 8],
      [5, 5],
      [0, 3],
      [8, 7],
      [10, 1],
      [4, 2],
      [0, 0],
      [4, 0],
      [11, 0],
    ],
  ],
  [
    `fn triple(n: u8) -> u8
    requires { n ≤ 85 }
    ensures { result % 2 ≡ 0 }
{ n * 3 }`,
    [[4], [0], [84], [85], [1], [17], [86], [100], [90]],
  ],
  [
    `fn half(n: u8) -> u8
    requires { n ≥ 2 }
    ensures { result * 2 ≡ n }
{ n / 2 }`,
    [[2], [16], [100], [3], [7], [21], [0], [1]],
  ],
  [
    `fn wrap(a: u8, b: u8) -> u8
    requires { b > 0 }
    ensures { result ≥ a }
{ a.wrapping_add(b) }`,
    [
      [1, 8],
      [250, 5],
      [0, 255],
      [250, 6],
      [255, 1],
      [200, 100],
      [0, 0],
      [1, 0],
      [255, 0],
    ],
  ],
  [
    `fn gap(x: u8, y: u8) -> u8
    requires { x ≥ y }
    ensures { result < 5 }
{ x - y }`,
    [
      [5, 5],
      [9, 5],
      [1, 0],
      [6, 1],
      [12, 2],
      [19, 10],
      [5, 9],
      [0, 2],
      [3, 4],
    ],
  ],
  [
    `fn next(n: u8) -> u8
    requires { n < 255 }
    ensures { result % 3 ≡ 0 }
{ n + 1 }`,
    [[2], [5], [8], [0], [1], [9], [255]],
  ],
];
export function deck() {
  return samples.map(([code, inputs]) => {
    const program = parse(code);
    const examples = Object.fromEntries(outcomes.map((o) => [o, []]));
    for (const [a, b = 0] of inputs) {
      const { kind, key, result } = call(program, a, b);
      if (!outcomes.includes(kind) || (kind === 'fail' && key !== 'ensures'))
        throw Error('Unsupported duel outcome for ' + program.fn);
      const label = program.fn + '(' + [a, b].slice(0, program.args.length).join(', ') + ')';
      examples[kind].push({ a, b, label, result: result ?? null, hash: encode({ mode: 'duel', a, b, code }) });
    }
    if (outcomes.some((k) => !examples[k].length)) throw Error('Missing outcome for ' + program.fn);
    return { name: program.fn, code, examples };
  });
}

// Each alternative replaces one token in one clause. The final fields give a
// concrete call whose behavior must differ. These are simulator exercises.
export const puzzles = [
  [
    'bonus',
    'add_bonus(score: u8, bonus: u8) -> u8',
    ['requires { score + bonus < 256 }', 'ensures { result ≥ score }', 'ensures { result ≡ score + bonus }'],
    'score + bonus',
    [
      [1, '<', '≤', 250, 6],
      [2, '≥', '>', 80, 0],
      [3, '+', '-', 10, 3],
    ],
  ],
  [
    'spend',
    'spend(balance: u8, cost: u8) -> u8',
    ['requires { cost ≤ balance }', 'ensures { result ≤ balance }', 'ensures { result ≡ balance - cost }'],
    'balance - cost',
    [
      [2, '≤', '<', 7, 0],
      [3, '-', '+', 7, 2],
      [1, '≤', '<', 7, 7],
    ],
  ],
  [
    'double',
    'double(n: u8) -> u8',
    ['requires { n < 128 }', 'ensures { result ≡ n * 2 }', 'ensures { result % 2 ≡ 0 }'],
    'n * 2',
    [
      [3, '0', '1', 5],
      [1, '<', '≤', 128],
      [2, '2', '3', 6],
    ],
  ],
  [
    'share',
    'divide(total: u8, people: u8) -> u8',
    ['requires { 0 < people }', 'ensures { result ≡ total / people }', 'ensures { result ≤ total }'],
    'total / people',
    [
      [2, '/', '%', 10, 3],
      [3, '≤', '<', 3, 1],
      [1, '<', '≤', 5, 0],
    ],
  ],
  [
    'larger',
    'larger(a: u8, b: u8) -> u8',
    [
      'ensures { result ≥ a }',
      'ensures { result ≥ b }',
      'ensures { result ≡ a ∨ result ≡ b }',
      'ensures { a ≤ b → result ≡ b }',
    ],
    'if a < b { b } else { a }',
    [
      [3, '∨', '∧', 4, 9],
      [4, '≤', '≥', 8, 3],
      [2, '≥', '>', 3, 7],
    ],
  ],
  [
    'time',
    'minutes(hours: u8, extra: u8) -> u8',
    [
      'requires { hours < 4 }',
      'requires { extra < 60 }',
      'ensures { result ≥ extra }',
      'ensures { result ≡ hours * 60 + extra }',
    ],
    'hours * 60 + extra',
    [
      [1, '<', '≤', 4, 30],
      [2, '60', '59', 2, 59],
      [4, '60', '61', 1, 0],
    ],
  ],
  [
    'order',
    'accept(total: u8, limit: u8) -> bool',
    [
      'requires { 0 < limit }',
      'ensures { total ≤ limit → result ≡ true }',
      'ensures { result ≡ true → total ≤ limit }',
      'ensures { limit < total → result ≡ false }',
    ],
    'total <= limit',
    [
      [4, '<', '≤', 8, 8],
      [2, '≤', '≥', 7, 6],
      [3, '≤', '<', 8, 8],
    ],
  ],
  [
    'gap',
    'distance(x: u8, y: u8) -> u8',
    [
      'ensures { result ≥ x - y }',
      'ensures { result ≥ y - x }',
      'ensures { x ≡ y → result ≡ 0 }',
      'ensures { result ≤ x + y }',
    ],
    'if x < y { y - x } else { x - y }',
    [
      [1, '-', '+', 7, 3],
      [3, '≡', '≠', 3, 4],
      [4, '≤', '<', 0, 8],
    ],
  ],
  [
    'mean',
    'average(a: u8, b: u8) -> u8',
    [
      'ensures { result * 2 ≤ a + b }',
      'ensures { a + b < result * 2 + 2 }',
      'ensures { a ≤ b → a ≤ result }',
      'ensures { b ≤ a → b ≤ result }',
      'ensures { result ≡ (a + b) / 2 }',
    ],
    'a / 2 + b / 2 + (a % 2 + b % 2) / 2',
    [
      [2, '2', '1', 5, 6, 1],
      [4, 'b', 'a', 15, 10, 1],
      [1, '≤', '<', 6, 10],
    ],
  ],
  [
    'ceil',
    'batches(n: u8, unit: u8) -> u8',
    [
      'requires { 0 < unit }',
      'requires { n + unit ≤ 256 }',
      'ensures { result * unit ≥ n }',
      'ensures { result * unit < n + unit }',
      'ensures { n ≡ 0 → result ≡ 0 }',
    ],
    '(n + (unit - 1)) / unit',
    [
      [5, '≡', '≠', 10, 3],
      [2, '256', '257', 255, 2],
      [3, '≥', '>', 12, 3],
    ],
  ],
  [
    'wrap',
    'rollover(a: u8, b: u8) -> u8',
    [
      'ensures { result < 256 }',
      'ensures { result ≡ (a + b) % 256 }',
      'ensures { a + b < 256 → result ≥ a }',
      'ensures { a + b ≥ 256 → result < b }',
      'ensures { b ≡ 0 → result ≡ a }',
    ],
    'a.wrapping_add(b)',
    [
      [3, '<', '≤', 253, 3],
      [5, 'b', 'a', 0, 4],
      [2, '256', '255', 250, 5],
    ],
  ],
  [
    'cap',
    'cap(n: u8, limit: u8) -> u8',
    [
      'ensures { result ≤ limit }',
      'ensures { result ≤ n }',
      'ensures { n ≤ limit → result ≡ n }',
      'ensures { result < n → result ≡ limit }',
      'ensures { result ≡ 0 → (n ≡ 0 ∨ limit ≡ 0) }',
    ],
    'if n < limit { n } else { limit }',
    [
      [4, '<', '≤', 5, 9],
      [3, '≤', '≥', 9, 5],
      [5, '∨', '∧', 0, 6],
    ],
  ],
];

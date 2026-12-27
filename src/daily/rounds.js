// The same puzzle everywhere for a UTC date. Keep the order and generation stable for shared links.
export const DAY = 86400000;
export const dateOf = (ms) => new Date(ms).toISOString().slice(0, 10);
export const values = Array.from({ length: 16 }, (_, i) => i);

const jobs = {
  add: (a, b) => a + b,
  largest: Math.max,
  gap: (a, b) => Math.abs(a - b),
  smallest: Math.min,
  product: (a, b) => a * b,
  halfway: (a, b) => Math.floor((a + b) / 2),
};
export const formulas = {
  add: 'a + b',
  largest: 'max(a, b)',
  gap: '|a − b|',
  smallest: 'min(a, b)',
  product: 'a × b',
  halfway: '⌊(a + b) / 2⌋',
};

export function checks({ low, high, kind, k }, n) {
  const special = {
    even: n % 2 === 0,
    odd: n % 2 !== 0,
    multiple: n % k === 0,
    skip: n !== k,
    square: Number.isInteger(Math.sqrt(n)),
  };
  return [n >= low, n <= high, special[kind]];
}

// Enumerate contracts once. The bounds and third clause together must admit exactly two values.
// The job picks one of them, so exactly one other value is a counterexample.
function contracts() {
  const byAnswer = values.map(() => []);
  const clauses = [
    ['even'],
    ['odd'],
    ['multiple', 3],
    ['multiple', 4],
    ['multiple', 5],
    ['square'],
    ...values.map((n) => ['skip', n]),
  ];
  for (const [kind, k] of clauses) {
    for (let low = 0; low < 15; low++) {
      for (let high = low + 2; high <= 15; high++) {
        const rule = { kind, k, low, high };
        const pass = values.filter((n) => checks(rule, n).every(Boolean));
        if (pass.length !== 2) continue;
        for (const n of pass) byAnswer[n].push(rule);
      }
    }
  }
  return byAnswer;
}
const allowed = contracts();
const decks = new Map();
function makeDeck(job) {
  const pairs = [];
  for (const a of values.slice(1))
    for (const b of values.slice(1)) {
      if (a === b || (job === 'product' && (a === 1 || b === 1))) continue;
      const goal = jobs[job](a, b);
      if (goal > 15) continue;
      for (const rule of allowed[goal]) pairs.push({ job, a, b, goal, ...rule });
    }
  // Deterministic shuffle. A deck is traversed without replacement, one entry every six days.
  let seed = 41;
  for (let i = pairs.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs;
}

export function puzzle(date) {
  const day = Date.parse(date) / DAY;
  const names = Object.keys(jobs);
  const job = names[day % names.length];
  if (!decks.has(job)) decks.set(job, makeDeck(job));
  const deck = decks.get(job);
  return deck[Math.floor(day / names.length) % deck.length];
}
export function outcome(task, n) {
  if (!checks(task, n).every(Boolean)) return 'failed';
  return n === task.goal ? 'honest' : 'won';
}

// Only dates and optional public scores belong in a link. Unknown and future links fall back to today.
export function destination(hash, today) {
  const match = /^#(\d{4}-\d{2}-\d{2})(?:\/([1-9]|1[0-6])([hn]))?$/.exec(hash);
  if (
    !match ||
    match[1] < '1970-01-01' ||
    match[1] > today ||
    !Number.isFinite(Date.parse(match[1])) ||
    dateOf(Date.parse(match[1])) !== match[1]
  )
    return { date: today, invalid: !!hash };
  return { date: match[1], score: match[2] ? { tries: Number(match[2]), hint: match[3] === 'h' } : null };
}
export function readRound(task, record) {
  const attempts = [];
  if (Array.isArray(record?.attempts))
    for (const n of record.attempts) {
      if (!values.includes(n) || attempts.includes(n)) break;
      attempts.push(n);
      if (outcome(task, n) === 'won') break;
    }
  const won = attempts.length > 0 && outcome(task, attempts.at(-1)) === 'won';
  return { attempts, hint: record?.hint === true, credited: won && record?.credited === true };
}
export function streak(records, now) {
  // Yesterday's streak remains visible until today's puzzle expires.
  let day = now;
  if (!records[dateOf(day)]?.credited) day -= DAY;
  let count = 0;
  while (records[dateOf(day)]?.credited === true) {
    count++;
    day -= DAY;
  }
  return count;
}

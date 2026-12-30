// d1 fixes the deck, draw order, and scoring for links already in circulation.
// The two results are always in play order, even when Jade goes first.
export const rounds = 5;
export const outcomes = ['pass', 'skip', 'fail'];
export const maxSeed = 36 ** 6 - 1;
export const maxTicks = 8640000; // 24 hours, in tenths of a second
export function draw(seed, deck) {
  let state = seed;
  function pick(n) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return Math.floor(((state >>> 0) * n) / 4294967296);
  }
  const pool = [...deck];
  const types = [...outcomes];
  while (types.length < rounds) types.push(outcomes[pick(outcomes.length)]);
  return Array.from({ length: rounds }, () => {
    const item = pool.splice(pick(pool.length), 1)[0];
    const kind = types.splice(pick(types.length), 1)[0];
    const group = item.examples[kind];
    const input = group[pick(group.length)];
    return { name: item.name, code: item.code, kind, ...input };
  });
}
export function time(ticks) {
  const two = (n) => String(n).padStart(2, '0');
  return two(Math.floor(ticks / 600)) + ':' + two(Math.floor(ticks / 10) % 60) + '.' + (ticks % 10);
}
export function score(cards, answers, milliseconds) {
  if (cards.length !== rounds || answers.length !== rounds || !answers.every((a) => outcomes.includes(a)))
    throw new Error('Incomplete duel');
  return {
    hits: cards.filter((c, i) => c.kind === answers[i]).length,
    ticks: Math.max(1, Math.min(maxTicks, Math.round(milliseconds / 100))),
  };
}
// A positive number favors the first player. Exactly equal displayed times tie.
export function compare(first, second) {
  return first.hits - second.hits || second.ticks - first.ticks;
}
export function link({ seed, host, results }) {
  const codes = results.map(({ hits, ticks }) => (ticks * (rounds + 1) + hits).toString(36));
  return '#d1/' + [seed.toString(36), host, ...codes].join('/');
}
export function readLink(hash) {
  if (hash.length > 32 || !/^#d1\/[a-z0-9]{1,6}\/[01]\/[a-z0-9]{1,5}(?:\/[a-z0-9]{1,5})?$/.test(hash)) return null;
  const [, s, h, ...codes] = hash.split('/');
  const seed = Number.parseInt(s, 36);
  const results = codes.map((code) => {
    const n = Number.parseInt(code, 36);
    return { hits: n % (rounds + 1), ticks: Math.floor(n / (rounds + 1)) };
  });
  const match = { seed, host: Number(h), results };
  if (!seed || seed > maxSeed || results.some((r) => r.ticks < 1 || r.ticks > maxTicks) || link(match) !== hash)
    return null;
  return match;
}

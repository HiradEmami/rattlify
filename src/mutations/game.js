// A run is reproducible from its mode, starting puzzle and seed. Never put the
// answer or a player's identity into a challenge link.
export const levels = ['easy', 'tricky', 'expert'];
export const perLevel = 4;
const length = perLevel * levels.length;
export function create(mode = 'practice', start = 0, seed = 0) {
  let cursor = seed;
  const random = (n) => {
    cursor = (Math.imul(cursor, 1664525) + 1013904223) >>> 0;
    return Math.floor((cursor / 4294967296) * n);
  };
  const group = Math.floor(start / perLevel) * perLevel;
  const survival = mode === 'survival';
  const order = Array.from({ length: survival ? length : perLevel }, (_, i) =>
    survival ? i : group + ((i + start) % perLevel),
  );
  if (survival) {
    for (let i = order.length - 1; i >= 0; i--) {
      const base = i - (i % perLevel);
      const j = base + random(i - base + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
  }
  // Choose per puzzle, independent of where the practice link starts.
  const variants = Array.from({ length }, () => (seed ? random(3) : 0));
  return { mode, start, seed, order, variants, at: 0, phase: 'study', clue: false, guess: null, grades: [] };
}
// Keep the level, but never start a new set with the previous opening mutation.
export function remix(game, seed) {
  const first = game.order[0];
  const start = game.mode === 'survival' ? 0 : first - (first % perLevel);
  let next = create(game.mode, start, seed);
  while (next.order[0] === first && next.variants[first] === game.variants[first]) {
    // Consecutive seeds can give the same first draw for hundreds of steps.
    // Striding by 1000 spreads them out and visits every nonzero seed before repeating.
    seed = ((seed - 1 + 1000) % 999999) + 1;
    next = create(game.mode, start, seed);
  }
  return next;
}
export function summary(game) {
  const misses = game.grades.filter((x) => x === 0).length;
  return { lives: 3 - misses, score: game.grades.reduce((a, b) => a + b, 0), hits: game.grades.length - misses };
}
export function current(game) {
  const index = game.order[game.at];
  const level = Math.floor(index / perLevel);
  return { index, variant: game.variants[index], level, seconds: [18, 14, 10][level] };
}
export function last(game) {
  return game.at === game.order.length - 1 || (game.mode === 'survival' && summary(game).lives === 0);
}
export function startHunt(game) {
  if (game.phase === 'study') game.phase = 'hunt';
}
export function revealTest(game) {
  if (game.phase === 'hunt') game.clue = true;
}
export function pick(game, number, answer) {
  if (game.phase !== 'hunt' || !Number.isInteger(number) || number < 1 || number > 3 + current(game).level) return;
  game.grades.push(number !== answer ? 0 : game.clue ? 1 : 2);
  game.guess = number;
  game.phase = 'answer';
}
export function advance(game) {
  if (game.phase !== 'answer') return;
  if (last(game)) {
    game.phase = 'finished';
    return;
  }
  game.at++;
  game.guess = null;
  game.clue = false;
  game.phase = 'study';
}
export function link(game) {
  const finished = game.phase === 'finished';
  const first = game.mode === 'survival' ? 0 : finished ? game.start : current(game).index;
  return '#m1/' + [game.mode, first, game.seed].join('/') + (finished ? '/' + game.grades.join('') : '');
}
export function readLink(hash) {
  const match = /^#m1\/(practice|survival)\/(0|[1-9]\d?)\/(0|[1-9]\d{0,5})(?:\/([012]{1,12}))?$/.exec(hash);
  if (!match) return null;
  const [, mode, id, s, grades] = match;
  const start = Number(id);
  if (start >= length || (mode === 'survival' && start !== 0)) return null;
  const game = create(mode, start, Number(s));
  if (!grades) return { game };
  const result = { ...game, grades: [...grades].map(Number) };
  const n = grades.length;
  if (mode === 'practice') {
    if (n !== perLevel) return null;
  } else {
    const lives = summary(result).lives;
    // A run ends on the third miss or after the last puzzle, whichever comes first.
    if (lives < 0 || (lives === 0 && !grades.endsWith('0')) || (n !== length && lives !== 0)) return null;
  }
  return { game, result: summary(result) };
}

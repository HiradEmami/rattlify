import { SECTIONS } from '../learn/sections.mjs';
import { ROUNDS as puzzles } from '../puzzles/rounds.js';
import { ROUNDS } from '../break/rounds.js';
import { inspect } from '../fix/repairs.js';
import { CASES, investigate } from '../detective/cases.js';

// Compile the games' own verdicts to small lookup tables. No need to ship
// their full evaluators to every reader or keep a second list of answers.
function masks(items, accepts) {
  const choices = Array.from({ length: 15 }, (_, i) => i + 1);
  return Object.fromEntries(items.map((item) => [item.id, choices.filter((mask) => accepts(item, mask))]));
}
export const route = {
  lessons: Object.values(SECTIONS).flatMap((section) => Object.keys(section)),
  puzzles: puzzles.map((p) => p.id),
  rounds: ROUNDS.map((r) => r.id),
  cases: CASES.map((c) => c.id),
  wins: masks(ROUNDS, (round, mask) => inspect(round, mask).kind === 'won'),
  evidence: masks(CASES, (file, mask) => {
    const seen = file.tests.map((_, i) => i).filter((i) => mask & (1 << i));
    return investigate(file, seen, file.fault).kind === 'solved';
  }),
};

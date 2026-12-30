import { counter } from './lib/counter.mjs';
import { parse, call } from '../src/playground/engine.js';
import { decode } from '../src/playground/links.js';
import { puzzles } from '../src/mutations/puzzles.mjs';
import { prepare } from '../src/mutations/prepare.mjs';
import {
  create,
  remix,
  current,
  summary,
  link,
  readLink,
  startHunt,
  revealTest,
  pick,
  advance,
  last,
} from '../src/mutations/game.js';

const { is, end } = counter('mutations-rules');
const list = prepare();
const jobs = [
  (a, b) => (a + b < 256 ? a + b : null),
  (a, b) => (b <= a ? a - b : null),
  (a) => (a < 128 ? a * 2 : null),
  (a, b) => (b ? Math.floor(a / b) : null),
  Math.max,
  (a, b) => (a < 4 && b < 60 ? a * 60 + b : null),
  (a, b) => (b ? a <= b : null),
  (a, b) => Math.abs(a - b),
  (a, b) => Math.floor((a + b) / 2),
  (a, b) => (b && a + b <= 256 ? Math.ceil(a / b) : null),
  (a, b) => (a + b) % 256,
  Math.min,
];
let checked = 0;
for (const [i, p] of list.entries()) {
  const { id, rows, signature, body, variants } = p;
  const base = parse('fn ' + signature + '\n' + rows.join('\n') + '\n{' + body + '}');
  is(
    id + ' difficulty and three distinct targets',
    rows.length === 3 + Math.floor(i / 4) && new Set(variants.map((v) => v.number)).size === 3,
  );
  const drafts = variants.map((v) => decode(v.hash, { mutation: {} }));
  const programs = drafts.map((d) => parse(d.code));
  const changes = [0, 0, 0];
  let wrong;
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < (base.args.length === 1 ? 1 : 256); b++) {
      const ref = jobs[i](a, b);
      const answer = call(base, a, b, false);
      if (ref === null ? answer.kind !== 'skip' : answer.kind !== 'pass' || answer.result !== String(ref))
        wrong ??= { a, b, answer, ref };
      checked++;
      for (const [j, program] of programs.entries()) {
        const mutant = call(program, a, b, false);
        if (mutant.kind !== answer.kind) changes[j]++;
        // A weaker requirement can admit both safe calls and overflows.
        if (
          mutant.kind === 'unknown' ||
          (answer.kind === 'pass' && mutant.kind === 'pass' && mutant.result !== answer.result)
        )
          wrong ??= { a, b, j, mutant };
        checked++;
      }
    }
  is(id + ' original is safe and matches the reference throughout its domain', !wrong, wrong);
  variants.forEach((v, j) => {
    const { a, b, code } = drafts[j];
    is(
      id + ' ' + j + ' one token changed',
      rows[v.number - 1] === v.left + v.from + v.right && code.includes(v.left + v.to + v.right) && v.from !== v.to,
    );
    is(id + ' ' + j + ' real difference', changes[j] > 0 && call(base, a, b).kind !== call(programs[j], a, b).kind);
  });
}
console.log(checked + ' individual calls checked');
for (const mode of ['practice', 'survival']) {
  for (const seed of [0, 1, 700, 999999]) {
    const g = create(mode, 0, seed);
    for (const start of mode === 'practice' ? [0, 4, 8, 11] : [0]) {
      const old = create(mode, start, seed);
      const next = remix(old, seed || 1);
      const first = current(old),
        opening = current(next);
      is(
        'remix keeps the level and changes the opening even on a repeated seed',
        first.level === opening.level && (first.index !== opening.index || first.variant !== opening.variant),
      );
      is('the new set can be shared', JSON.stringify(readLink(link(next)).game) === JSON.stringify(next));
    }
    is(
      'unique puzzles, tier order',
      new Set(g.order).size === g.order.length && g.order.every((x, i) => Math.floor(x / 4) === Math.floor(i / 4)),
    );
    const start = link(g);
    is('same seed replays identical puzzles', JSON.stringify(readLink(start).game) === JSON.stringify(g));
    while (g.phase !== 'finished') {
      const { index, variant } = current(g);
      const target = list[index].variants[variant].number;
      pick(g, target, target);
      is('study has no accidental guesses', g.grades.length === g.at);
      startHunt(g);
      if (g.at % 2 === 1) revealTest(g);
      const fresh = readLink(link(g)).game;
      is(
        'challenge link hides score and answer',
        !fresh.grades.length &&
          fresh.phase === 'study' &&
          (mode === 'survival'
            ? link(g) === start
            : current(fresh).index === index && current(fresh).variant === variant),
      );
      pick(g, target, target);
      pick(g, target, target);
      is('one grade per answer', g.grades.length === g.at + 1 && g.grades[g.at] === (g.clue ? 1 : 2));
      advance(g);
    }
    is('score survives a round trip', readLink(link(g)).result.score === 1.5 * g.order.length);
  }
}
const run = create('survival');
for (let i = 0; i < 3; i++) {
  startHunt(run);
  pick(run, 1, 2);
  is('life loss ' + i, summary(run).lives === 2 - i && last(run) === (i === 2));
  advance(run);
}
is('three misses end survival', run.phase === 'finished' && readLink(link(run)).result.hits === 0);
for (const bad of [
  '#m1/practice/12/0',
  '#m1/survival/1/0',
  '#m1/practice/1/3/222',
  '#m1/survival/0/1/0002',
  '#m1/survival/0/1/222',
  '#m1/survival/0/1/003',
  '#m1/practice/2/9999999',
  '#m1/x/0/0',
  '',
]) {
  is('invalid game link ignored', readLink(bad) === null);
}
is('all puzzles covered', puzzles.length === 12 && list.length === jobs.length);
end();

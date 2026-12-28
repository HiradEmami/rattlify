import { counter } from './lib/counter.mjs';
import { route } from '../src/passport/catalog.mjs';
import { credited } from '../src/passport/credit.js';
import { collect, snapshot, unpack, suggest, stamps, readProgress, storageKeys } from '../src/passport/progress.js';
import { puzzle, outcome, values } from '../src/daily/rounds.js';

const { is, end } = counter('passport rules');
const date = '2026-12-20';
const book = (data = {}) => collect(data, route, credited, date);
const byName = (data, id) => book(data).find((s) => s.id === id);
const won = (day) => ({ attempts: [values.find((n) => outcome(puzzle(day), n) === 'won')], credited: true });
const allDays = Object.fromEntries(['2026-12-15', '2026-12-18', date].map((day) => [day, won(day)]));
const all = {
  lessons: route.lessons,
  puzzles: route.puzzles,
  game: { big: true },
  daily: allDays,
  broken: route.rounds,
  fixed: Object.fromEntries(route.rounds.map((id) => [id, { completed: route.wins[id][0] }])),
  cases: Object.fromEntries(route.cases.map((id) => [id, { completed: true }])),
};
is('twelve unique stamps', stamps.length === 12 && new Set(stamps).size === 12);
is(
  'empty book sends learners to the first goal',
  suggest(book()).next === route.lessons[0] && snapshot(book()) === '#v1-000',
);
is('complete book has no next goal', !suggest(book(all)) && snapshot(book(all)) === '#v1-fff');
is('every activity contributes', storageKeys.length === 7 && new Set(storageKeys).size === 7);
const calls = [];
const { data, unavailable } = readProgress((key) => {
  calls.push(key);
  if (key === 'learn-rattle.closed') return JSON.stringify([route.lessons[0], route.lessons[0], 'fake']);
  if (key === 'learn-rattle.stampede') return '{bad';
  if (key === 'learn-rattle.game') return JSON.stringify([route.puzzles[1]]);
  if (key === 'learn-rattle.fix.v1') throw Error('disabled');
  return null;
});
is('corrupt storage is isolated, no duplicate or unknown IDs', unavailable && snapshot(book(data)) === '#v1-009');
is('only the seven progress keys are read', calls.join() === storageKeys.join());
is(
  'storage blocked',
  readProgress(() => {
    throw Error();
  }).unavailable,
);
is('no personal data in result', snapshot(book({ ...data, profile: { name: 'example' } })) === snapshot(book(data)));
for (const value of [null, 1, false, 'yes', {}, [{}]]) {
  const damaged = Object.fromEntries(Object.keys(all).map((k) => [k, value]));
  is('malformed saves count for nothing', snapshot(book(damaged)) === '#v1-000');
}
is('stampede needs the finale', !byName({ game: { best: 1000, taught: true } }, 'stampede').earned);
is('nine lessons near camp', suggest(book({ lessons: route.lessons.slice(0, 9) })).id === 'camp');
is('ten distinct lesson goals', byName({ lessons: route.lessons.slice(5, 15) }, 'camp').earned);
is('next unfinished lesson', byName({ lessons: route.lessons.slice(1) }, 'summit').next === route.lessons[0]);
is(
  'a partial repair does not count',
  !byName({ fixed: { max: { completed: 1, tried: [1], mask: 4 } } }, 'repair').earned,
);
is('valid attempted fix', byName({ fixed: { max: { tried: [1, 4] } } }, 'repair').earned);
is(
  'invalid repeated sequence stops before a forged win',
  !byName({ fixed: { max: { tried: [1, 1, 4] } } }, 'repair').earned,
);
is('replaying a repair keeps its stamp', byName({ fixed: { max: { completed: 4, tried: [1] } } }, 'repair').earned);
is(
  'detective must have enough evidence',
  !byName({ cases: { bell: { solved: true, seen: [1, 1] } } }, 'sleuth').earned,
);
is('detective with sufficient evidence', byName({ cases: { bell: { solved: true, seen: [1, 2] } } }, 'sleuth').earned);
is('replay retains case credit', byName({ cases: { bell: { completed: true, seen: [] } } }, 'sleuth').earned);
for (const [field, page] of [
  ['broken', 'break'],
  ['fixed', 'fix'],
  ['cases', 'detective'],
]) {
  const s = byName({ ...all, [field]: null }, 'sheriff');
  is(
    'final seal opens ' + page,
    s.done === 12 && s.goal === 18 && s.page === page && s.next === (page === 'detective' ? 'bell' : 'max'),
  );
}
is('today alone earns the first daily stamp', byName({ daily: { [date]: won(date) } }, 'dawn').earned);
is(
  'practice, future, corrupt and missing wins excluded',
  !byName(
    {
      daily: {
        [date]: { ...won(date), credited: false },
        '2026-12-22': won('2026-12-22'),
        '2026-02-31': won(date),
        '2026-11-18': { credited: true },
        bad: { credited: true },
      },
    },
    'dawn',
  ).earned,
);
is('three days need not be consecutive', byName({ daily: allDays }, 'orbit').earned);
is('waiting does not suggest a fourth action today', !suggest(book({ ...all, daily: { [date]: won(date) } })));
is(
  'can earn the last stamp today',
  suggest(book({ ...all, daily: { '2026-12-15': allDays['2026-12-15'] } })).id === 'orbit',
);
for (const hash of [
  '',
  '#v1-',
  '#v1-01',
  '#v1-ggg',
  '#v2-fff',
  '#v1-fff/more',
  '#v1-002',
  '#v1-800',
  '#v1-010',
  '#v1-080',
  '#v1-004',
]) {
  is('invalid snapshot ' + hash, unpack(hash) === null);
}
// All possible combinations. A bit is tied to one published stamp, and a
// higher achievement implies each of its prerequisites.
for (let bits = 0; bits < 4096; bits++) {
  const hash = '#v1-' + bits.toString(16).padStart(3, '0');
  const view = unpack(hash);
  const valid =
    [0, 1, 3, 7].includes(bits & 7) &&
    (bits & 24) !== 16 &&
    (bits & 192) !== 128 &&
    (!(bits & 2048) || (bits & 1792) === 1792);
  is(hash, valid ? view && snapshot(view) === hash && view.every((s) => Object.keys(s).length === 2) : view === null);
}
end();

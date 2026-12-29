// The index of each stamp in v1 is permanent. A shared passport is only a
// snapshot of these twelve flags. It is never a source of player progress.
export const stamps = [
  'trail',
  'camp',
  'summit',
  'piece',
  'mosaic',
  'stampede',
  'dawn',
  'orbit',
  'crack',
  'repair',
  'sleuth',
  'sheriff',
];
const keys = {
  lessons: 'closed',
  puzzles: 'game',
  game: 'stampede',
  daily: 'daily.v1',
  broken: 'break',
  fixed: 'fix.v1',
  cases: 'detective.v1',
};
export const storageKeys = Object.values(keys).map((name) => 'learn-rattle.' + name);

export function readProgress(get) {
  let unavailable = false;
  const data = {};
  for (const [name, key] of Object.entries(keys)) {
    try {
      data[name] = JSON.parse(get('learn-rattle.' + key) ?? 'null');
    } catch {
      unavailable = true;
    }
  }
  return { data, unavailable };
}

function repaired(entry, wins) {
  if (wins.includes(entry?.completed)) return true;
  if (!Array.isArray(entry?.tried)) return false;
  const seen = new Set();
  for (const mask of entry.tried.slice(0, 15)) {
    if (!Number.isInteger(mask) || mask < 1 || mask > 15 || seen.has(mask)) break;
    if (wins.includes(mask)) return true;
    seen.add(mask);
  }
  return false;
}
function list(raw) {
  return new Set(Array.isArray(raw) ? raw : []);
}

// All routes and goals come from the site at build time. Scores, attempts
// and dates never leave this function.
export function collect(data, route, credited, today) {
  const group = (page, ids, done) => {
    const remaining = ids.filter((id) => !done(id));
    return { page, done: ids.length - remaining.length, goal: ids.length, next: remaining[0] };
  };
  const closed = list(data.lessons);
  const puzzles = list(data.puzzles);
  const broken = list(data.broken);
  const lessons = group('learn', route.lessons, (id) => closed.has(id));
  const quiet = group('puzzles', route.puzzles, (id) => puzzles.has(id));
  const contracts = group('break', route.rounds, (id) => broken.has(id));
  const fixes = group('fix', route.rounds, (id) => repaired(data.fixed?.[id], route.wins[id]));
  const cases = group('detective', route.cases, (id) => {
    const record = data.cases?.[id];
    if (record?.completed === true) return true;
    if (record?.solved !== true || !Array.isArray(record.seen)) return false;
    const mask = record.seen.reduce((bits, i) => (Number.isInteger(i) && i >= 0 && i < 4 ? bits | (1 << i) : bits), 0);
    return route.evidence[id].includes(mask);
  });
  const groupOfThree = [contracts, fixes, cases];
  const firstOpen = groupOfThree.find((item) => item.next) ?? contracts;
  const challenges = { page: firstOpen.page, next: firstOpen.next, done: 0, goal: 0 };
  for (const item of groupOfThree) {
    challenges.done += item.done;
    challenges.goal += item.goal;
  }
  let days = 0,
    todayDone = false;
  // A practice run or a future date can't supply a stamp. Check today's
  // credit even when the three-day milestone was reached long ago.
  if (data.daily && typeof data.daily === 'object' && !Array.isArray(data.daily)) {
    todayDone = credited(today, data.daily[today], today);
    days = Number(todayDone);
    for (const date of Object.keys(data.daily)) {
      if (days >= 3) break;
      if (date !== today && credited(date, data.daily[date], today)) days++;
    }
  }
  const daily = { page: 'daily', done: days, goal: 3, waiting: todayDone && days < 3 };
  const stampede = { page: 'game', done: Number(data.game?.big === true), goal: 1 };
  const steps = {
    trail: [lessons, 1],
    camp: [lessons, 10],
    summit: [lessons],
    piece: [quiet, 1],
    mosaic: [quiet],
    stampede: [stampede],
    dawn: [daily, 1],
    orbit: [daily],
    crack: [contracts, 1],
    repair: [fixes, 1],
    sleuth: [cases, 1],
    sheriff: [challenges],
  };
  return stamps.map((id) => {
    const [task, goal = task.goal] = steps[id];
    const earned = task.done >= goal;
    return {
      id,
      done: Math.min(goal, task.done),
      goal,
      earned,
      page: task.page,
      next: task.next,
      waiting: !earned && !!task.waiting,
    };
  });
}

// Choose a nearly finished stamp, with the printed order as the tiebreaker.
export function suggest(book) {
  return book.filter((s) => !s.earned && !s.waiting).sort((a, b) => b.done / b.goal - a.done / a.goal)[0];
}

export function snapshot(book) {
  const bits = book.reduce((n, stamp, i) => (stamp.earned ? n | (1 << i) : n), 0);
  return '#v1-' + bits.toString(16).padStart(3, '0');
}
export function unpack(hash) {
  if (!/^#v1-[0-9a-f]{3}$/.test(hash)) return null;
  const bits = parseInt(hash.slice(4), 16);
  const book = stamps.map((id, i) => ({ id, earned: !!(bits & (1 << i)) }));
  // Reject impossible combinations, including a final seal without its prerequisites.
  for (const [later, earlier] of [
    [1, 0],
    [2, 1],
    [4, 3],
    [7, 6],
    [11, 8],
    [11, 9],
    [11, 10],
  ]) {
    if (book[later].earned && !book[earlier].earned) return null;
  }
  return book;
}

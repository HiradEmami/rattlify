// Each task is a trace and a question about the same example. Keep the exercise
// order and answer indices stable for the v1 links and saved progress.
export const playlists = {
  contracts: ['first-contract', 'requires', 'weak-contracts'],
  arithmetic: ['every-plus', 'three-answers', 'average-practice'],
  loops: ['why-invariants', 'count-loop', 'while-measure'],
  data: ['old-new-now', 'mut-contracts', 'invariants-models'],
};

// These are expressions, sample data and statements of the problems, not complete programs.
export const tasks = {
  'first-contract': { example: 'x = 14, y = 9\nif x < y { y } else { x }', number: 14, choice: 1 },
  requires: { example: 'items = [5, 6, 8, 3]\nrequires { index < length items.now }', number: 3, choice: 2 },
  'weak-contracts': { example: 'limit = 80\naccepted → total ≤ limit', number: 80, choice: 0 },
  'every-plus': { example: 'points + 17\nu8 ∈ [0, 255]', number: 238, choice: 1 },
  'three-answers': { example: 'let score: u8 = 249;\nscore.wrapping_add(12)', number: 5, choice: 0 },
  'average-practice': { example: 'a = 9, b = 13\na / 2 + b / 2', number: 10, choice: 2 },
  'why-invariants': { example: 'tray = 12, box = 0\ntray -= 1\nbox += 1', number: 7, choice: 2 },
  'count-loop': { example: 'readings = [11, 10, 4, 17, 15]\nif x > 10 { count += 1; }', number: 1, choice: 0 },
  'while-measure': { example: 'n = 9, i = 0\nwhile i < n { i += 1; }', number: 5, choice: 1 },
  'old-new-now': { example: 'items.old ≡ [8, 6, 3]\nitems[1] = 4', number: 3, choice: 2 },
  'mut-contracts': { example: 'self.old ≡ [4, 8, 6]\nself.old ≡ self.new ++ [ result ]', number: 6, choice: 1 },
  'invariants-models': { example: 'low = 5, high = 18\nghost ordered: { low ≤ high }', number: 13, choice: 0 },
};

export function hashOf(ids, student = true) {
  return (student ? '#a1/' : '#p1/') + ids.join(',');
}

export function readHash(hash) {
  if (typeof hash !== 'string' || hash.length > 256 || !/^#[ap]1\//.test(hash)) return null;
  const ids = hash.slice(4).split(',');
  if (ids.length !== new Set(ids).size || !ids.every((id) => Object.hasOwn(tasks, id))) return null;
  return { ids, student: hash.startsWith('#a') };
}

// Only counts and completion flags are saved. Scope them to the complete, ordered assignment.
export function restore(ids, raw) {
  const size = 2 * ids.length;
  try {
    const rows = JSON.parse(raw);
    if (
      Array.isArray(rows) &&
      rows.length === size &&
      rows.every(
        (r) =>
          r &&
          typeof r.done === 'boolean' &&
          Number.isSafeInteger(r.tries) &&
          r.tries >= Number(r.done) &&
          r.tries < Number.MAX_SAFE_INTEGER,
      )
    )
      return rows.map(({ done, tries }) => ({ done, tries }));
  } catch {}
  return Array.from({ length: size }, () => ({ done: false, tries: 0 }));
}

// A numeric keyboard can send local digits even when the example uses ASCII.
// Each supported decimal alphabet has ten consecutive code points.
const answerDigits = new Map();
for (const zero of '٠۰०০௦౦๐０') {
  for (let n = 0; n < 10; n++) answerDigits.set(String.fromCodePoint(zero.codePointAt(0) + n), String(n));
}

function readAnswer(input) {
  if (typeof input !== 'string') return null;
  const text = input.trim();
  if (!text || text.length > 8) return null;
  const digits = text.replace(/[^0-9]/g, (ch) => answerDigits.get(ch) ?? ch);
  return /^[0-9]+$/.test(digits) ? Number(digits) : null;
}

export function grade(state, ids, index, input) {
  const row = state[index];
  if (!row || row.done) return null;
  const task = tasks[ids[Math.floor(index / 2)]];
  const choice = index % 2;
  const answer = choice ? input : readAnswer(input);
  if (choice ? ![0, 1, 2].includes(answer) : answer === null) return null;
  row.tries++;
  row.done = answer === (choice ? task.choice : task.number);
  return row.done;
}

export function totals(state) {
  return {
    done: state.filter((row) => row.done).length,
    first: state.filter((row) => row.done && row.tries === 1).length,
    tries: state.reduce((sum, row) => sum + row.tries, 0),
    size: state.length,
  };
}

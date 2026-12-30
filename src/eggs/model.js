// IDs and storage keys are stable across languages. Never infer a find from a link,
// a lesson goal, a shared Passport or a previously loaded Studio design.
export const hunt = [
  { id: 'orbit', page: 'search', look: '431425' },
  { id: 'bolt', page: 'start', anchor: 'how', look: '104415' },
  { id: 'magic', page: 'studio', look: '512325' },
  { id: 'trail', page: 'puzzles', look: '341055' },
  { id: 'moon', page: 'learn', anchor: 'first-contract', look: '735135' },
  { id: 'sheriff', page: 'passport', look: '603045' },
];
export const keyFor = (id) => 'rattlify.eggs.v1.' + id;
export function found(id) {
  for (const area of ['localStorage', 'sessionStorage']) {
    try {
      if (window[area].getItem(keyFor(id)) === '1') return area;
    } catch {}
  }
  return '';
}
export function collect(id) {
  if (!hunt.some((egg) => egg.id === id)) return '';
  for (const area of ['localStorage', 'sessionStorage']) {
    try {
      window[area].setItem(keyFor(id), '1');
      return area;
    } catch {}
  }
  return '';
}
export function shelf() {
  return hunt.filter((egg) => found(egg.id)).map((egg) => egg.id);
}
// Consecutive choices only. An overlapping first move can start the next attempt.
export function sequence(steps) {
  let cursor = 0;
  return (value) => {
    cursor = value === steps[cursor] ? cursor + 1 : Number(value === steps[0]);
    if (cursor !== steps.length) return false;
    cursor = 0;
    return true;
  };
}

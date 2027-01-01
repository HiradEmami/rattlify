// The same three-section stretches that change the light in the course.
// These names also give readers stable links, independent of the UI language.
export const islands = [
  { id: 'camp', trips: ['bridge', 'compiler', 'cinema'] },
  { id: 'canyon', trips: ['break', 'fix', 'xray'] },
  { id: 'lagoon', trips: ['playground', 'puzzles', 'academy'] },
  { id: 'ridge', trips: ['detective', 'mutations', 'museum'] },
  { id: 'keep', trips: ['explorer', 'duels', 'daily'] },
];

export function position(hash) {
  return islands.findIndex(({ id }) => hash === '#' + id);
}

// Only the lesson page can award a goal. Ignore duplicates, stale lesson ids
// and malformed browser data. Reopening a goal changes the map immediately.
export function journey(sections, saved, last) {
  const closed = new Set(Array.isArray(saved) ? saved : []);
  function count(lessons) {
    const open = lessons.filter((id) => !closed.has(id));
    return { total: lessons.length, done: lessons.length - open.length, next: open.includes(last) ? last : open[0] };
  }
  const route = sections.map(count);
  const stops = islands.map((_, i) => count(sections.slice(3 * i, 3 * i + 3).flat()));
  const overall = count(sections.flat());
  const current = stops.findIndex((s) => s.next === overall.next);
  return { route, stops, overall, current: overall.next ? current : islands.length - 1, closed };
}

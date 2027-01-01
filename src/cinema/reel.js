// Cue boundaries in seconds. The final entry is the running time.
// Animation, captions, chapter jumps and shared links all use this clock.
export const films = {
  outlaw: { lesson: 'weak-contracts', cues: [0, 6, 13, 20, 27, 34, 41], right: 1 },
  firefly: { lesson: 'every-plus', cues: [0, 6, 12, 19, 26, 34, 41], right: 2 },
  bridge: { lesson: 'why-invariants', cues: [0, 6, 13, 20, 26, 33, 40], right: 0 },
  ticket: { lesson: 'ownership', cues: [0, 6, 12, 19, 26, 33, 40], right: 2 },
};
export const order = Object.keys(films);
export const duration = (id) => films[id].cues.at(-1);
export const bound = (x, max = 1) => Math.min(max, Math.max(0, x));
export function shot(id, time) {
  const points = films[id].cues;
  const second = bound(time, duration(id));
  const index = Math.min(
    points.length - 2,
    points.findLastIndex((t) => t <= second),
  );
  const fraction = (second - points[index]) / (points[index + 1] - points[index]);
  return { index, fraction, second };
}
export function readLink(hash) {
  if (!hash) return { id: order[0], time: 0 };
  const match = /^#([a-z]+)(?:\/(0|[1-9]\d?))?$/.exec(hash);
  if (!match || !order.includes(match[1])) return null;
  const time = Number(match[2] || 0);
  return time > duration(match[1]) ? null : { id: match[1], time };
}
export const moment = (id, t) => '#' + id + '/' + Math.floor(bound(t, duration(id)));
export const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');

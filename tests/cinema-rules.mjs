import { counter } from './lib/counter.mjs';
import { films, order, shot, readLink, moment, duration, clock } from '../src/cinema/reel.js';
import { lessons } from '../src/learn/lessons.mjs';
import t from '../src/cinema/text/en.mjs';

const { is, end } = counter('cinema-rules');
const course = new Set((await lessons('en')).map((l) => l.id));
is('four illustrated lessons', order.length === 4 && order.join() === Object.keys(t.films).join());
for (const id of order) {
  const { cues, right, lesson } = films[id],
    text = t.films[id];
  is(id + ' has a course lesson', course.has(lesson));
  is(id + ' has a complete question', text.options.length === 3 && !!text.options[right] && !!text.why && !!text.hint);
  is(
    id + ' has one caption per scene',
    cues.length === 7 && text.captions.length === 6 && text.captions.every((s) => s.trim()),
  );
  is(
    id + ' short, readable scenes',
    cues[0] === 0 && cues.slice(1).every((p, i) => p - cues[i] >= 5) && duration(id) < 60,
  );
  for (let i = 0; i < 6; i++) {
    const start = shot(id, cues[i]);
    is(id + ' cue ' + i, start.index === i && start.fraction === 0 && shot(id, cues[i + 1] - 0.01).index === i);
  }
  for (let s = 0; s <= duration(id); s++) {
    const found = readLink(moment(id, s + 0.55));
    is(id + ' round trip ' + s, found?.id === id && found.time === s);
  }
  is(id + ' final frame', shot(id, 99).fraction === 1 && shot(id, -1).second === 0 && shot(id, 99).index === 5);
  is(id + ' plain link starts at beginning', readLink('#' + id)?.time === 0);
}
for (const bad of [
  '#toString',
  '#unknown/7',
  '#ticket/41',
  '#bridge/-1',
  '#bridge/NaN',
  '#outlaw/2.5',
  '#bridge//1',
  '#ticket/0?x=1',
  '#outlaw/03',
  '#firefly/8/9',
  '#%',
]) {
  is('reject ' + bad, readLink(bad) === null);
}
is('elapsed time rounds down', clock(4.91) === '0:04' && clock(71) === '1:11');
end();

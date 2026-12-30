import fs from 'node:fs';
import path from 'node:path';
import { counter } from './lib/counter.mjs';
import { languages, SITE, speaks } from '../src/shared/site.mjs';
import { SECTIONS } from '../src/learn/sections.mjs';
import { islands, journey, position } from '../src/world/model.js';
import { courses } from '../src/world/build.mjs';
const { is, end } = counter('world-rules');
const sections = Object.values(SECTIONS).map((chapter) => Object.keys(chapter));
const all = sections.flat();
const tripIds = islands.flatMap((i) => i.trips);
is('one island for each stretch', sections.length === 3 * islands.length);
is('every activity is different', new Set(tripIds).size === islands.length * 3);
for (const [i, stop] of islands.entries()) {
  is('deep link ' + stop.id, position('#' + stop.id) === i);
  const closed = sections.slice(0, 3 * i).flat();
  const log = journey(sections, closed);
  is('first reachable lesson at ' + stop.id, log.current === i && log.overall.next === sections[3 * i][0]);
}
for (const hash of ['', '#', '#__proto__', '#CAMP', '#%', 'javascript:', '#keep/2', '#missing'])
  is('unknown island ' + hash, position(hash) === -1);
for (const [i, id] of all.entries()) {
  const log = journey(
    sections,
    all.filter((x) => x !== id),
    id,
  );
  is(
    id + ' can be reopened',
    log.overall.done === all.length - 1 && log.overall.next === id && log.stops[log.current].next === id,
  );
  is(id + ' not skipped', journey(sections, all.slice(0, i), all[0]).overall.next === id);
}
const odd = journey(sections, [null, all[0], all[0], 'made-up', false], all.at(-1));
is('count known ids once, follow last open lesson', odd.overall.done === 1 && odd.current === 4);
is('malformed storage', journey(sections, { bad: true }, []).overall.done === 0);
is(
  'complete',
  journey(sections, all).stops.every((s) => s.done === s.total && !s.next),
);
const editions = await courses('en');
for (const lang of Object.keys(languages())) {
  const edition = editions[lang];
  is(lang + ' offered only when the course exists', !!edition === speaks('learn', lang));
  if (!edition) continue;
  const dir = path.join(SITE, 'world');
  const html = fs.readFileSync(path.resolve(dir, edition.href), 'utf8');
  const lessons = edition.sections.flatMap((s) => s.lessons);
  is(lang + ' all lessons in order', lessons.map((l) => l.id).join() === all.join());
  for (const { id, title, minutes } of lessons)
    is(lang + ' lesson ' + id, html.includes('id="' + id + '"') && !!title && minutes > 0);
  for (const key of tripIds) {
    const { href, available } = edition.stops[key];
    is(lang + ' activity ' + key, fs.existsSync(path.resolve(dir, href)) && available === speaks(key, lang));
  }
}
end();

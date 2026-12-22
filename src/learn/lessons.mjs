// The list of lessons, with their titles in one language
import { speaks, words } from '../shared/site.mjs';
import { SECTIONS, hourOf } from './sections.mjs';

// The sections in order, each with its lessons. text: the words of the course in one language
export function sectionsOf(text) {
  return Object.entries(SECTIONS).map(([name, minutesOf], i) => {
    const part = i + 1;
    const hour = hourOf(part);
    const { title: section, about, lessons: titles } = text.sections[name];
    const list = Object.entries(minutesOf).map(([id, minutes]) => {
      if (!titles[id]) throw new Error(`the lesson ${id} has no title in sections.${name}.lessons`);
      return { id, title: titles[id], minutes, part, hour, section };
    });
    return { part, hour, title: section, about, lessons: list };
  });
}

// For other pages that link to lessons: (await lessons('en'))[0] is { id: 'what-is-rattle', part: 1, title: 'What Rattle is' }.
// The title can stand in HTML and in an attribute. It is in English as long as nobody has translated the course.
export async function lessons(lang) {
  const sections = sectionsOf(await words('learn', speaks('learn', lang) ? lang : 'en'));
  return sections.flatMap((section) =>
    section.lessons.map(({ id, part, title }) => ({ id, part, title: title.replaceAll('"', '&quot;') })),
  );
}

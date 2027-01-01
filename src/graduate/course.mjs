import { SECTIONS } from '../learn/sections.mjs';
import { words, languages } from '../shared/site.mjs';
export const ids = Object.values(SECTIONS).flatMap((s) => Object.keys(s));
export async function certificateWords(lang) {
  const t = await words('graduate', lang);
  const total = ids.length.toLocaleString(languages()[lang].tag || lang);
  return { ...t, description: t.description.replace('#', total), statement: t.statement.replace('#', total) };
}

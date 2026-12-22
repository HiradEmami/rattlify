// Two languages nobody speaks, for tests: English in brackets with longer words. Text without brackets on such a page
// stands in the code and not in the files for translators. xr runs from right to left, to test Arabic and Persian.
import { plural } from './plural.mjs';

export const PSEUDO = { xx: { name: 'Pseudo', dir: 'ltr' }, xr: { name: 'Pseudo from the right', dir: 'rtl' } };

// 'Play' becomes '⟦Play~~⟧': about a third longer, as in Dutch or Russian
const longer = (text) => {
  const [, before, words, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  return words ? `${before}⟦${words}${'~'.repeat(Math.ceil(words.length / 3))}⟧${after}` : text;
};

// Only the words between the tags and in spoken labels, never code
export const pseudoHtml = (html) => {
  let off = 0;
  return html
    .split(/(<!--[\s\S]*?-->|<[^>]+>)/)
    .map((piece) => {
      if (piece.startsWith('<!--')) return piece;
      if (/^<(pre|code|script|style)\b/.test(piece)) off++;
      else if (/^<\/(pre|code|script|style)\b/.test(piece)) off--;
      if (piece.startsWith('<'))
        return piece.replace(
          / (aria-label|title|alt|placeholder|data-title)="([^"]+)"/g,
          (_, name, text) => ` ${name}="${longer(text)}"`,
        );
      return off || !/\p{L}{2}/u.test(piece) ? piece : longer(piece);
    })
    .join('');
};

export const pseudo = (value) => {
  if (typeof value === 'string') return pseudoHtml(value);
  if (Array.isArray(value)) return value.map(pseudo);
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pseudo(v)]));
  if (typeof value !== 'function') return value;
  // a function goes into the page as code, so its wrapper has to be code of its own too
  return new Function(
    'plural',
    `return (...a) => { const s = (${value})(...a); return typeof s === 'string' ? '⟦' + s + '~~⟧' : s; }`,
  )(plural);
};

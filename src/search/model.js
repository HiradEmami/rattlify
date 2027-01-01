// Ignore accents on Latin and Greek letters, never the vowel signs of other scripts.
// Preserve mathematical operators, in particular ≡, ∀, ≤ and the ampersand in &mut.
export function fold(value) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .normalize('NFD')
    .replace(/([\p{Script=Latin}\p{Script=Greek}])\p{M}+/gu, '$1')
    .normalize('NFC')
    .replaceAll('ς', 'σ')
    .replace(/[\u0640\u064b-\u065f\u0670\u200c\u200d\u200e\u200f]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replaceAll('ك', 'ک')
    .replaceAll('ي', 'ی')
    .replace(/\s+/g, ' ')
    .trim();
}
export const groups = ['all', 'lessons', 'reference', 'practice', 'explore'];
const quick = [
  'learn:first-contract',
  'cheatsheet:promises',
  'break:',
  'studio:',
  'daily:',
  'explorer:',
  'world:',
  'graduate:',
];
export function prepare({ records, pages }) {
  return records.map((record, index) => {
    const page = pages[record.page];
    const id = record.page + ':' + record.anchor;
    const { title, anchor, keywords, body, description } = record;
    const tag = fold(anchor || record.page);
    const heading = fold(title);
    const hints = fold(keywords);
    const excerpt = fold(description);
    const full = fold(body);
    const fields = [heading, tag, hints, excerpt, full, fold(page.title)];
    const featured = quick.indexOf(id);
    return { record, page, index, fields, featured: featured < 0 ? 100 : featured };
  });
}
const edge = (s, i) => i < 0 || i >= s.length || !/^[\p{L}\p{M}\p{N}]$/u.test(s[i]);
const weights = [90, 70, 37, 29, 14, 9];
// One missing, extra, swapped or substituted character. Never silently change a query.
function nearby(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  return (
    a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}
export function suggest(index, terms, group) {
  if (terms.length !== 1 || terms[0].length < 4 || terms[0].length > 40) return '';
  for (const { record, page } of index) {
    if (group !== 'all' && page.group !== group) continue;
    for (const word of (record.title + ' ' + record.keywords).match(/[\p{L}\p{M}\p{N}_]+/gu) ?? []) {
      if (nearby(terms[0], fold(word))) return word;
    }
  }
  return '';
}
function relevance(fields, term) {
  let best = 0;
  for (const [i, s] of fields.entries()) {
    const pos = s.indexOf(term);
    if (pos < 0) continue;
    const boost = term === s ? 4 : pos === 0 ? 2 : edge(s, pos - 1) && edge(s, pos + term.length) ? 1.65 : 1;
    best = Math.max(best, weights[i] * boost);
  }
  return best;
}
// Each word must occur, but not necessarily in the same part of a result.
export function search(index, query, group = 'all') {
  const phrase = fold(query.slice(0, 120));
  const terms = [...new Set(phrase.split(' ').filter(Boolean))];
  const totals = Object.fromEntries(groups.map((k) => [k, 0]));
  const hits = [];
  for (const item of index) {
    let score = 0;
    for (const term of terms) {
      const n = relevance(item.fields, term);
      if (!n) {
        score = 0;
        break;
      }
      score += n;
    }
    if (terms.length && !score) continue;
    const [heading, tag] = item.fields;
    if (phrase) {
      if (phrase === tag || phrase === heading) score += 500;
      if (terms.length > 1 && heading.includes(phrase)) score += 120;
    } else score = -item.featured;
    totals.all++;
    totals[item.page.group]++;
    if (group === 'all' || group === item.page.group) hits.push({ item, score });
  }
  hits.sort((a, b) => b.score - a.score || a.item.index - b.item.index);
  return { results: hits.map((r) => r.item), terms, totals };
}

// Locate matches in the original spelling, including combining characters.
export function spans(value, terms) {
  if (!terms.length) return [];
  const folded = fold(value);
  const matches = [];
  for (const term of terms) {
    let pos = 0;
    while ((pos = folded.indexOf(term, pos)) !== -1) {
      matches.push([pos, pos + term.length]);
      pos += term.length;
      if (matches.length >= 100) break;
    }
  }
  if (!matches.length) return [];
  matches.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of matches) {
    const last = merged.at(-1);
    if (last && start <= last[1]) last[1] = Math.max(end, last[1]);
    else merged.push([start, end]);
  }
  if (folded.length === value.length) return merged;
  const offsets = [];
  let ix = 0;
  for (const char of value) {
    const n = /\s/.test(char) ? 1 : fold(char).length;
    for (let j = 0; j < n; j++) offsets.push(ix);
    ix += char.length;
  }
  offsets.push(value.length);
  return merged.map(([a, b]) => [offsets[a], offsets[b]]);
}
export function snippet(record, terms) {
  const { description, body, title = '' } = record;
  const intro = fold(description);
  const term = terms.find((t) => !fold(title).includes(t) && !intro.includes(t) && fold(body).includes(t));
  const source = term ? body : description;
  const pos = term ? (spans(source, [term])[0]?.[0] ?? 0) : 0;
  const from = Math.max(0, pos - 48);
  let start = from > 0 ? Math.max(source.lastIndexOf(' ', from) + 1, from - 14) : 0;
  if (/[\uDC00-\uDFFF]/.test(source.charAt(start))) start--;
  let end = start + 155;
  const boundary = source.lastIndexOf(' ', end);
  if (source.length > end && boundary > end - 26 && boundary > pos + (term?.length ?? 0)) end = boundary;
  if (/[\uD800-\uDBFF]/.test(source.charAt(end - 1))) end--;
  return (start ? '…' : '') + source.slice(start, end).trim() + (source.length > end ? '…' : '');
}

// The search. It shows the rows that have every word, and whole parts whose title or code does. Questions work too:
// "how do I write a loop proof" looks for loop and proof. The best part comes first.

const find = $('.tools input');
const main = $('main');

/* Text that can be searched */

// Small letters and plain quotes. A message from Rattle that was pasted has other numbers and names than the one here.
const clean = (text) =>
  text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[`“”]/g, '')
    .replace(/ℓ\d+/g, 'ℓ')
    .replace(/loop-\S+(?= is not a field)/g, 'loop-i')
    .replace(/\s+/g, ' ')
    .trim();
const textOf = (element) => clean(element.textContent);
const textWithoutButtons = (figure) => {
  const copy = figure.cloneNode(true);
  for (const button of $$('.copy', copy)) button.remove();
  return textOf(copy);
};

// words: only letters and numbers, with a space around each word. pieces: the same with all signs
const searchable = (text) => ({ text, words: ` ${text.replace(/[^\p{L}\p{N}_]+/gu, ' ')} `, pieces: ` ${text} ` });
// Words that aren't on the page. They are found by how they start, and never by something in the middle.
const hidden = (text) => ({ ...searchable(text), isHidden: true });

// Chinese and Japanese have no spaces between words
const NO_SPACES = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const isSign = (word) => /^[^\p{L}\p{N}]+$/u.test(word);
const isPlainWord = (word) => /^[\p{L}\p{N}]+$/u.test(word) && !NO_SPACES.test(word);

const hasExactly = (place, word) => place.words.includes(` ${word} `) || place.pieces.includes(` ${word} `);
const has = (place, word) => {
  if (place.isHidden && isSign(word)) return hasExactly(place, word);
  // "or" isn't in "for", but "loop" is in "loops"
  if (isPlainWord(word) && (word.length < 4 || place.isHidden)) return place.words.includes(` ${word}`);
  return place.text.includes(word);
};

/* What is on the page */

const parts = $$('.block').map((element) => {
  const { first, also, rows } = T.hiddenWords[element.id];
  return {
    element,
    title: searchable(textOf($('h2', element))),
    first: first.split(' '),
    also: hidden(`${first} ${also}`.trim()),
    signs: $$('.signs b', element).map(textOf),
    notes: $$('.note, figure', element),
    rest: searchable($$('.note, figure, .signs, .check', element).map(textWithoutButtons).join(' ')),
    rows: $$('.rows > div', element).map((row, i) => ({
      element: row,
      code: searchable(textOf($('dt', row))),
      says: searchable(textOf($('dd', row))),
      also: hidden(rows[i]),
    })),
  };
});
const everything = searchable(
  parts
    .flatMap(({ title, also, rest, rows }) => [
      title,
      also,
      rest,
      ...rows.flatMap((row) => [row.code, row.says, row.also]),
    ])
    .map((place) => place.text)
    .join(' '),
);

/* What was asked */

const SMALL = new Set(T.search.small.split(' '));
const SOFT = new Set(T.search.soft.split(' '));
const OPTIONAL = new Set(T.search.optional.split(' '));
const ENDINGS = T.search.endings.split(' ');

// "it does not work" is a question about an error. Group 1 is what stands in front of it.
const FAILING = (() => {
  const { lists } = T.search.failing;
  const oneOf = (list) => `(?:${list.map((words) => words.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`;
  const all = lists.map(oneOf);
  if (NO_SPACES.test(lists.flat().join(''))) return new RegExp(`()${all.join('')}`, 'gu');
  return new RegExp(`(^|[^\\p{L}\\p{N}_])${all.join(' ')}(?![\\p{L}\\p{N}_])`, 'gu');
})();

const splitWords = (asked) =>
  asked.split(' ').flatMap((word) => {
    if (!NO_SPACES.test(word) || !Intl.Segmenter) return word;
    const segmenter = new Intl.Segmenter(document.documentElement.lang, { granularity: 'word' });
    return [...segmenter.segment(word)].filter((piece) => piece.isWordLike).map((piece) => piece.segment);
  });

const questionWords = (asked) =>
  splitWords(asked.replace(FAILING, `$1 ${T.search.failing.means} `))
    .map((word) => word.replace(/^([\p{L}'-]{2,})[?.,;:؟،؛？。，、；：]+$/u, '$1'))
    .filter((word) => word && !SMALL.has(word));

// A word that isn't on the page may be there with another ending: loops, terminating
const withoutEnding = (word) => {
  if (has(everything, word) || !/^\p{L}+$/u.test(word)) return word;
  const stems = ENDINGS.filter((ending) => word.endsWith(ending) && word.length - ending.length >= T.search.stem);
  return stems.map((ending) => word.slice(0, -ending.length)).find((stem) => has(everything, stem)) ?? word;
};

const wordsToFind = (asked) => {
  const all = questionWords(asked);
  const important = all.filter((word) => !SOFT.has(word));
  return [...new Set((important.length ? important : all).map(withoutEnding))];
};

// "not" and single letters may be meant as they stand. If nothing has them together with the other words, they go.
const attempts = (words) => {
  const firm = words.filter((word) => !OPTIONAL.has(word) && !/^[a-z]$/.test(word));
  return firm.length && firm.length < words.length ? [words, firm] : [words];
};

/* How well something fits */

const rowPoints = (row, word) => {
  if (isSign(word) && hasExactly(row.also, word)) return 7;
  if (hasExactly(row.code, word)) return 6;
  if (/[^\p{L}]/u.test(word) && has(row.code, word)) return 6;
  if (hasExactly(row.also, word)) return 5;
  return [row.code, row.says, row.also].some((place) => has(place, word)) ? 1 : 0;
};
const hiddenPoints = (part, word) => {
  if (part.first.includes(word)) return 9;
  if (!has(part.also, word)) return 0;
  return hasExactly(part.also, word) ? 6 : 1;
};
const titlePoints = (part, word) => {
  if (!has(part.title, word)) return 0;
  return SOFT.has(word) ? 1 : 8;
};
// The title counts most, then the hidden words, then code, then the rest
const points = (part, word) =>
  titlePoints(part, word) +
  hiddenPoints(part, word) +
  (part.signs.includes(word) ? 5 : 0) +
  Math.max(has(part.rest, word) ? 1 : 0, ...part.rows.map((row) => rowPoints(row, word)));

// "where do I put the proof" looks only for proof, but "where" and "put" still say which part should come first
const extraPoints = (part, asked, words) =>
  questionWords(asked).filter((word) => SOFT.has(word) && !words.includes(word) && part.first.includes(word)).length *
  9;

/* Showing it */

// Hides the rows of a part that don't have all the words. Is anything left?
function showWhatFits(part, words, asked) {
  const allIn = (...places) => words.every((word) => places.some((place) => has(place, word)));
  const wasPasted = (row) => row.code.text.length > 14 && asked.includes(row.code.text);

  const wholePart = allIn(part.title, part.also, part.rest);
  let left = wholePart;
  for (const row of part.rows) {
    const fits = wholePart || allIn(part.title, part.also, row.code, row.says, row.also) || wasPasted(row);
    row.element.hidden = !fits;
    left ||= fits;
  }
  for (const note of part.notes) note.hidden = !wholePart;
  return left;
}

function showEverythingIn(part) {
  for (const row of part.rows) row.element.hidden = false;
  for (const note of part.notes) note.hidden = false;
}

function showWhatHasAll(words, asked) {
  for (const some of attempts(words)) {
    const shown = parts.filter((part) => {
      const fits = showWhatFits(part, some, asked);
      part.element.hidden = !fits;
      return fits;
    });
    if (shown.length) return shown;
  }
  return [];
}

// No part has all the words: take the parts that have most of them
function showClosest(words, asked) {
  const found = new Map(parts.map((part) => [part, words.filter((word) => points(part, word) > 0)]));
  const most = Math.max(...[...found.values()].map((list) => list.length));
  if (!most) return [];
  const shown = parts.filter((part) => found.get(part).length === most);
  for (const part of shown) {
    part.element.hidden = false;
    if (!showWhatFits(part, found.get(part), asked)) showEverythingIn(part);
  }
  return shown;
}

// The best part comes first, and afterwards all of them go back to their places
const places = $$('.cols').map((column) => [column, [...column.children]]);
let isSorted = false;
function sortParts(shown, words, asked) {
  if (isSorted) for (const [column, children] of places) column.append(...children);
  isSorted = words.length > 0;
  if (!isSorted) return;
  const total = new Map(
    shown.map((part) => [part, words.reduce((sum, word) => sum + points(part, word), extraPoints(part, asked, words))]),
  );
  const best = [...shown].sort((a, b) => total.get(b) - total.get(a));
  main.prepend(...best.map((part) => part.element));
}

function sayWhatWasFound(count, isClosest, isSearching) {
  const nothing = count ? '' : T.nothing(find.value.trim());
  $('.found').textContent = isSearching && count && !isClosest ? T.found(count) : '';
  $('#none').hidden = count > 0;
  $('#none p').textContent = nothing;
  $('#near').hidden = !isClosest;
  if (!isSearching) say('');
  else if (!count) say(nothing);
  else say(isClosest ? T.closestAloud(count) : T.foundAloud(count));
}

function search() {
  const asked = clean(find.value);
  const words = wordsToFind(asked);
  const fitting = showWhatHasAll(words, asked);
  const shown = fitting.length ? fitting : showClosest(words, asked);
  sortParts(shown, words, asked);
  document.documentElement.classList.toggle('finding', words.length > 0);
  sayWhatWasFound(shown.length, shown.length > 0 && !fitting.length, words.length > 0);
}

find.addEventListener('input', search);
$('#none button').addEventListener('click', () => {
  find.value = '';
  search();
  find.focus();
});
// When you come back to the page, some browsers put your words into the field again
addEventListener('pageshow', () => {
  if (find.value) search();
});

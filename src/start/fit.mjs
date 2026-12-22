// The first screen is exactly as high as the window, and the English words fit. Other languages need more room, so the
// builder estimates how wide their words are and tells first-screen.css, in variables, to make a title smaller or to
// keep more lines free. If nothing is longer than in English, it has nothing to tell.

// The letters of Chinese, Japanese and Korean are squares, and a line may break after each of them
const SQUARE =
  '[\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}\\u3000-\\u303f\\uff00-\\uff60]';
const isSquare = new RegExp(SQUARE, 'u');
const piecesOf = (text) => text.match(new RegExp(`${SQUARE}|(?:(?!${SQUARE})\\S)+|\\s+`, 'gu')) ?? [];

// About how wide a letter is, in em. A language with a title font of its own may have wide letters in it.
const letterWidth = (letter, inOwnFont) => {
  if (/\p{M}/u.test(letter)) return 0; // an accent that stands on the letter before it
  if (isSquare.test(letter)) return 1;
  if (/\p{Script=Arabic}/u.test(letter)) return 0.45;
  const stretch = inOwnFont ? 1.3 : 1;
  if (/[mwMWжмшщюфы]/.test(letter)) return 0.85 * stretch;
  if (/\p{Lu}/u.test(letter)) return 0.68 * stretch;
  if (/[\s.,:!’'“”ijltfrI]/.test(letter)) return 0.35 * stretch;
  return 0.56 * stretch;
};
const widthOf = (text, inOwnFont) => [...text].reduce((width, letter) => width + letterWidth(letter, inOwnFont), 0);

// Into how many lines a text breaks, if a line has room for so many em
const linesOf = (text, room) => {
  let lines = 1;
  let used = 0;
  for (const piece of piecesOf(text)) {
    const width = widthOf(piece);
    if (used > 0 && used + width > room && piece.trim()) {
      lines++;
      used = 0;
    }
    used += width;
  }
  return lines;
};

// How wide the longer half is, if a text is broken into two lines as evenly as possible
const widthInTwoLines = (text, inOwnFont) => {
  const pieces = piecesOf(text);
  const width = (some) => widthOf(some.join('').trim(), inOwnFont);
  return Math.min(...pieces.map((_, i) => Math.max(width(pieces.slice(0, i)), width(pieces.slice(i)))));
};

// 0.8 if only 80 % of the text fits, and nothing if all of it fits
const shrink = (room, width) => (width > room ? Math.floor((room / width) * 100) / 100 : undefined);

// ' style="--title:0.8"', or nothing if no variable has a value
const styleWith = (variables) => {
  const set = Object.entries(variables).filter(([, value]) => value !== undefined);
  return set.length ? ` style="${set.map(([name, value]) => `${name}:${value}`).join(';')}"` : '';
};

// The big letters beside Rattle: in one line, or in two on a phone
const HANGS_BELOW_THE_LINE = new RegExp(`[gjpqyQçşţдруфцщДЦЩ]|[^\\p{L}\\p{M}\\s]|\\p{Script=Arabic}|${SQUARE}`, 'u');
export function fitHeading(heading, inOwnFont) {
  return styleWith({
    '--one-line': shrink(5.55, widthOf(heading, inOwnFont)),
    '--two-lines': shrink(3, widthInTwoLines(heading, inOwnFont)),
    // English letters stand on the ground. Letters like g and p need room below the line.
    '--drop': HANGS_BELOW_THE_LINE.test(heading) ? '.16em' : undefined,
  });
}

const longest = (tiles, key, inOwnFont) => Math.max(...tiles.map((tile) => widthOf(tile[key], inOwnFont)));
const mostLines = (tiles, key, room) => Math.max(...tiles.map((tile) => linesOf(tile[key], room)));

// Are the descriptions on the four tiles longer than the English ones?
export const isWordy = (tiles) => longest(tiles, 'about') > 34;

// The four tiles, each with title, about and short. All of them get the size and the lines of the longest one, so that
// their buttons stay level.
export function fitTiles(tiles, inOwnFont) {
  const shortLines = mostLines(tiles, 'short', 8);
  const wordy = isWordy(tiles);
  return styleWith({
    '--title': shrink(5.7, longest(tiles, 'title', inOwnFont)),
    '--short-lines': shortLines > 1 ? shortLines : undefined,
    // in tiles of more than 240 px, of more than 185 px, and in smaller ones
    '--lines': wordy ? mostLines(tiles, 'about', 15) : undefined,
    '--lines-narrow': wordy ? mostLines(tiles, 'about', 9) : undefined,
    '--lines-slim': wordy ? mostLines(tiles, 'about', 7.9) : undefined,
  });
}

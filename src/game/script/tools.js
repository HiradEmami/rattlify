// Small tools that all the other parts use.
const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const canvas = $('canvas');
const ctx = canvas.getContext('2d');

// Some people ask their computer for less motion. They get no shaking and less confetti.
const lessMotion = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- numbers ---------- */
const TAU = Math.PI * 2; // a whole turn
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
// What lies between two numbers: mix(10, 20, 0.5) is 15
const mix = (from, to, share) => from + (to - from) * share;

/* ---------- luck ---------- */
// chance(0.2) is true in one of five cases
const chance = (share) => Math.random() < share;
const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const randomOf = (list) => list[Math.floor(Math.random() * list.length)];
function shuffle(list) {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
  }
  return mixed;
}

/* ---------- words ---------- */
// All words come from text/<language>.mjs and are in T. Some of them are functions, because there is a number in them.
const words = (text, ...numbers) => (typeof text === 'function' ? text(...numbers) : text);

// 1250 becomes 1,250 in English and 1.250 in Dutch, with the same digits everywhere as on the runners
const numberFormat = new Intl.NumberFormat(`${root.lang}-u-nu-latn`);
const grouped = (number) => numberFormat.format(number);

// In Arabic and Persian a sentence runs from right to left, but “7 % 2”, “+30” and “← ↓ →” inside it don't.
// Two signs that nobody sees hold such a piece together: U+2066 in front of it and U+2069 behind it.
const fromRightToLeft = root.dir === 'rtl';
const leftToRight = (piece) => (fromRightToLeft ? `\u2066${piece}\u2069` : piece);
const FORMULAS = [
  /← ↓ →/,
  /Stampede!/,
  /\+\d+(?:[.,]\d+)*/, // +30
  /(?:[a-z]\w*|\d+)(?:\s[+%<≤≢≡×]\s(?:[a-z]\w*|\d+))+/, // a + b, 7 % 2, x < 200
];
const FORMULA = new RegExp(FORMULAS.map((one) => one.source).join('|'), 'g');
const withFormulas = (text) => (fromRightToLeft ? text.replace(FORMULA, leftToRight) : text);

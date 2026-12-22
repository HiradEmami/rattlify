// Small helpers for all the other scripts.
const $ = (selector, inside = document) => inside.querySelector(selector);
const $$ = (selector, inside = document) => [...inside.querySelectorAll(selector)];

const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
// From 0 to 1, fast at first and slower towards the end
const ease = (part) => 1 - (1 - clamp(part)) ** 3;

// The keys are also the names of the CSS classes with the colours of each language
const LANGUAGES = [
  { key: 'ts', name: 'TypeScript' },
  { key: 'py', name: 'Python' },
  { key: 'rs', name: 'Rust' },
  { key: 'c', name: 'C' },
  { key: 'ra', name: 'Rattle' },
];
const nameOf = (language) => LANGUAGES.find(({ key }) => key === language).name;

// For people who asked their computer for less motion, every scene jumps to its end
const lessMotion = matchMedia('(prefers-reduced-motion:reduce)');
let still = lessMotion.matches;
lessMotion.addEventListener?.('change', (event) => {
  still = event.matches;
});

// On small screens the five scenes lie on top of each other, see swipe.js
const small = matchMedia('(max-width:1099px)');

// Did a finger or a pen touch the page last, and not a mouse? Only then the phone vibrates.
let touch = false;
const noteTouch = (event) => {
  touch = event.pointerType !== 'mouse';
};
function vibrate(pattern) {
  if (!touch) return;
  try {
    navigator.vibrate?.(pattern);
  } catch {} // some browsers forbid it
}

// The first finger, or the left button of the mouse
const isMainPointer = (event) => event.isPrimary && !event.button;
const hasModifier = (event) => event.altKey || event.ctrlKey || event.metaKey;
// After setPointerCapture an element gets all moves, also those outside of it. It fails if the finger is gone already.
function capture(element, pointerId) {
  try {
    element.setPointerCapture(pointerId);
  } catch {}
}

const pressed = (button, yes) => button.setAttribute('aria-pressed', yes);

// Makes a text in a drawing smaller if it is wider than its place, as some translations are
function fitText(text, room) {
  const shrink = () => {
    const width = text.getComputedTextLength();
    if (width > room) text.setAttribute('font-size', (text.getAttribute('font-size') * room) / width);
  };
  shrink();
  document.fonts?.ready.then(shrink); // and again with the right letters
}

// This page can also stand alone, somewhere else. Then there is no start page and no other language to go to.
if (!/\/bridge\//.test(location.pathname)) $$('.start, .languages').forEach((element) => element.remove());

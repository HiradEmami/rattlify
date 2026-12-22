// What all parts of the script use. build.mjs puts the parts into one function, so they share these names, and T, the
// words of the page in its language.
const $ = (selector, inside = document) => inside.querySelector(selector);
const $$ = (selector, inside = document) => [...inside.querySelectorAll(selector)];
const clamp = (value, least = 0, most = 1) => Math.min(most, Math.max(least, value));

const root = document.documentElement;
const body = document.body;
const home = $('#home');
const lessons = $$('.lesson');
const ids = lessons.map((lesson) => lesson.id);
const currentLesson = () => $('.lesson:not([hidden])'); // null on the overview

const calm = matchMedia('(prefers-reduced-motion: reduce)');
root.classList.add('js'); // the styles hide what doesn't work without a script

// What is remembered, in this browser only. It may be turned off.
const store = {
  get(name, otherwise) {
    try {
      return JSON.parse(localStorage.getItem(`learn-rattle.${name}`)) ?? otherwise;
    } catch {
      return otherwise;
    }
  },
  set(name, value) {
    try {
      localStorage.setItem(`learn-rattle.${name}`, JSON.stringify(value));
    } catch {}
  },
};

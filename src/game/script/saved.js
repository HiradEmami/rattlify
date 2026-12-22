// What the browser remembers until the next visit. Without storage the game works too, it only forgets.
const SAVED_AS = 'learn-rattle.stampede';

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_AS));
  } catch {
    return null;
  }
}

const saved = {
  best: 0, // the best score
  big: false, // has the player seen the big stampede?
  taught: false, // and the first lesson, with 42 and 3?
  mute: false,
  slow: false, // the switch “Slower runners”
  ...readSaved(),
};
// Somebody may have written anything into the storage
if (!Array.isArray(saved.knows)) saved.knows = []; // the kinds of rules that were explained already
saved.best = Number.isFinite(+saved.best) ? Math.max(0, +saved.best) : 0;

function keep() {
  try {
    localStorage.setItem(SAVED_AS, JSON.stringify(saved));
  } catch {} // the storage is full or switched off
}

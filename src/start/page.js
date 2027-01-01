// The words are in T, see text/. saved(), useSavedMode(), wantsChristmas() and dressUp() are in head.js.

// Back for more? Then the button of the course says so.
const courseButton = document.querySelector('.dusk .button');
const nameCourseButton = () => {
  courseButton.textContent = saved('closed')?.length ? T.goOn : T.learn;
};
nameCourseButton();

// The language links still work when scripts are disabled.
const picker = document.querySelector('.picker');
if (picker) {
  const dismiss = (event) => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  };
  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}

// The little tree switches Christmas off and on
const tree = document.querySelector('.tree');
const showChristmas = (on) => {
  dressUp(on);
  tree.setAttribute('aria-pressed', on);
};
showChristmas(wantsChristmas());
tree.addEventListener('click', () => {
  const on = tree.getAttribute('aria-pressed') === 'false';
  try {
    localStorage.setItem('learn-rattle.christmas', on);
  } catch {} // then it only counts until you leave the page
  showChristmas(on);
});

// One wrong letter is enough: then the code doesn't do what the promise says. This only shows the idea, no real
// build runs here.
const example = document.querySelector('.try');
const [inThen, inElse] = example.querySelectorAll('i');
const rattle = example.querySelector('.w');

example.querySelector('button').addEventListener('click', (event) => {
  const broken = example.classList.toggle('broken');
  inThen.textContent = broken ? 'x' : 'y';
  inElse.textContent = broken ? 'y' : 'x';
  rattle.dataset.eye = broken ? 'wide' : 'open';
  rattle.dataset.m = broken ? 'o' : 'smile';
  example.querySelector('[role=status]').textContent = broken ? T.broken : T.proved;
  event.target.textContent = broken ? T.repairIt : T.breakIt;
});

// The Back button can bring this page back just as you left it, and you may have been in the course meanwhile
addEventListener('pageshow', () => {
  useSavedMode();
  showChristmas(wantsChristmas());
  nameCourseButton();
});

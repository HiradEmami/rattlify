// The words are in T, see text/. saved() and useSavedMode() are in head.js.

// Back for more? Then the button of the course says so.
const nameCourseButton = () => {
  document.querySelector('.dusk .button').textContent = saved('closed')?.length ? T.goOn : T.learn;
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
  nameCourseButton();
});

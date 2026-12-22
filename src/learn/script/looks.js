// Two looks, the canyon and a plain one, each with a light and a dark mode. A button says what it switches to.
// before-drawing.js has already set what was chosen last time.
const SWITCH_ICONS = {
  dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  light:
    '<circle cx="12" cy="12" r="4.6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  plain:
    '<path fill-rule="evenodd" d="M12 3a9 9 0 0 0 0 18c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.7-.4-1-.2-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8zM6.5 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>',
  canyon:
    '<circle cx="18" cy="6.5" r="3.2"/><path d="M1 20.5c2.5-1.5 3-3.5 3.5-6.5l.7-4.5h7.6l.7 4.5c.5 3 1 5 3.5 6.5zM15.5 13.5h5.2l.5 3c.2 1.7.7 3 1.8 4h-4.9c-1.2-1.5-2.2-3.8-2.6-7z"/>',
};
const lookButton = $('.look');
const themeButton = $('.theme');
const isPlain = () => root.dataset.look === 'plain';

function showSwitch(button, to) {
  $('span', button).textContent = T[to];
  button.title = T[to];
  $('svg', button).innerHTML = SWITCH_ICONS[to];
}

function setTheme(theme) {
  root.dataset.theme = theme;
  showSwitch(themeButton, theme === 'dark' ? 'light' : 'dark');
}

function setLook(look) {
  root.dataset.look = look;
  showSwitch(lookButton, look === 'plain' ? 'canyon' : 'plain');
  for (const style of $$('style[data-look]')) style.media = style.dataset.look === look ? 'all' : 'not all';
}

setTheme(root.dataset.theme);
setLook(root.dataset.look);

themeButton.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  store.set('theme', root.dataset.theme);
  if (isPlain()) drawSquare(); // in the canyon it has the same colours in both modes
});

// An answer to a click fades from one colour to the other. A change of look or page doesn't.
function stopFading() {
  for (const element of $$('.turning')) element.classList.remove('turning');
}

// All lines of text on the page you see, in both looks the same ones
const linesOf = (view) =>
  $$('h1, h2, p, li, figure, tr, legend, label, summary, footer', view).filter((line) => !line.closest('.fact'));

// A closed hint also has lines, and the browser even says where they would be
const isVisible = (line) =>
  line.getClientRects().length > 0 && (line.matches('summary') || !line.closest('details:not([open])'));

// The line you are reading, which is the first one below the bar: its number and how far from the top it stands
let lastSwitch = null;
function readingPlace() {
  const view = currentLesson() || home;
  // If you switch again without scrolling, the same line is used, so going back and forth doesn't drift
  if (lastSwitch?.view === view && lastSwitch.scrolled === scrollY) return lastSwitch;

  const barHeight = $('.bar').offsetHeight;
  const lines = linesOf(view);
  const isBelowBar = (line) => isVisible(line) && line.getBoundingClientRect().bottom > barHeight;
  const number = scrollY > 0 ? lines.findIndex(isBelowBar) : -1; // -1: at the very top
  const element = lines[number];
  return { view, number, element, top: element?.getBoundingClientRect().top };
}

// The two looks differ in height, so what you were reading is put back where it was
lookButton.addEventListener('click', () => {
  const place = readingPlace();
  stopFading();
  setLook(isPlain() ? 'canyon' : 'plain');
  store.set('look', root.dataset.look);
  drawScenery();
  drawSquare();
  showInSideList();
  if (place.element) scrollBy(0, place.element.getBoundingClientRect().top - place.top);
  lastSwitch = { ...place, scrolled: scrollY };
});

// One lesson at a time: the part of the address after # says which. Hidden lessons can still be found with the browser's
// own search.
const menu = $('.menu'); // opens the list of lessons on a small screen
const side = $('.side'); // the list itself
const isListOpen = () => body.classList.contains('listing');

function openList(open) {
  body.classList.toggle('listing', open);
  menu.setAttribute('aria-expanded', open);
}

// Keeps the current lesson in view in the list at the side
function showInSideList() {
  const link = $('[aria-current]', side);
  if (!link || !side.clientHeight) return;
  const top = link.getBoundingClientRect().top - side.getBoundingClientRect().top;
  if (top < 40 || top > side.clientHeight - 60) side.scrollTop += top - side.clientHeight / 3;
}

// jump: go to the top, or back to where you were. Not if the browser has just found something on the page.
function showPage(wanted, jump = true) {
  const id = ids.includes(wanted) ? wanted : 'home';
  const page = document.getElementById(id);
  body.dataset.view = id === 'home' ? 'home' : 'lesson';
  home.hidden = id !== 'home';
  for (const lesson of lessons) {
    if (lesson.id === id) lesson.removeAttribute('hidden');
    else lesson.setAttribute('hidden', 'until-found');
  }
  for (const link of $$('a', side)) {
    if (link.dataset.for === id) {
      link.setAttribute('aria-current', 'page');
      link.closest('details').open = true;
    } else link.removeAttribute('aria-current');
  }
  showInSideList();
  openList(false);
  stopFading();
  if (id !== 'home') store.set('last', id);
  showGoals();
  drawScenery();
  document.title = id === 'home' ? T.title : T.pageTitle(page.dataset.title);
  if (jump) {
    scrollToPlace();
    $('h1', page).focus({ preventScroll: true });
  }
}

const idInAddress = () => {
  try {
    return decodeURIComponent(location.hash.slice(1));
  } catch {
    return '';
  }
};
addEventListener('hashchange', () => {
  if (idInAddress() !== 'main') showPage(idInAddress());
});
for (const lesson of lessons) {
  lesson.addEventListener('beforematch', () => {
    showPage(lesson.id, false);
    history.replaceState(null, '', `#${lesson.id}`);
  });
}

// The browser's history remembers the line you were reading, because the same line is somewhere else in the other look
let restTimer = 0;
function rememberPlace() {
  clearTimeout(restTimer);
  const { number, top } = readingPlace();
  try {
    history.replaceState({ scrolled: scrollY, number, top }, '');
  } catch {}
}
addEventListener(
  'scroll',
  () => {
    clearTimeout(restTimer);
    restTimer = setTimeout(rememberPlace, 150);
  },
  { passive: true },
);
addEventListener(
  'click',
  (event) => {
    if (event.target.closest('a, .done')) rememberPlace();
  },
  true,
);

let placeToReturnTo = null; // on a page that you come back to
addEventListener('popstate', (event) => {
  placeToReturnTo = event.state;
});
function scrollToPlace() {
  const place = placeToReturnTo;
  placeToReturnTo = null;
  scrollTo(0, place?.scrolled ?? 0);
  const line = place?.number >= 0 && linesOf(currentLesson() || home)[place.number];
  if (line && isVisible(line)) scrollBy(0, line.getBoundingClientRect().top - place.top);
}

// The Back button can also bring the whole page back just as you left it, and then other pages may have changed things
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  const look = store.get('look', root.dataset.look);
  const theme = store.get('theme', root.dataset.theme);
  const isOtherLook = look !== root.dataset.look;
  const closedBefore = [...closed].join();
  readClosedGoals();
  showGoals();
  if (theme !== root.dataset.theme) setTheme(theme);
  if (isOtherLook) setLook(look);
  if (isOtherLook || closedBefore !== [...closed].join()) drawScenery();
  drawSquare();
});

$('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  $('h1', currentLesson() || home).focus();
});

// The list on a small screen
menu.addEventListener('click', () => {
  stayOnThisPage(); // opening the list stops the walk to the next lesson
  openList(!isListOpen());
  if (isListOpen()) $('[aria-current]', side)?.scrollIntoView({ block: 'center' });
});
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !isListOpen()) return;
  openList(false);
  menu.focus();
});
$('#main').addEventListener('focusin', () => {
  if (isListOpen()) openList(false);
});
side.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && link.hash === location.hash) openList(false);
});

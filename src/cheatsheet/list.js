// The list of all parts. It is always there on a wide screen, and behind a button on a small one.

const desk = $('.desk');
const side = $('.side');
const list = $('#parts');
const openButton = $('#open');
const isWide = matchMedia('(min-width: 1240px)');

const scrollToTop = (top) => scrollTo({ top, behavior: 'instant' });
const goToDesk = () => scrollToTop(desk.offsetTop); // just below the picture, where the search field sticks to the top

/* Opening and closing */

const isOpen = () => list.classList.contains('shown');
let comeBackTo = null; // where you were, if the page had to scroll to show the list

function openList() {
  if (isOpen()) return;
  list.classList.add('shown');
  openButton.setAttribute('aria-expanded', true);
  const isBelowPicture = side.getBoundingClientRect().top > 0;
  comeBackTo = isBelowPicture ? scrollY : null;
  if (isBelowPicture) goToDesk();
}
function closeList({ stay = false } = {}) {
  if (!isOpen()) return;
  list.classList.remove('shown');
  openButton.setAttribute('aria-expanded', false);
  if (comeBackTo !== null && !stay) scrollToTop(comeBackTo);
  comeBackTo = null;
}

openButton.addEventListener('click', () => (isOpen() ? closeList() : openList()));
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.side')) closeList({ stay: true });
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !isOpen()) return;
  closeList();
  openButton.focus({ preventScroll: true });
});

/* What you find starts right under the field */

find.addEventListener('input', () => {
  closeList({ stay: true });
  if (find.value.trim() && (!isWide.matches || scrollY > desk.offsetTop)) goToDesk();
});
find.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || !find.value.trim()) return;
  find.blur();
  goToDesk();
});

/* The list marks the part that you see */

const target = (link) => document.getElementById(link.hash.slice(1));
const entries = $$('#parts li a').map((link) => ({ link, part: target(link) }));
const groups = $$('#parts > div').map((element) => ({ element, group: target(element.firstChild) }));
let picked = ''; // the part you chose from the list. It stays marked as long as you see it
let sawPicked = false;
let nextFrame = 0;

function isSeen({ part }) {
  const { top, bottom, height } = part.getBoundingClientRect();
  const covered = isWide.matches ? 0 : 70; // the bar
  const seen = Math.min(bottom, innerHeight) - Math.max(top, covered);
  return height > 0 && (seen > height * 0.6 || seen > innerHeight * 0.35);
}
// The one you chose, or else the highest. What is less than 3 pixels higher stands side by side with it.
function partToMark() {
  const seen = entries.filter(isSeen);
  const top = ({ part }) => part.getBoundingClientRect().top;
  const highest = (best, entry) => (top(entry) < top(best) - 3 ? entry : best);
  return seen.find(({ part }) => part.id === picked) ?? (seen.length ? seen.reduce(highest) : undefined);
}

function markList() {
  nextFrame = 0;

  // While you search, the list has only what was found, or everything if nothing was
  const nothingFound = entries.every(({ part }) => part.hidden);
  for (const { link, part } of entries) link.parentNode.hidden = part.hidden && !nothingFound;

  const here = partToMark();
  for (const entry of entries) {
    entry.link.classList.toggle('in', entry === here);
    if (entry === here) entry.link.setAttribute('aria-current', 'true');
    else entry.link.removeAttribute('aria-current');
  }

  const seesPicked = !!here && here.part.id === picked;
  if (sawPicked && !seesPicked) picked = '';
  sawPicked = seesPicked;

  const line = innerHeight * 0.4;
  const current = groups.findLast(({ group }) => group.getBoundingClientRect().top < line) ?? groups[0];
  for (const entry of groups) {
    entry.element.classList.toggle('now', entry === current);
    entry.element.hidden = $$('li', entry.element).every((item) => item.hidden);
  }
}
const markListSoon = () => {
  nextFrame ||= requestAnimationFrame(markList);
};
const pick = (hash) => {
  picked = hash.slice(1);
  sawPicked = false;
  markListSoon();
};

list.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  if (find.value) {
    find.value = '';
    search();
  }
  closeList({ stay: true });
  pick(link.hash);
});
addEventListener('hashchange', () => pick(location.hash));
addEventListener('scroll', markListSoon, { passive: true });
addEventListener('resize', markListSoon);
find.addEventListener('input', markListSoon);
$('#none button').addEventListener('click', markListSoon);
pick(location.hash);
markList();

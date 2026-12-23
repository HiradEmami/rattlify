// Runs before the page is drawn. The course keeps what you chose and did there in this browser, and only there.
const saved = (name) => {
  try {
    return JSON.parse(localStorage.getItem('learn-rattle.' + name));
  } catch {
    return null;
  }
};

// The light or dark mode that was chosen in the course, if there is one
const useSavedMode = () => {
  const mode = saved('theme');
  if (mode) document.documentElement.dataset.theme = mode;
};

// From 1 December to 6 January the page is dressed up for Christmas, unless you switched that off
const wantsChristmas = () => saved('christmas') !== false;
const dressUp = (on) => {
  const today = new Date();
  const season = today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() < 7);
  const { classList } = document.documentElement;
  classList.toggle('season', season);
  classList.toggle('christmas', season && on);
};

document.documentElement.classList.add('js');
useSavedMode();
dressUp(wantsChristmas());

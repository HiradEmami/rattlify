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

document.documentElement.classList.add('js');
useSavedMode();

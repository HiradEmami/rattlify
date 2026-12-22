// Runs before the page is drawn: the light or dark mode that was chosen in the course, if there is one
document.documentElement.classList.add('js');
try {
  const mode = JSON.parse(localStorage.getItem('learn-rattle.theme'));
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.theme = mode;
} catch {} // no storage, or something else in it

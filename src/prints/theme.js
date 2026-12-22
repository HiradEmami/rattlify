// Light or dark, as picked on the page of the course. It runs before the page is drawn, so nothing flashes.
try {
  const theme = JSON.parse(localStorage.getItem('learn-rattle.theme'));
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {} // no storage, or something strange in it: then the page does what the system says

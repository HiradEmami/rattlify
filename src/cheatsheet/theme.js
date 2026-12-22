// Runs in the head, before anything is drawn.
// The stylesheet hides the tools if the browser has no JavaScript.
document.documentElement.classList.add('js');

// The course has a button for light and dark. What people choose there counts here too.
function useTheme() {
  const root = document.documentElement;
  let theme;
  try {
    theme = JSON.parse(localStorage.getItem('learn-rattle.theme'));
  } catch {} // the browser doesn't let us look, or something else is in there
  if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  else delete root.dataset.theme;
}
useTheme();
addEventListener('storage', useTheme); // chosen in another tab
addEventListener('pageshow', (event) => {
  if (event.persisted) useTheme(); // chosen on the page that you come back from
});

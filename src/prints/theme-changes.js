// Somebody picked another theme in another tab, or came back to this page after that
{
  const readTheme = () => {
    let theme;
    try {
      theme = JSON.parse(localStorage.getItem('learn-rattle.theme'));
    } catch {} // then the page does what the system says
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
  };
  addEventListener('storage', readTheme);
  addEventListener('pageshow', (event) => {
    if (event.persisted) readTheme();
  });
}

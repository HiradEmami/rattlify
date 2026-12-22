// The look and the mode that were chosen last time, set before anything is drawn
(() => {
  const root = document.documentElement;
  const saved = (name) => {
    try {
      return JSON.parse(localStorage.getItem(`learn-rattle.${name}`));
    } catch {
      return null;
    }
  };
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = saved('theme') || system;
  root.dataset.look = saved('look') === 'plain' ? 'plain' : 'canyon';
  for (const style of document.querySelectorAll('style[data-look]')) {
    style.media = style.dataset.look === root.dataset.look ? 'all' : 'not all';
  }
})();

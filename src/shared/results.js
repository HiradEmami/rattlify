// Games supply their own spoiler-free text and canonical URL. Never inspect a browser's
// current URL here: it can contain a local filename or private query parameters.
export function resultSheet(dialog, labels) {
  const field = dialog.querySelector('textarea');
  const notice = dialog.querySelector('[role=status]');
  const copy = dialog.querySelector('[data-copy]');
  const send = dialog.querySelector('[data-send]');
  const select = () => {
    field.focus();
    field.select();
  };
  field.addEventListener('click', select);
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      notice.textContent = labels.copied;
    } catch {
      select();
      notice.textContent = labels.manual;
    }
  });
  send.hidden = typeof navigator.share !== 'function';
  send.addEventListener('click', async () => {
    try {
      await navigator.share({ text: field.value });
    } catch (error) {
      if (error.name !== 'AbortError') {
        select();
        notice.textContent = labels.manual;
      }
    }
  });
  return (title, lines, url) => {
    dialog.querySelector('h2').textContent = title;
    field.value = [...lines, url].join('\n');
    notice.textContent = '';
    dialog.showModal();
    // Give the full link room on narrow screens, including when a translation wraps.
    field.style.height = 'auto';
    field.style.height = field.scrollHeight + 6 + 'px';
    copy.focus();
  };
}

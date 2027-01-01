// Use a separate document so search never changes an activity's hash, input or history.
(() => {
  const link = document.querySelector('a.find-site');
  if (!link || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const open = () => {
    if (document.querySelector('dialog[open]')) return;
    const dialog = document.createElement('dialog');
    const label = link.getAttribute('aria-label');
    dialog.id = 'rattlify-finder';
    dialog.setAttribute('aria-label', label);
    const frame = document.createElement('iframe');
    frame.title = label;
    frame.name = 'rattlify-search';
    frame.src = link.href;
    const dismiss = () => dialog.close();
    const receive = (event) => {
      if (event.source === frame.contentWindow && event.data === 'rattlify-close-search') dismiss();
    };
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dismiss();
    });
    dialog.addEventListener(
      'close',
      () => {
        window.removeEventListener('message', receive);
        window.removeEventListener('hashchange', dismiss);
        window.removeEventListener('pagehide', dismiss);
        dialog.remove();
      },
      { once: true },
    );
    window.addEventListener('message', receive);
    window.addEventListener('hashchange', dismiss);
    window.addEventListener('pagehide', dismiss);
    dialog.append(frame);
    document.body.append(dialog);
    dialog.showModal();
  };
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    open();
  });
  window.addEventListener(
    'keydown',
    (event) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.shiftKey ||
        event.altKey ||
        !(event.ctrlKey || event.metaKey)
      )
        return;
      if (event.code !== 'KeyK' && event.key.toLowerCase() !== 'k') return;
      event.preventDefault();
      if (!event.repeat) open();
    },
    true,
  );
})();

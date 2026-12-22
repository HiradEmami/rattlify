// The "Copy" buttons above the code
for (const button of $$('.copy')) {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    const text = $('code', button.closest('figure')).textContent;
    let worked = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      worked = copyBySelecting(text);
      button.focus();
    }
    button.textContent = worked ? T.copied : T.copyYourself;
    setTimeout(() => {
      button.textContent = label;
    }, 1600);
  });
}

// The old way, for a page that was opened as a file, or if the browser says no
function copyBySelecting(text) {
  const field = document.createElement('textarea');
  field.value = text;
  body.append(field);
  field.select();
  const worked = document.execCommand('copy');
  field.remove();
  return worked;
}

// The buttons that copy a piece of code or a sign

async function copy(text, button) {
  let worked = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // An older browser, or a page without https: copy it out of a field that nobody sees
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style = 'position: fixed; top: 0; opacity: 0';
    document.body.append(field);
    field.select();
    worked = document.execCommand('copy');
    field.remove();
    button.focus({ preventScroll: true });
  }
  return worked;
}

// Without the line numbers, and with a line break at the end, as in a file
const codeOf = (figure) =>
  $$('.l > span', figure)
    .map((line) => line.textContent.replace(/\n$/, '') + '\n')
    .join('');

async function copyCode(button) {
  const worked = await copy(codeOf(button.closest('figure')), button);
  say(worked ? T.copied : T.cannotCopy);
  button.textContent = worked ? T.copied : T.selectIt;
  setTimeout(() => {
    button.textContent = T.copy;
  }, 1600);
}

async function copySign(button) {
  const sign = $('b', button).textContent;
  const worked = await copy(sign, button);
  say(worked ? T.copiedSign(sign) : T.cannotCopy);
  if (!worked) return;
  button.classList.add('did');
  setTimeout(() => button.classList.remove('did'), 700);
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('.copy, .signs button');
  if (button?.matches('.copy')) copyCode(button);
  else if (button) copySign(button);
});

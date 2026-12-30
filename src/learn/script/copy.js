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

// Use the original lesson URL even on a mirror or in an offline course. Never copy a local path or user parameters.
function citationFor(lesson) {
  const credit = $('.byline', lesson);
  const source = $('.original', credit);
  const author = $('.author', credit);
  const license = $('[rel="license"]', credit);
  return `${lesson.dataset.title} — ${source.textContent} · ${author.textContent}\n${source.href}\n${license.textContent} ${license.href}`;
}

for (const button of $$('.cite')) {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    const box = button.closest('.citation');
    const text = citationFor(button.closest('.lesson'));
    $('textarea', box)?.remove();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.rows = 4;
      field.setAttribute('aria-label', label);
      box.append(field);
      field.focus();
      field.select();
      return;
    }
    button.textContent = T.copied;
    setTimeout(() => {
      button.textContent = label;
    }, 1600);
  });
}

// One choice across lessons for this visit. A reader can turn it off without changing their saved progress.
const creditOptions = $$('.citation input');
for (const option of creditOptions) {
  option.addEventListener('change', () => {
    for (const other of creditOptions) other.checked = option.checked;
  });
}

// Add a source only to long selections of lesson prose. Keep code, answers and ordinary controls unchanged.
document.addEventListener('copy', (event) => {
  const selection = getSelection();
  if (!event.clipboardData || event.defaultPrevented || !selection || selection.rangeCount !== 1) return;
  if (document.activeElement.matches('input, textarea, [contenteditable]')) return;
  const range = selection.getRangeAt(0);
  const ancestor = range.commonAncestorContainer;
  const element = ancestor.nodeType === Node.ELEMENT_NODE ? ancestor : ancestor.parentElement;
  const lesson = element?.closest('.lesson');
  if (!lesson || !$('.citation input', lesson).checked) return;
  const skip = 'pre, figure, button, input, textarea, select, [contenteditable], .citation, .quiz, .try, footer';
  if (element.closest(skip + ', code') || $$(skip, lesson).some((item) => range.intersectsNode(item))) return;
  const text = selection.toString();
  if (Array.from(text.trim()).length < 120) return;
  const credit = citationFor(lesson);
  const rich = document.createElement('div');
  rich.append(range.cloneContents());
  const source = document.createElement('p');
  source.textContent = credit;
  source.style.whiteSpace = 'pre-line';
  rich.append(source);
  event.clipboardData.setData('text/plain', text + '\n\n' + credit);
  event.clipboardData.setData('text/html', rich.innerHTML);
  event.preventDefault();
});

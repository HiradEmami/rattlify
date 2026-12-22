// On paper everything is there, also while you search. Three things change for it, and go back afterwards.

// 1. A type with a rule follows the loop. On a screen it stands in another group.
const typePart = $('#a-type-with-a-rule');
const beforeTypePart = typePart.previousElementSibling;

// 2. The table of files starts at the foot of a column, so its second half gets a title of its own.
function splitFiles() {
  if ($('#more-files')) return; // the PDF has split it already, see pdf/page.js
  const files = $('#files-of-a-project');
  const more = files.cloneNode(true);
  more.id = 'more-files';
  more.classList.add('half');
  $('h2', more).textContent = T.moreFiles;
  for (const element of $$('[id]', more)) element.removeAttribute('id');
  for (const row of $$('.rows > div', more).slice(0, 2)) row.remove();
  for (const row of $$('.rows > div', files).slice(2)) row.hidden = true;
  for (const note of $$('figure, .note', files)) note.hidden = true;
  files.after(more);
  return more;
}

// 3. Code has fewer colours, so it needs fewer pieces. The PDF keeps the colours of the screen.
const codeWithScreenColours = () =>
  document.documentElement.dataset.colours ? [] : $$('code').filter((code) => $('.cf, .cl, .cd', code));
function forPaper(code) {
  const copy = code.cloneNode(true);
  for (const piece of $$('.cf:not(.ck), .cl, .cd:not(.nb)', copy)) piece.replaceWith(...piece.childNodes);
  for (const sign of $$('.cp + .cp', copy)) {
    if (sign.previousSibling.nodeType !== Node.ELEMENT_NODE) continue; // there is a space between them
    sign.previousSibling.append(...sign.childNodes);
    sign.remove();
  }
  copy.normalize();
  return copy.innerHTML;
}

addEventListener('beforeprint', () => {
  const asked = find.value;
  find.value = '';
  search();

  $('#a-loop-and-its-invariant').after(typePart);
  const moreFiles = splitFiles();
  const coloured = codeWithScreenColours().map((code) => [code, code.innerHTML]);
  for (const [code] of coloured) code.innerHTML = forPaper(code);

  const goBack = () => {
    for (const [code, html] of coloured) code.innerHTML = html;
    moreFiles?.remove();
    beforeTypePart.after(typePart);
    find.value = asked;
    search();
  };
  addEventListener('afterprint', goBack, { once: true });
});

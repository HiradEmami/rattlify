// Runs in the cheat sheet just before it is printed into the PDF (see ../pdf.mjs), and changes what is different there.
// The layout comes from ../print.css, the colours and sizes from the stylesheets in this folder.

async function preparePdf({ css, words, signsTitle, moon, screenColours }) {
  const find = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  root.dataset.theme = 'light';
  if (screenColours) root.dataset.colours = 'all'; // paper.js leaves the code as it is
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  // A night has a moon
  if (moon) {
    const [disc, ring] = document.querySelectorAll('.scene > circle');
    ring.remove();
    disc.outerHTML = `<path transform="translate(-128 -116) scale(.85) translate(-258 162)" d="${moon}" fill="#fff6cf"/>`;
  }

  // The signs to copy stand in a strip under the title
  const signs = [...document.querySelectorAll('.signs b')].map((sign) => `<code>${sign.innerHTML}</code>`);
  find('.top p').textContent = words.intro;
  find('.top p').insertAdjacentHTML(
    'afterend',
    `<div class="strip"><strong>${signsTitle}</strong>${signs.join(' ')}</div>`,
  );

  // The table of files is too long for what is left of its column. The second half starts the next one, with a title.
  const rowsBefore = 3;
  const files = find('#files-of-a-project');
  const more = files.cloneNode(true);
  more.id = 'more-files';
  more.querySelector('h2').textContent = words.moreFiles;
  for (const row of [...more.querySelectorAll('.rows > div')].slice(0, rowsBefore)) row.remove();
  for (const row of [...files.querySelectorAll('.rows > div')].slice(rowsBefore)) row.remove();
  for (const element of files.querySelectorAll('figure, .note')) element.remove();
  files.after(more);

  find('.credit').insertAdjacentText('afterbegin', `${words.howToCopy} `);
  find('.credit').insertAdjacentText('beforeend', ` ${words.madeOn}`);

  await document.fonts.ready;
  await Promise.all([...document.fonts].map((font) => font.load()));
}

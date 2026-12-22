// The sheets of code: colours and line numbers, and buttons to choose a language. SAMPLES comes from samples.mjs.
const KEYWORD = /^(pub|fn|if|else|def|return|function|use|from|abbrev|mod|where|as|ensures|record|elim|λ)$/;
const TYPE = /^(u8|uint8_t|number|\p{Lu}.*)$/u;
const FUNCTION_NAME = /^(max|larger)$/;
// A mark such as #[total] or #include, or a word, which may have hyphens inside, or other signs
const TOKEN = /(#\[\w+\]|#include|<\w+\.h>)|([\p{L}_][\p{L}\p{N}_]*(?:-[\p{L}\p{N}_]+)*)|([^\s\p{L}]+)/gu;

const escaped = (code) => code.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

// The CSS class for the colour of a piece of code
function inkFor(piece, mark, word) {
  if (piece === '𝓁') return 'el';
  if (mark) return 'ca';
  if (!word) return 'cp';
  if (KEYWORD.test(piece)) return 'ck';
  if (TYPE.test(piece)) return 'ct';
  if (FUNCTION_NAME.test(piece)) return 'cf';
  return piece.includes('-') ? 'nb' : '';
}
const colourCode = (line) =>
  line.replace(TOKEN, (piece, mark, word) => {
    const ink = inkFor(piece, mark, word);
    return ink ? `<span class="${ink}">${escaped(piece)}</span>` : piece;
  });

// One row for each line. --i is how far its continuation goes in if the line is too long for the screen
const codeRow = (line) => {
  const indent = line.search(/\S|$/) + 2;
  return `<span class="l"><span style="--i:${indent}">${colourCode(line)}\n</span></span>`;
};
const codeRows = (code) => code.split('\n').map(codeRow).join('');

$$('.part pre').forEach((sample) => {
  sample.innerHTML = codeRows(sample.textContent);
});

const tabs = $('#tabs');
tabs.innerHTML = Object.keys(SAMPLES)
  .map((language) => `<button id="tab-${language}" data-k="${language}">${nameOf(language)}</button>`)
  .join('');

function showSample(language) {
  const code = SAMPLES[language];
  $$('button', tabs).forEach((button) => pressed(button, button.dataset.k === language));
  $('#src').innerHTML = codeRows(code);
  $('#lines').textContent = T.price.lines(nameOf(language), code.split('\n').length);
}
tabs.onclick = (event) => {
  const button = event.target.closest('button');
  if (button) showSample(button.dataset.k);
};
showSample('rs');

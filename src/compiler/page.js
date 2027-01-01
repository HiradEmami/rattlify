const $ = (selector) => document.querySelector(selector);
const theme = $('#theme');
theme.hidden = false;
theme.onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
const picker = $('.picker');
if (picker) {
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) picker.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}
for (const button of document.querySelectorAll('.copy')) {
  button.hidden = false;
  button.onclick = async () => {
    const cmd = button.previousElementSibling;
    const status = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(cmd.textContent);
      status.textContent = T.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(cmd);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = T.manual;
    }
  };
}
const input = $('#expression');
function run() {
  const result = compile(input.value);
  $('#machine').hidden = !result;
  input.setAttribute('aria-invalid', !result);
  $('#error').textContent = result ? '' : T.invalid;
  if (!result) {
    input.focus();
    return;
  }
  const { tokens, structure, code, trace, answer } = result;
  document
    .querySelectorAll('#machine pre')
    .forEach((pre, i) => (pre.textContent = [tokens, structure, code, trace][i]));
  $('output').textContent = answer;
}
input.form.hidden = false;
input.form.onsubmit = (e) => {
  e.preventDefault();
  run();
};
input.oninput = () => {
  $('#machine').hidden = true;
  $('#error').textContent = '';
  input.removeAttribute('aria-invalid');
};
$('#another').onclick = () => {
  input.value = input.value === '2 + 3 * 4' ? '2 * 3 + 4' : '2 + 3 * 4';
  run();
};

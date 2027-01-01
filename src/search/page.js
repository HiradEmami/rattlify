const $ = (id) => document.getElementById(id);
const input = $('query');
const filterButtons = [...document.querySelectorAll('[data-group]')];
const picker = document.querySelector('.picker');
const embedded = document.body.classList.contains('embedded');
const prepared = prepare(data);
const number = new Intl.NumberFormat(document.documentElement.lang);
let category = 'all',
  list = [],
  terms = [],
  shown = 0,
  suggestion = '';
function mark(element, value) {
  let last = 0;
  for (const [a, b] of spans(value, terms)) {
    const highlight = document.createElement('mark');
    highlight.textContent = value.slice(a, b);
    element.append(value.slice(last, a), highlight);
    last = b;
  }
  element.append(value.slice(last));
}
function addResults() {
  const fragment = document.createDocumentFragment();
  const first = shown;
  const limit = Math.min(shown + 12, list.length);
  for (; shown < limit; shown++) {
    const { record: r, page } = list[shown];
    const a = $('hit').content.firstElementChild.cloneNode(true);
    a.href = page.url + (r.anchor ? '#' + r.anchor : '');
    if (embedded) a.target = '_top';
    a.dataset.kind = page.group;
    a.querySelector('i').append($('art-' + r.page).content.cloneNode(true));
    const label = a.querySelector('small');
    label.textContent = r.anchor ? page.title : T[page.group];
    if (page.english || r.english) {
      const tag = document.createElement('bdi');
      tag.lang = 'en';
      tag.dir = 'ltr';
      tag.textContent = 'English';
      label.append(' · ', tag);
      for (const item of a.querySelectorAll('strong,p')) {
        item.lang = 'en';
        item.dir = 'ltr';
      }
    }
    mark(a.querySelector('strong'), r.title);
    mark(a.querySelector('p'), snippet(r, terms));
    fragment.append(a);
  }
  $('hits').append(fragment);
  $('more').hidden = shown === list.length;
  if (first) $('hits').children[first]?.focus();
}
function render() {
  const matches = search(prepared, input.value, category);
  list = matches.results;
  terms = matches.terms;
  shown = 0;
  const initial = !terms.length && category === 'all';
  $('clear').hidden = !input.value;
  document.querySelector('.field kbd').hidden = !!input.value;
  for (const b of filterButtons) {
    b.setAttribute('aria-pressed', category === b.dataset.group);
    b.querySelector('bdi').textContent = number.format(matches.totals[b.dataset.group]);
  }
  $('tips').hidden = !!terms.length;
  $('summary').textContent = initial
    ? T.featured
    : list.length
      ? T.results + ' · ' + number.format(list.length)
      : T.empty;
  $('hits').replaceChildren();
  $('hits').classList.toggle('browse', !terms.length);
  $('nothing').hidden = !!list.length;
  if (!list.length) {
    suggestion = suggest(prepared, terms, category);
    $('suggest').hidden = !suggestion;
    $('suggest').textContent = T.suggest + ' · ' + suggestion;
  }
  addResults();
}
function setQuery(text) {
  input.value = text;
  render();
  input.focus();
}
const close = () => parent.postMessage('rattlify-close-search', '*');
$('close').onclick = close;
$('clear').onclick = () => setQuery('');
$('more').onclick = addResults;
$('suggest').onclick = () => setQuery(suggestion);
for (const button of filterButtons)
  button.onclick = () => {
    category = button.dataset.group;
    render();
  };
for (const button of $('tips').children) button.onclick = () => setQuery(button.textContent);
input.addEventListener('input', (event) => {
  if (!event.isComposing) render();
});
input.addEventListener('compositionend', render);
document.addEventListener('keydown', (e) => {
  if (e.isComposing || e.altKey) return;
  if ((e.ctrlKey || e.metaKey) && (e.code === 'KeyK' || e.key.toLowerCase() === 'k')) {
    e.preventDefault();
    input.focus();
    input.select();
    return;
  }
  if (e.key === 'Escape') {
    if (picker?.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    } else if (embedded) close();
    else if (input.value) setQuery('');
    else input.focus();
    e.preventDefault();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const focused = e.target.closest('.hit');
  if (e.target !== input && !focused) return;
  if (e.key === 'Enter' && e.target === input) {
    e.preventDefault();
    $('hits').firstElementChild?.click();
  }
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  if (e.key === 'ArrowDown') {
    if (!focused) $('hits').firstElementChild?.focus();
    else if (focused.nextElementSibling) focused.nextElementSibling.focus();
    else if (!$('more').hidden) addResults();
  } else (focused?.previousElementSibling ?? input).focus();
});
if (picker) {
  for (const kind of ['click', 'focusin'])
    document.addEventListener(kind, (event) => {
      if (!picker.contains(event.target)) picker.open = false;
    });
  // Only an explicit language switch carries the query, in the local fragment.
  picker.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    a.hash = new URLSearchParams({ q: input.value, group: category });
    if (embedded && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      location.replace(a.href);
    }
  });
}
if (embedded) {
  document.querySelector('.brand').target = '_top';
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[target="_top"]') && !e.ctrlKey && !e.metaKey && !e.shiftKey) setTimeout(close, 0);
  });
}
function fromLink() {
  const start = new URLSearchParams(location.hash.slice(1));
  input.value = (start.get('q') ?? '').slice(0, 120);
  category = groups.includes(start.get('group')) ? start.get('group') : 'all';
  render();
}
$('engine').hidden = false;
fromLink();
window.addEventListener('hashchange', fromLink);
input.focus({ preventScroll: true });
window.addEventListener('pageshow', (e) => {
  if (e.persisted) render();
});

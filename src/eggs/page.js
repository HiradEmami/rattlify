const $ = (id) => document.getElementById(id);
const modal = $('detail');
const cards = [...document.querySelectorAll('[data-egg]')];
const picker = document.querySelector('.picker');
const number = new Intl.NumberFormat(document.documentElement.lang);
let active = null;
function refresh() {
  const all = shelf();
  const won = all.length === hunt.length;
  const count = number.format(all.length) + ' / ' + number.format(hunt.length);
  $('score').textContent = count;
  $('bonus').disabled = !won;
  $('bonus').querySelector('span').textContent = won ? T.names[6] : T.bonus;
  $('bonus').setAttribute('aria-label', won ? T.names[6] : T.bonus);
  $('status').textContent = won ? T.complete : T.description;
  document.querySelectorAll('.tally i').forEach((el, i) => el.classList.toggle('filled', i < all.length));
  for (const card of cards) {
    const id = card.dataset.egg;
    const earned = id === 'golden' ? won : all.includes(id);
    card.classList.toggle('earned', earned);
    const state = card.querySelector('.state');
    if (state) state.textContent = earned ? T.found : T.hint;
  }
  const temporary = all.some((id) => found(id) === 'sessionStorage');
  $('temporary').hidden = location.protocol !== 'file:' && !temporary;
  if (modal.open) inspect(active);
}
function inspect(id) {
  const i = hunt.findIndex((h) => h.id === id);
  const special = id === 'golden';
  const won = special ? shelf().length === hunt.length : !!found(id);
  if ((i < 0 && !special) || (special && !won)) {
    modal.close();
    return;
  }
  active = id;
  const card = cards.find((el) => el.dataset.egg === id);
  const name = T.names[special ? 6 : i];
  $('name').textContent = name;
  const art = card.querySelector(won ? '.prize' : '.egg').cloneNode(true);
  $('display').replaceChildren(art);
  $('detail').dataset.theme = id;
  $('clue').textContent = won ? (special ? T.complete : T.found) : T.clues[i];
  $('go').hidden = won;
  $('download').hidden = $('remix').hidden = !won;
  $('again').hidden = special || !won;
  if (won) {
    const svg = art.querySelector('svg');
    $('download').href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.outerHTML);
    $('download').download = 'Rattlify-' + id + '.svg';
    $('remix').href = T.studio + '#ra1-' + (special ? '242345' : hunt[i].look);
  } else {
    $('go').href = T.links[i];
    $('go').querySelector('span').textContent = T.targets[i];
  }
  if (!modal.open) modal.showModal();
}
for (const button of cards) button.addEventListener('click', () => inspect(button.dataset.egg));
$('again').addEventListener('click', () => {
  const i = hunt.findIndex((egg) => egg.id === active);
  if (i >= 0) $('clue').textContent = T.clues[i];
});
function restore() {
  refresh();
  const id = location.hash.slice(1);
  if (hunt.some((egg) => egg.id === id) && found(id)) inspect(id);
}
window.addEventListener('storage', (e) => {
  if (!e.key || hunt.some((egg) => keyFor(egg.id) === e.key)) refresh();
});
window.addEventListener('pageshow', refresh);
window.addEventListener('hashchange', restore);
if (picker) {
  for (const type of ['click', 'focusin'])
    document.addEventListener(type, (event) => {
      if (!picker.contains(event.target)) picker.open = false;
    });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}
$('share').onclick = async () => {
  const total = number.format(shelf().length) + ' / ' + number.format(hunt.length);
  const url = location.protocol === 'file:' ? T.online : location.origin + location.pathname;
  const score = document.documentElement.dir === 'rtl' ? '\u2066' + total + '\u2069' : total;
  const summary = [T.title + ' · Rattlify · ' + score, url].join('\n');
  $('manual').hidden = true;
  try {
    await navigator.clipboard.writeText(summary);
    $('report').textContent = T.copied;
  } catch {
    $('manual').value = summary;
    $('manual').hidden = false;
    $('manual').select();
    $('report').textContent = T.manual;
  }
};
$('collection').hidden = false;
$('share').hidden = false;
restore();

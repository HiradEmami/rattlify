const $ = (sel) => document.querySelector(sel);
const tiles = Array.from(document.querySelectorAll('.tile'));
const marks = Array.from(document.querySelectorAll('.track i'));
const detail = $('#detail');
const sheet = $('#sheet');
const showSheet = resultSheet(sheet, T);
const picker = $('.picker');
const locale = document.documentElement.lang;
const fraction = (n, max) => n.toLocaleString(locale) + ' / ' + max.toLocaleString(locale);
const total = (items) => fraction(items.filter((s) => s.earned).length, items.length);
let local, shared, next, selected;
function openStamp(id) {
  selected = id;
  const index = stamps.indexOf(id);
  const item = local[index];
  const print = $('#print');
  print.replaceChildren(tiles[index].querySelector('.die').cloneNode(true));
  // Preview the ink in full colour even before a stamp is earned.
  print.dataset.stamp = id;
  print.classList.toggle('earned', (shared ?? local)[index].earned);
  $('#stamp-name').textContent = T.stamps[id].name;
  $('#requirement').textContent = T.stamps[id].goal;
  $('#status').textContent =
    T.progress + ' · ' + fraction(item.done, item.goal) + (item.earned ? ' · ' + T.earned : '');
  $('#wait').hidden = !item.waiting;
  const go = $('#go');
  go.querySelector('span').textContent = T.titles[item.page];
  go.href = URLS[item.page] + (item.next ? '#' + item.next : '');
  go.hidden = item.waiting;
  if (!detail.open) detail.showModal();
}
function render() {
  const { data, unavailable } = readProgress((key) => localStorage.getItem(key));
  local = collect(data, ROUTE, credited, dateOf(Date.now()));
  shared = unpack(location.hash);
  mascot.show(shared);
  const shown = shared ?? local;
  const earned = shown.filter((item) => item.earned).length;
  next = suggest(local);
  $('#temporary').hidden = !unavailable;
  $('#unknown').hidden = !location.hash || !!shared;
  $('#whose').textContent = shared ? T.friend : T.personal;
  $('#subtitle').textContent = shared ? T.comparison : T.description;
  $('#note').textContent = shared ? T.separate : T.local;
  $('#count').textContent = total(shown);
  $('#mine').hidden = !shared;
  $('#share').hidden = !!shared;
  $('#complete').hidden = earned !== stamps.length;
  $('#tomorrow').hidden = !!shared || !!next || earned === stamps.length;
  $('#next').hidden = !!shared || !next;
  if (next) $('#next').textContent = T.next + ' · ' + T.stamps[next.id].name;
  for (const [i, s] of shown.entries()) {
    const tile = tiles[i];
    marks[i].classList.toggle('ink', i < earned);
    tile.classList.toggle('earned', s.earned);
    tile.querySelector('.tally').textContent = s.earned ? T.earned : shared ? T.empty : fraction(s.done, s.goal);
  }
  for (const a of document.querySelectorAll('.languages a')) {
    a.setAttribute('href', a.getAttribute('href').split('#')[0] + (shared ? location.hash : ''));
  }
  $('main').hidden = false;
  if (detail.open) openStamp(selected);
}
tiles.forEach((tile) => tile.addEventListener('click', () => openStamp(tile.dataset.stamp)));
$('#next').addEventListener('click', () => {
  if (next) openStamp(next.id);
});
$('#mine').addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState(null, '', location.pathname + location.search);
  render();
  $('#share').focus({ preventScroll: true });
});
$('#share').addEventListener('click', () => {
  if (shared) return;
  const row = (items) => items.map((s) => (s.earned ? '🟩' : '⬜')).join('');
  const lines = [T.title + ' · ' + total(local), row(local.slice(0, 6)), row(local.slice(6))];
  showSheet(T.share, lines, ONLINE + snapshot(local));
});
if (picker) {
  const outside = (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  };
  document.addEventListener('click', outside);
  document.addEventListener('focusin', outside);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}
window.addEventListener('hashchange', () => {
  detail.close();
  sheet.close();
  render();
});
window.addEventListener('storage', (event) => {
  if (event.key === null || event.key === mascot.key || storageKeys.includes(event.key)) render();
});
window.addEventListener('pageshow', render);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) render();
});
function schedule() {
  setTimeout(
    () => {
      render();
      schedule();
    },
    DAY - (Date.now() % DAY) + 100,
  );
}
render();
schedule();

const $ = (q) => document.querySelector(q);
const canvas = $('#certificate'),
  field = $('#learner'),
  large = $('#large'),
  art = new Image();
const locale = document.documentElement.lang;
const labels = getComputedStyle(document.body).fontFamily;
const number = new Intl.NumberFormat(locale);
let status,
  loaded = false,
  busy = false;
function refresh() {
  let closed,
    last,
    unavailable = false;
  try {
    closed = JSON.parse(localStorage.getItem('learn-rattle.closed'));
  } catch {
    unavailable = true;
  }
  try {
    last = JSON.parse(localStorage.getItem('learn-rattle.last'));
  } catch {}
  status = graduation(T.ids, closed, last);
  $('#desk').dataset.earned = status.earned;
  $('#count').textContent = number.format(status.done) + ' / ' + number.format(status.total);
  $('#progress').value = status.done;
  $('#status').textContent = unavailable ? T.unavailable : status.earned ? T.ready : T.description;
  $('#resume').hidden = status.earned;
  $('#resume').href = T.learn + (status.next ? '#' + status.next : '');
  paint();
}
function paint() {
  const name = displayName(field.value);
  const issued = canIssue(status, name);
  $('#pdf').disabled = $('#png').disabled = busy || !loaded || !issued;
  if (!loaded) return;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date());
  $('#caption').textContent = drawSheet(canvas, art, {
    name,
    issued,
    date,
    locale,
    dir: document.documentElement.dir || 'ltr',
    labels,
    words: T,
    earned: status.earned,
    nameDir: getComputedStyle(field).direction,
  });
  if (large.open) large.querySelector('img').src = canvas.toDataURL();
}
function asImage(type) {
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob?.type === type ? resolve(blob) : reject(Error(type))), type, 0.98),
  );
}
async function download(format) {
  if (busy || !loaded) return;
  refresh();
  const name = displayName(field.value);
  if (!canIssue(status, name)) return;
  busy = true;
  $('#error').hidden = true;
  $('#pdf').disabled = $('#png').disabled = true;
  try {
    const preview = format === 'pdf' ? await asImage('image/jpeg') : await asImage('image/png');
    const file =
      format === 'pdf' ? sheetPDF(new Uint8Array(await preview.arrayBuffer()), canvas.width, canvas.height) : preview;
    refresh();
    if (!status.earned || displayName(field.value) !== name) return;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = 'Rattlify-' + locale + '.' + format;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  } catch {
    $('#error').hidden = false;
  } finally {
    busy = false;
    paint();
  }
}
$('#pdf').onclick = () => download('pdf');
$('#png').onclick = () => download('png');
$('#enlarge').onclick = () => {
  if (!loaded) return;
  refresh();
  large.querySelector('img').src = canvas.toDataURL();
  large.querySelector('img').alt = $('#caption').textContent;
  large.showModal();
};
large.onclose = () => {
  large.querySelector('img').removeAttribute('src');
  large.querySelector('img').alt = T.title;
};
large.onclick = (e) => {
  if (e.target === large) large.close();
};
field.oninput = () => {
  if (status) paint();
};
const menu = $('.picker');
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
document.addEventListener('click', (e) => {
  if (menu?.open && !menu.contains(e.target)) menu.open = false;
});
addEventListener('storage', (e) => {
  if (!e.key || ['learn-rattle.closed', 'learn-rattle.last'].includes(e.key)) refresh();
});
addEventListener('pageshow', refresh);
addEventListener('beforeprint', refresh);
addEventListener('pagehide', () => {
  field.value = '';
  if (large.open) large.close();
  paint();
});
art.onload = () => {
  loaded = true;
  $('#desk').hidden = false;
  refresh();
  document.fonts.ready.then(paint);
};
art.onerror = () => {
  $('#desk').hidden = false;
  $('#error').hidden = false;
};
document.fonts.addEventListener('loadingdone', () => {
  if (loaded) paint();
});
refresh();
art.src = frame;

const $ = (q) => document.querySelector(q);
const all = (q) => [...document.querySelectorAll(q)];
const shelf = shelfAt(new URL(T.root, location.href));
const local = location.protocol === 'file:';
const options = all('.choice input');
const where = $('#where'),
  save = $('#save'),
  form = $('#choices');
const number = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });
const bytes = (n) => (n >= 1000000 ? number.format(n / 1000000) + ' MB' : Math.ceil(n / 1000) + ' KB');
const put = (q, text) => ($(q).textContent = text);
let catalog,
  active,
  busy = false,
  transfer,
  damaged = false;
function status() {
  const online = navigator.onLine;
  $('#status').hidden = false;
  $('#status').dataset.on = online || local;
  put('#status', local ? T.onDisk : online ? T.online : T.offline);
  if (catalog) paint();
}
function launch() {
  const language = where.value || 'en';
  for (const link of all('[data-page]')) {
    const target = T.routes[language][link.dataset.page];
    link.href = target.href;
    link.querySelector('small').hidden = target.local;
  }
}
const preference = shelf.prefix + 'language';
function library() {
  const available = local ? Object.keys(T.routes) : active?.languages || [T.edition];
  for (const o of where.options) o.disabled = o.hidden = !available.includes(o.value);
  $('#language').hidden = available.length < 2;
  const accept = (l) => available.includes(l) && Object.hasOwn(T.routes, l);
  const browser = navigator.languages.map((l) => l.split('-')[0]).find(accept);
  let preferred;
  try {
    preferred = localStorage.getItem(preference);
  } catch {}
  // Follow the current page on a first visit. Keep an explicit shelf choice
  // and never send a returning reader to a language missing from their kit.
  const current = T.edition !== 'en' && accept(T.edition) ? T.edition : null;
  where.value = accept(preferred)
    ? preferred
    : current || (available.length === 2 ? available[1] : browser || available[0]);
  launch();
}
where.onchange = () => {
  try {
    localStorage.setItem(preference, where.value);
  } catch {}
  launch();
};
function selection() {
  return plan(
    catalog,
    options.filter((o) => o.checked).map((o) => o.value),
    $('#prints').checked,
  );
}
function pick() {
  for (const o of options) o.checked = active ? active.languages.includes(o.value) : o.value === T.edition;
  $('#prints').checked = active?.prints || false;
}
function showSizes() {
  for (const label of all('[data-size]')) {
    const group = label.dataset.size;
    const files = group === 'prints' ? catalog.prints : catalog.packs[group];
    if (!files?.length) {
      const row = label.closest('label');
      if (row) {
        row.hidden = true;
        row.querySelector('input').checked = false;
      }
    } else label.textContent = bytes(files.reduce((n, f) => n + catalog.files[f].size, 0));
  }
}
function paint() {
  const selected = selection();
  const same = matches(active, selected) && !damaged;
  const changed = active && !matches(active, plan(catalog, active.languages, active.prints));
  put('#selected', T.selected(selected.languages.length - 1));
  put('#bytes', bytes(selected.size));
  put('#date', active ? T.last(new Date(active.updated).toLocaleDateString(document.documentElement.lang)) : T.nothing);
  $('#kit').dataset.ready = !!active && !damaged;
  $('#remove').hidden = !active || busy;
  $('#refresh').disabled = busy || !navigator.onLine;
  $('#cancel').hidden = !transfer;
  $('.meter').hidden = !transfer;
  form.disabled = busy;
  save.disabled = busy || same || !navigator.onLine;
  put('#save span', transfer ? T.saving : same ? T.ready : damaged ? T.repair : active ? T.update : T.save);
  $('#save svg').style.display = same ? 'none' : '';
  if (!busy) put('#feedback', !navigator.onLine ? T.reconnect : changed ? T.old : '');
}
function progress(done, total) {
  $('#progress').value = done / total;
  put('#amount', T.progress(bytes(done), bytes(total)));
}
async function fetchCatalog(fresh = false) {
  const response = await fetch(shelf.catalog, {
    cache: fresh ? 'no-store' : 'no-cache',
    credentials: 'omit',
    signal: AbortSignal.timeout(18000),
  });
  if (!response.ok) throw Error('catalog');
  const result = await response.json();
  plan(result, Object.keys(result.packs), true);
  return result;
}
async function inspect() {
  active = await shelf.read();
  damaged = false;
  if (active) {
    const cache = await caches.open(active.key);
    const keys = new Set((await cache.keys()).map((req) => req.url));
    const registration = await navigator.serviceWorker.getRegistration(shelf.root);
    damaged =
      registration?.active?.scriptURL !== new URL('sw.js', shelf.root).href ||
      !keys.has(shelf.catalog) ||
      Object.keys(active.entries).some((p) => !keys.has(new URL(p, shelf.root).href));
  }
  library();
}
function message(error) {
  if (error.name === 'AbortError') return T.cancelled;
  if (error.message === 'busy') return T.busy;
  const reason =
    error.name === 'QuotaExceededError'
      ? T.space
      : error.message === 'changed'
        ? T.changed
        : error.message === 'scope'
          ? T.locked
          : T.error;
  return reason + (active && !damaged ? ' ' + T.kept : '');
}

async function start() {
  status();
  $('#missing').hidden = !new URL(location.href).searchParams.has('missing');
  if (local) {
    $('#local').hidden = false;
    $('#install-info').hidden = true;
    $('.portable').hidden = true;
    library();
    return;
  }
  try {
    if (
      !isSecureContext ||
      !navigator.serviceWorker ||
      !navigator.locks ||
      !window.caches ||
      !crypto.subtle ||
      !AbortSignal.any
    )
      throw Error('browser');
    await inspect();
    catalog = await fetchCatalog().catch(async () => {
      if (!active) throw Error('catalog');
      return (await (await caches.open(active.key)).match(shelf.catalog)).json();
    });
    pick();
    showSizes();
    paint();
    $('#kit').hidden = false;
  } catch {
    $('#unsupported').hidden = false;
    $('#install-info').hidden = true;
  }
}

form.onchange = paint;
for (const button of [$('#all'), $('#clear')])
  button.onclick = () => {
    for (const option of options) option.checked = button.id === 'all' && !option.closest('label').hidden;
    paint();
  };
save.onclick = async () => {
  if (busy) return;
  const chosen = selection();
  busy = true;
  transfer = new AbortController();
  paint();
  progress(0, chosen.size);
  put('#feedback', '');
  let feedback;
  try {
    active = await saveKit(catalog, chosen, transfer, progress);
    damaged = false;
    library();
    feedback = T.cached;
  } catch (error) {
    feedback = message(error);
  } finally {
    busy = false;
    transfer = null;
    paint();
    put('#feedback', feedback);
  }
};
$('#cancel').onclick = () => transfer?.abort();
$('#refresh').onclick = async () => {
  if (busy) return;
  busy = true;
  paint();
  put('#feedback', T.checking);
  let feedback = '';
  try {
    const latest = await fetchCatalog(true);
    await inspect();
    catalog = latest;
    showSizes();
    if (active)
      feedback = damaged
        ? T.repair
        : matches(active, plan(catalog, active.languages, active.prints))
          ? T.current
          : T.old;
    else feedback = T.nothing;
  } catch {
    feedback = T.failedCheck;
  } finally {
    busy = false;
    paint();
    put('#feedback', feedback);
  }
};
const dialog = $('#confirm');
$('#remove').onclick = () => {
  dialog.returnValue = 'cancel';
  dialog.showModal();
};
dialog.onclose = async () => {
  if (dialog.returnValue !== 'remove' || busy) return;
  busy = true;
  paint();
  let feedback;
  try {
    await removeKit();
    active = null;
    damaged = false;
    library();
    pick();
    feedback = T.removed;
  } catch (error) {
    feedback = message(error);
  } finally {
    busy = false;
    paint();
    put('#feedback', feedback);
  }
};
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try {
    localStorage.setItem('learn-rattle.theme', JSON.stringify(root.dataset.theme));
  } catch {}
};
$('#install').onclick = async () => {
  if (!installOffer) return;
  const prompt = installOffer;
  installOffer = null;
  $('#install').hidden = true;
  await prompt.prompt();
};
addEventListener('appinstalled', () => {
  put('#install-info strong', T.installed);
  $('#install').hidden = true;
});
addEventListener('online', status);
addEventListener('offline', status);
addEventListener('pageshow', async (event) => {
  if (!event.persisted || busy || !catalog) return;
  await inspect();
  pick();
  paint();
});
document.addEventListener('keydown', (e) => {
  const menu = $('.picker[open]');
  if (e.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
start();

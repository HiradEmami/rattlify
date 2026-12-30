const $ = (id) => document.getElementById(id);
const back = [],
  forward = [];
let current = decodeLook(location.hash) ?? readLook() ?? original;
let svg;
const picker = document.querySelector('.picker');
const labels = [],
  buttons = [];
slots.forEach((slot, row) => {
  const section = document.createElement('section');
  section.id = slot;
  const title = document.createElement('h2');
  title.textContent = T.groups[row];
  const label = document.createElement('span');
  title.append(label);
  labels.push(label);
  const choices = document.createElement('div');
  choices.className = 'choices';
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', T.groups[row]);
  buttons.push(
    T[slot].map((name, i) => {
      const b = document.createElement('button');
      b.title = name;
      b.setAttribute('aria-label', name);
      const svg = sample(row, i);
      if (svg) {
        const img = new Image();
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.src = asImage(svg);
        b.append(img);
      } else b.classList.add('checks');
      b.onclick = () => {
        const look = current.slice();
        look[row] = i;
        edit(look);
      };
      choices.append(b);
      return b;
    }),
  );
  section.append(title, choices);
  $('editor').append(section);
});
const message = (text) => {
  $('message').textContent = text;
};
function saved() {
  const look = readLook();
  const selected = !!look && encodeLook(look) === encodeLook(current);
  $('use').disabled = selected;
  $('use').querySelector('span').textContent = selected ? T.saved : T.use;
  $('remove').hidden = !look;
}
function render() {
  $('announcement').textContent = '';
  svg = portrait(current);
  $('portrait').src = asImage(svg);
  $('portrait').alt = ['Ra', ...slots.map((s, i) => T[s][current[i]])].join(' · ');
  $('undo').disabled = !back.length;
  $('redo').disabled = !forward.length;
  $('reset').disabled = encodeLook(current) === encodeLook(original);
  $('manual').hidden = true;
  message('');
  buttons.forEach((row, i) => {
    labels[i].textContent = T[slots[i]][current[i]];
    row.forEach((b, j) => b.setAttribute('aria-pressed', j === current[i]));
  });
  for (const a of document.querySelectorAll('.languages a')) {
    a.setAttribute(
      'href',
      a.getAttribute('href').split('#')[0] +
        (location.hash || back.length || forward.length || current !== original ? encodeLook(current) : ''),
    );
  }
  saved();
}
function update(look) {
  current = look;
  try {
    history.replaceState(null, '', encodeLook(look));
  } catch {}
  render();
}
function edit(look) {
  if (encodeLook(look) === encodeLook(current)) return;
  back.push(current);
  if (back.length > 100) back.shift();
  forward.length = 0;
  update(look);
}
function move(from, to) {
  if (!from.length) return;
  to.push(current);
  update(from.pop());
}
$('undo').onclick = () => move(back, forward);
$('redo').onclick = () => move(forward, back);
$('shuffle').onclick = () => {
  edit(shuffleLook(current));
  $('announcement').textContent = $('portrait').alt;
};
$('reset').onclick = () => edit(original);
$('use').onclick = () => {
  try {
    localStorage.setItem(avatarKey, encodeLook(current));
    saved();
    message('');
    $('announcement').textContent = T.saved;
  } catch {
    message(T.unavailable);
  }
};
$('remove').onclick = () => {
  try {
    localStorage.removeItem(avatarKey);
    saved();
    message(T.removed);
    $('use').focus({ preventScroll: true });
  } catch {
    message(T.unavailable);
  }
};
window.addEventListener('storage', (event) => {
  if (!event.key || event.key === avatarKey) {
    saved();
    message('');
  }
});
window.addEventListener('pageshow', saved);
window.addEventListener('hashchange', () => {
  current = decodeLook(location.hash) ?? readLook() ?? original;
  back.length = forward.length = 0;
  render();
});
$('share').onclick = async () => {
  $('manual').hidden = true;
  const code = encodeLook(current);
  const link = (location.protocol === 'file:' ? T.online : location.origin + location.pathname) + code;
  try {
    await navigator.clipboard.writeText(link);
    if (code === encodeLook(current)) message(T.copied);
  } catch {
    if (code !== encodeLook(current)) return;
    $('manual').value = link;
    $('manual').hidden = false;
    $('manual').select();
    message(T.manual);
  }
};
async function download(type) {
  const button = $(type);
  button.disabled = true;
  try {
    let file;
    if (type === 'svg') file = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    else {
      const img = new Image();
      img.src = asImage(svg);
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 2048;
      canvas.getContext('2d').drawImage(img, 0, 0, 2048, 2048);
      file = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = 'Rattlify-Ra.' + type;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  } catch {
    message(T.error);
  } finally {
    button.disabled = false;
  }
}
for (const type of ['png', 'svg']) $(type).onclick = () => download(type);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && picker?.open) {
    picker.open = false;
    picker.querySelector('summary').focus();
    return;
  }
  if ((!e.ctrlKey && !e.metaKey) || e.altKey || e.target === $('manual')) return;
  const key = e.key.toLowerCase();
  if (key === 'z' || key === 'y') {
    e.preventDefault();
    $(key === 'y' || e.shiftKey ? 'redo' : 'undo').click();
  }
});
if (picker)
  for (const kind of ['click', 'focusin'])
    document.addEventListener(kind, (e) => {
      if (!picker.contains(e.target)) picker.open = false;
    });
render();
$('desk').hidden = document.querySelector('.tools').hidden = false;

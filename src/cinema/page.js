const $ = (s) => document.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));
const player = $('#player'),
  seek = $('#seek'),
  still = $('#still'),
  sheet = $('#sheet');
const media = matchMedia('(prefers-reduced-motion: reduce)');
still.checked = media.matches;
const storageKey = 'rattlify.cinema.watched';
const seen = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) for (const id of saved) if (order.includes(id)) seen.add(id);
} catch {}
let id,
  position = 0,
  paint,
  scene = -1,
  playing = false,
  lastTick = 0,
  request = 0,
  displayed = -1;
const reduced = () => still.checked;
const current = () => T.films[id];
const end = () => duration(id);
const label = (el, text) => {
  el.title = text;
  el.setAttribute('aria-label', text);
};
function progress() {
  for (const button of all('[data-film]')) {
    const key = button.dataset.film;
    button.classList.toggle('seen', seen.has(key));
    button.setAttribute('aria-current', key === id);
  }
  $('#count').textContent = seen.size + ' / ' + order.length;
}
function controls() {
  const ended = position === end();
  player.classList.toggle('playing', playing);
  player.classList.toggle('started', position > 0);
  player.classList.toggle('ended', ended);
  $('#take').hidden = !ended;
  const title = ended ? T.replay : playing ? T.pause : T.play;
  label($('#play'), title);
  label($('#screen'), title);
}
function draw(force = false) {
  const frame = shot(id, position);
  const changed = scene !== frame.index;
  if (!reduced() || changed || force) paint(frame, reduced());
  if (changed) {
    scene = frame.index;
    $('#caption').textContent = current().captions[scene];
    $('#number').textContent = scene + 1 + ' / ' + current().captions.length;
    $('#number').title = T.frame;
    all('#lines button').forEach((el, i) => el.setAttribute('aria-current', i === scene));
  }
  $('#previous').disabled = position === 0;
  $('#next').disabled = scene === current().captions.length - 1;
  const tenth = Math.floor(position * 10);
  if (tenth !== displayed || force) {
    seek.value = tenth / 10;
    seek.style.setProperty('--progress', (100 * position) / end() + '%');
    $('#time').textContent = clock(position) + ' / ' + clock(end());
    seek.setAttribute('aria-valuetext', clock(position));
    displayed = tenth;
  }
}
function pause() {
  cancelAnimationFrame(request);
  playing = false;
  if (id) controls();
}
function tick(now) {
  if (!playing) return;
  position = bound(position + (Math.max(0, now - lastTick) * Number($('#speed').value)) / 1000, end());
  lastTick = now;
  draw();
  if (position === end()) {
    pause();
    seen.add(id);
    progress();
    try {
      localStorage.setItem(storageKey, JSON.stringify([...seen]));
    } catch {}
  } else request = requestAnimationFrame(tick);
}
function toggle() {
  if (playing) return pause();
  if (position === end()) {
    position = 0;
    draw(true);
  }
  playing = true;
  lastTick = performance.now();
  controls();
  request = requestAnimationFrame(tick);
}
function jump(t) {
  pause();
  position = bound(t, end());
  draw(true);
  controls();
}
function step(n) {
  const cue = scene + (n < 0 && scene === 0 ? 0 : n);
  jump(films[id].cues[bound(cue, films[id].cues.length - 2)]);
}
function bringIntoView() {
  const r = player.getBoundingClientRect();
  if (r.top < 0 || r.top > innerHeight / 2) player.scrollIntoView({ block: 'start' });
}
function quiz() {
  $('#question').textContent = current().question;
  $('#lesson').href = T.lessons[id];
  $('#feedback').textContent = '';
  $('#options').replaceChildren(
    ...current().options.map((option, i) => {
      const b = document.createElement('button');
      const n = document.createElement('b');
      n.textContent = i + 1;
      b.append(n, document.createTextNode(option));
      b.onclick = () => {
        const correct = films[id].right === i;
        for (const other of all('#options button')) delete other.dataset.answer;
        b.dataset.answer = correct ? 'yes' : 'no';
        $('#feedback').textContent = correct ? T.correct + ' ' + current().why : T.again + ' · ' + current().hint;
      };
      return b;
    }),
  );
}
function mount(key, time) {
  pause();
  id = key;
  scene = -1;
  position = time;
  $('#name').textContent = current().title;
  $('#stage').replaceChildren($('#reel-' + id).content.cloneNode(true));
  paint = projection($('#stage svg'), id);
  seek.max = end();
  $('#lines').replaceChildren(
    ...current().captions.map((text, i) => {
      const b = document.createElement('button'),
        at = document.createElement('time');
      const when = films[id].cues[i];
      at.textContent = clock(when);
      at.dir = 'ltr';
      b.append(at, document.createTextNode(text));
      b.onclick = () => {
        jump(when);
        bringIntoView();
        $('#play').focus({ preventScroll: true });
      };
      return b;
    }),
  );
  quiz();
  progress();
  draw(true);
  controls();
}
function select(key) {
  $('#notice').hidden = true;
  mount(key, 0);
  if (location.hash !== '#' + key) {
    try {
      history.pushState(null, '', '#' + key);
    } catch {
      location.hash = key;
    }
  }
  bringIntoView();
}
function openLink() {
  const link = readLink(location.hash);
  $('#notice').hidden = !!link;
  mount(link?.id || order[0], link?.time || 0);
}
addEventListener('hashchange', openLink);
for (const button of all('[data-film]')) button.onclick = () => select(button.dataset.film);
$('#another').onclick = () => {
  select(order[(order.indexOf(id) + 1) % order.length]);
  $('#play').focus({ preventScroll: true });
};
$('#play').onclick = $('#screen').onclick = toggle;
$('#previous').onclick = () => step(-1);
$('#next').onclick = () => step(1);
seek.oninput = () => jump(Number(seek.value));
still.onchange = () => draw(true);
media.onchange = () => {
  still.checked = media.matches;
  draw(true);
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
addEventListener('pagehide', pause);

function expand(on) {
  player.classList.toggle('expanded', on);
  document.body.style.overflow = on ? 'hidden' : '';
  label($('#full'), on ? T.exit : T.full);
}
$('#full').onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  if (player.classList.contains('expanded')) return expand(false);
  try {
    await player.requestFullscreen();
  } catch {
    expand(true);
  }
};
document.addEventListener('fullscreenchange', () => expand(!!document.fullscreenElement));
$('#take').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  expand(false);
  $('.quiz h2').focus({ preventScroll: true });
  $('.quiz').scrollIntoView({ block: 'center' });
};
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || sheet.open) return;
  if (e.key === 'Escape') {
    const picker = $('.picker[open]');
    if (picker) {
      picker.open = false;
      $('summary').focus();
    } else if (!document.fullscreenElement) expand(false);
    return;
  }
  if (e.target.closest('input,select,dialog,summary,a,button') && !e.target.closest('#player button')) return;
  if (e.code === 'Space' && !e.target.closest('button')) {
    e.preventDefault();
    if (!e.repeat) toggle();
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    step(e.key === 'ArrowRight' ? 1 : -1);
  }
});
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try {
    localStorage.setItem('learn-rattle.theme', JSON.stringify(root.dataset.theme));
  } catch {}
};
$('#share').onclick = () => {
  pause();
  $('#message').textContent = '';
  $('#link').value = T.address + moment(id, position);
  sheet.showModal();
  $('#link').select();
};
$('#close').onclick = () => sheet.close();
$('#copy').onclick = async () => {
  const input = $('#link');
  try {
    await navigator.clipboard.writeText(input.value);
    $('#message').textContent = T.copied;
  } catch {
    input.focus();
    input.select();
    $('#message').textContent = T.manual;
  }
};
for (const a of all('.languages a')) a.addEventListener('click', () => (a.hash = moment(id, position)));
document.addEventListener('click', (e) => {
  const picker = $('.picker[open]');
  if (picker && !picker.contains(e.target)) picker.open = false;
});
openLink();
$('main').hidden = false;
$('#share').hidden = false;

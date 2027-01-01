import { parse, call } from '../playground/engine.js';
import { encode } from '../playground/links.js';
import { exhibits, initial, readHash, shareHash } from './model.js';

const $ = (s) => document.querySelector(s);
const put = (s, v) => {
  $(s).textContent = v;
};
const lab = $('#lab').getAttribute('href');
const picker = $('.picker');
const slider = $('#value');
const tabs = [...document.querySelectorAll('.gallery button')];
const programs = exhibits.map((item) => item.code.map(parse));
const states = exhibits.map(initial);
const seen = exhibits.map(() => new Set());
const stamps = new Set();
let index = 0;
const storageKey = 'rattlify.museum.v1.';
for (const { id } of exhibits) {
  try {
    if (localStorage.getItem(storageKey + id) === '1') stamps.add(id);
  } catch {}
}
function stampBook() {
  const count = T.stamps(stamps.size, exhibits.length);
  const done = stamps.size === exhibits.length;
  put('#ticket span', done ? T.complete : count);
  $('#ticket').classList.toggle('done', done);
  $('#ticket').setAttribute('aria-label', T.ticket + ' · ' + count);
  put('#total', count);
  put('#caption', done ? T.finale : T.hint);
  const seals = $('#stamps').children;
  exhibits.forEach(({ id }, i) => {
    const earned = stamps.has(id);
    tabs[i].querySelector('b').hidden = !earned;
    $('#ticket i').children[i].classList.toggle('earned', earned);
    seals[i].classList.toggle('earned', earned);
    seals[i].querySelector('i').setAttribute('aria-label', earned ? T.earned : T.unearned);
    seals[i].querySelector('i').setAttribute('role', 'img');
  });
}
function listing(code) {
  const root = $('pre code');
  root.replaceChildren();
  for (const line of code.split('\n')) {
    const row = document.createElement('span');
    if (states[index].fixed && !exhibits[index].code[0].split('\n').includes(line)) row.className = 'changed';
    for (const word of line.match(/[a-z_]+\w*|\d+|./gu)) {
      const cls = /^(fn|if|else)$/.test(word)
        ? 'keyword'
        : /^(u8|u64|\d+)$/.test(word)
          ? 'num'
          : /^(requires|ensures|result)$/.test(word)
            ? 'contract'
            : '';
      if (cls) {
        const token = document.createElement('span');
        token.className = cls;
        token.textContent = word;
        row.append(token);
      } else row.append(word);
    }
    root.append(row, '\n');
  }
  root.lastChild.remove();
}
function update() {
  const { id, value, fixed } = states[index];
  const item = exhibits[index],
    copy = T.cases[id];
  const code = item.code[Number(fixed)];
  const original = call(programs[index][0], value, 0);
  const repair = call(programs[index][1], value, 0);
  const outcome = fixed ? repair : original;
  if (!fixed && original.kind === 'fail') seen[index].add(value);
  if (fixed && seen[index].has(value) && repair.kind !== 'fail' && !stamps.has(id)) {
    stamps.add(id);
    try {
      localStorage.setItem(storageKey + id, '1');
    } catch {}
    stampBook();
  }
  put('#hint', stamps.has(id) ? (stamps.size === exhibits.length ? T.finale : T.earned + ' · ' + copy.name) : T.hint);
  $('#hint').classList.toggle('earned', stamps.has(id));
  slider.value = String(value);
  slider.style.setProperty('--pos', ((value - item.min) * 100) / (item.max - item.min) + '%');
  put('output', value);
  $('#down').disabled = value === item.min;
  $('#up').disabled = value === item.max;
  $('#status').dataset.kind = outcome.kind;
  put('#status span', T[outcome.kind]);
  put('#feedback', copy[outcome.kind](value, outcome.result, repair.result));
  $('#fix').classList.toggle('undo', fixed);
  put('#fix span', fixed ? T.undo : T.fix);
  $('#lab').setAttribute('href', lab + encode({ mode: 'museum', a: value, b: 0, code }));
}
function display() {
  const item = exhibits[index],
    copy = T.cases[item.id];
  tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
  for (const art of document.querySelectorAll('[data-art]')) art.toggleAttribute('hidden', art.dataset.art !== item.id);
  put('#number', T.exhibit(String(index + 1).padStart(2, '0')));
  put('#topic', copy.topic);
  put('#heading', copy.title);
  put('#history', copy.history);
  put('#source span', copy.source);
  $('#source').href = item.source;
  put('.file bdi span', programs[index][0].fn + '.rt');
  put('#input-label', copy.label);
  put('#next span', index === exhibits.length - 1 ? T.first : T.next);
  put('#note', copy.note);
  slider.min = item.min;
  slider.max = item.max;
  slider.step = item.step;
  listing(item.code[Number(states[index].fixed)]);
  update();
}
function select(i) {
  index = i;
  $('#message').hidden = true;
  display();
}
function load() {
  const state = readHash(location.hash);
  const i = state ? exhibits.findIndex((item) => item.id === state.id) : 0;
  states[i] = state || initial(exhibits[i]);
  select(i);
  $('#message').hidden = !location.hash || !!state;
}
tabs.forEach((tab, i) => (tab.onclick = () => select(i)));
$('#next').onclick = () => {
  select((index + 1) % exhibits.length);
  tabs[index].focus({ preventScroll: true });
  if ($('.gallery').getBoundingClientRect().top < 0) $('.gallery').scrollIntoView({ block: 'start' });
};
slider.oninput = () => {
  states[index].value = slider.valueAsNumber;
  update();
};
$('#down').onclick = () => {
  slider.stepDown();
  slider.oninput();
};
$('#up').onclick = () => {
  slider.stepUp();
  slider.oninput();
};
$('#fix').onclick = () => {
  states[index].fixed = !states[index].fixed;
  listing(exhibits[index].code[Number(states[index].fixed)]);
  update();
};
$('#reset').onclick = () => {
  states[index] = initial(exhibits[index]);
  select(index);
};
$('#ticket').onclick = () => $('#pass').showModal();
$('#print').onclick = () => window.print();
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
$('#share').onclick = () => {
  const page = location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0];
  $('#link').value = page + shareHash(states[index]);
  put('#notice', T.shareNote);
  put('#copy span', T.copy);
  $('#sheet').showModal();
  $('#link').select();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#link').value);
    put('#copy span', T.copied);
  } catch {
    put('#notice', T.fallback);
    $('#link').select();
  }
};
if (picker) {
  picker.ontoggle = () => {
    if (!picker.open) return;
    for (const a of picker.querySelectorAll('a'))
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + shareHash(states[index]));
  };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) picker.open = false;
  });
}
window.addEventListener('hashchange', load);
put('#message', T.badLink);
stampBook();
load();
$('main').hidden = false;

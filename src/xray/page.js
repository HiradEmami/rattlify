import { decode, encode, examples, exampleFor, initial, outcome, trace } from './model.js';

const $ = (selector) => document.querySelector(selector);
const put = (selector, value) => {
  $(selector).textContent = value;
};
const controls = [$('#a'), $('#b')];
let state = initial(),
  lastGroup,
  lastMode,
  timer = 0,
  copyTimer = 0;
const colors = { ok: '#168360', blocked: '#e5a331', overflow: '#c22258', wrong: '#c22258', handled: '#8161da' };

// Keep literal Rattle source selectable and copyable. Only presentation changes as you step.
function showSource(code) {
  const lines = code.split('\n').map((line, i, all) => {
    const row = document.createElement('span');
    row.className = 'line';
    row.dataset.number = i + 1;
    row.append(
      ...line
        .split(/(\b(?:fn|pub|let|if|else|u8|u64|bool|Option|requires|ensures|prove|true)\b|\b\d+\b|#\[total\])/g)
        .map((token, j) => {
          if (!(j % 2)) return token;
          const word = document.createElement('b');
          word.className = /^(?:u8|u64|bool|Option|\d+)/.test(token) ? 'type' : 'keyword';
          word.textContent = token;
          return word;
        }),
    );
    if (/requires|ensures|prove!/.test(line)) row.classList.add('contract');
    if (i < all.length - 1) row.append('\n');
    return row;
  });
  $('#source').replaceChildren(...lines);
}

function showGroup(group) {
  const { modes, inputs } = examples[group];
  document
    .querySelectorAll('[data-example]')
    .forEach((button) => button.setAttribute('aria-pressed', button.dataset.example === group));
  $('#mode').replaceChildren(...modes.map((key) => new Option(T.variants[key], key)));
  controls.forEach((range, i) => {
    range.previousElementSibling.firstElementChild.textContent = inputs[i];
    range.nextElementSibling.setAttribute('aria-label', inputs[i]);
  });
  put('#prompt', T.prompts[group]);
  put('#edge', T.edge[group]);
  put('#witness', T.witness[group]);
  put('#axes', T.axes(...inputs));
  $('#sample').hidden = group !== 'order';
  lastGroup = group;
}

function showMode(mode) {
  const source = T.source[mode];
  $('#mode').value = mode;
  showSource(source.code);
  const proof = $('#proof');
  proof.href = source.record;
  proof.classList.toggle('refused', source.refused);
  const verdict = source.refused ? T.refused : T.proved;
  proof.textContent = verdict;
  proof.setAttribute('aria-label', verdict + ' · ' + T.report);
  $('#lesson').href = source.href;
  put('#scope', T.scope[mode]);
  lastMode = mode;
  if ($('.atlas').open) drawMap();
}

function showMeter(group, call) {
  const { a, b } = state;
  const sum = a + b;
  const isOrder = group === 'order',
    isMean = group === 'average';
  const display = isOrder
    ? call.result
      ? T.accepted
      : T.denied
    : isMean
      ? (call.result ?? T.stopped)
      : state.mode === 'checked' || call.kind === 'handled'
        ? sum + ' → ' + call.result
        : sum;
  put('#metric', T.metrics[group]);
  put('#answer', display);
  put('#status', T.state[call.kind]);
  $('.live').dataset.kind = call.kind;
  // Two byte inputs can add up to 510.
  // For an average or an order compare the output or total to its target.
  const range = group === 'bonus' ? 510 : 255;
  const target = isOrder ? b : isMean ? call.expected : 255;
  const first = isMean ? (call.result ?? 0) : a,
    second = group === 'bonus' ? b : 0;
  $('.rail').children[0].style.width = (100 * first) / range + '%';
  $('.rail').children[1].style.width = (100 * second) / range + '%';
  $('.meter').style.setProperty('--pos', (target * 100) / range + '%');
  put('#mark', group === 'bonus' ? 255 : (isOrder ? 'limit' : T.target) + ' ' + target);
  put('#end', range);
  $('.meter').classList.toggle('left', target / range < 0.24);
  $('.meter').classList.toggle('right', target / range > 0.76);
}

function render() {
  const { mode, a, b } = state,
    group = exampleFor(mode);
  const call = trace(mode, a, b);
  state.index = Math.min(state.index, call.steps.length - 1);
  const { index } = state;
  const current = call.steps[index];
  if (lastGroup !== group) showGroup(group);
  if (lastMode !== mode) showMode(mode);
  controls.forEach((range, i) => {
    const value = i ? b : a;
    range.value = value;
    range.style.setProperty('--percent', (value * 100) / 255 + '%');
    const number = range.nextElementSibling;
    if (document.activeElement !== number || Number(number.value) !== value) number.value = value;
  });
  showMeter(group, call);
  document
    .querySelectorAll('.line')
    .forEach((line) => line.classList.toggle('on', +line.dataset.number === current.line));
  const [heading, detail] = T.labels[current.key];
  put('#story-title', heading);
  put('#detail', detail);
  put('#math', current.math);
  put('#count', T.count(index + 1, call.steps.length));
  const dots = $('#dots');
  if (dots.children.length !== call.steps.length) {
    dots.replaceChildren(
      ...call.steps.map((step, i) => {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', T.jump(i + 1));
        dot.onclick = () => update({ index: i });
        return dot;
      }),
    );
  }
  Array.from(dots.children).forEach((dot, i) => {
    dot.setAttribute('aria-current', i === index ? 'step' : 'false');
    dot.classList.toggle('done', i < index);
    dot.title = T.labels[call.steps[i].key][0];
  });
  $('#back').disabled = index === 0;
  const last = index === call.steps.length - 1;
  put('#next span', last ? T.restart : T.next);
  if (last) pause();
  $('.plot i').style.left = ((a + 0.5) * 100) / 256 + '%';
  $('.plot i').style.top = ((255.5 - b) * 100) / 256 + '%';
  const hash = encode(state);
  const edit = $('#edit');
  if (edit) edit.setAttribute('href', edit.getAttribute('href').split('#')[0] + encode({ ...state, index: 0 }));
  if (picker?.open) updateLanguageLinks();
  // A file opened from disk may not permit replaceState.
  if (location.hash !== hash)
    try {
      history.replaceState(null, '', hash);
    } catch {}
}

function pause() {
  clearInterval(timer);
  timer = 0;
  $('#play').setAttribute('aria-label', T.run);
  $('#play').title = T.run;
  $('#play').classList.remove('running');
}
function update(fields) {
  pause();
  $('#bad').hidden = true;
  Object.assign(state, fields);
  render();
}
function load() {
  const hash = location.hash;
  const decoded = decode(hash);
  update(decoded ?? initial());
  $('#bad').hidden = !hash || !!decoded;
}
function selectPair([a, b]) {
  update({ a, b, index: 0 });
}
function lengthOfTrace() {
  return trace(state.mode, state.a, state.b).steps.length;
}
for (const button of document.querySelectorAll('[data-example]'))
  button.onclick = () => update(initial(button.dataset.example));
$('#mode').onchange = (event) => update({ mode: event.target.value, index: 0 });
$('#edge').onclick = () => selectPair(examples[exampleFor(state.mode)].edge);
$('#witness').onclick = () => selectPair(examples[exampleFor(state.mode)].witness);
$('#reset').onclick = () => update(initial(exampleFor(state.mode)));
$('#next').onclick = () => update({ index: (state.index + 1) % lengthOfTrace() });
$('#back').onclick = () => update({ index: Math.max(0, state.index - 1) });
$('#play').onclick = () => {
  if (timer) return pause();
  if (state.index === lengthOfTrace() - 1) update({ index: 0 });
  $('#play').setAttribute('aria-label', T.pause);
  $('#play').title = T.pause;
  $('#play').classList.add('running');
  timer = setInterval(() => {
    state.index++;
    render();
  }, 4200);
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
controls.forEach((range) => {
  const number = range.nextElementSibling;
  range.oninput = () => update({ [range.id]: range.valueAsNumber });
  number.oninput = () => {
    if (number.value !== '' && number.validity.valid) update({ [range.id]: number.valueAsNumber });
  };
  number.onchange = () => {
    const n = number.valueAsNumber;
    const value = Number.isFinite(n) ? Math.min(255, Math.max(0, Math.round(n))) : state[range.id];
    number.value = value;
    update({ [range.id]: value });
  };
  number.onblur = () => {
    number.value = state[range.id];
  };
  number.onkeydown = (event) => {
    if (event.key === 'Enter') number.blur();
  };
});

function drawMap() {
  const ctx = $('canvas').getContext('2d');
  const counts = {};
  const image = ctx.createImageData(256, 256);
  const palette = Object.fromEntries(
    Object.entries(colors).map(([k, hex]) => [
      k,
      [
        ...hex
          .slice(1)
          .match(/../g)
          .map((n) => parseInt(n, 16)),
        255,
      ],
    ]),
  );
  for (let b = 0; b <= 255; b++)
    for (let a = 0; a <= 255; a++) {
      const kind = outcome(state.mode, a, b);
      image.data.set(palette[kind], 4 * ((255 - b) * 256 + a));
      counts[kind] = (counts[kind] ?? 0) + 1;
    }
  ctx.putImageData(image, 0, 0);
  $('#legend').replaceChildren(
    ...Object.entries(counts).map(([key, n]) => {
      const row = document.createElement('div'),
        dot = document.createElement('i'),
        num = document.createElement('b');
      dot.style.backgroundColor = colors[key];
      num.textContent = n.toLocaleString(document.documentElement.lang);
      row.append(dot, T.legend[key], num);
      return row;
    }),
  );
}
$('.atlas').ontoggle = () => {
  if ($('.atlas').open) drawMap();
};
$('canvas').onclick = (event) => {
  const r = event.currentTarget.getBoundingClientRect();
  const byte = (v) => Math.min(255, Math.max(0, Math.floor(v * 256)));
  selectPair([byte((event.clientX - r.left) / r.width), 255 - byte((event.clientY - r.top) / r.height)]);
  $('.desk').scrollIntoView({ block: 'nearest' });
};

const picker = $('.picker');
function updateLanguageLinks() {
  const hash = encode(state);
  for (const link of picker.querySelectorAll('a'))
    link.setAttribute('href', link.getAttribute('href').split('#')[0] + hash);
}
if (picker) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.ontoggle = () => {
    if (picker.open) {
      pause();
      updateLanguageLinks();
    }
  };
}
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
$('#share').onclick = async () => {
  pause();
  const url = (location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0]) + encode(state);
  try {
    await navigator.clipboard.writeText(url);
    put('#share span', T.copied);
    $('#share').classList.add('copied');
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      put('#share span', T.copy);
      $('#share').classList.remove('copied');
    }, 2200);
  } catch {
    $('#manual input').value = url;
    $('#manual').showModal();
    $('#manual input').select();
  }
};
window.addEventListener('hashchange', load);
$('main').hidden = false;
load();

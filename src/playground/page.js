import { parse, call, sweep, Problem } from './engine.js';
import { encode, decode } from './links.js';

const $ = (selector) => document.querySelector(selector);
const put = (selector, value) => {
  $(selector).textContent = value;
};
const editor = $('#code');
const drafts = new Map(),
  latest = new Map();
const catalog = T.catalog;
const original = $('#original').getAttribute('href');
const record = $('#record').href;
const inputs = [$('#a'), $('#b')];
let mode, draft, program, issue, previous, timer, toastTimer, focusLine;
const fresh = (mode) => {
  const { code, a, b } = catalog[mode];
  return { mode, code, a, b };
};
const edited = () => draft.code !== catalog[mode].code;
const lineAt = (at) => draft.code.slice(0, at).split('\n').length;
const fmt = (n) => n.toLocaleString(document.documentElement.lang);
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
// Only fixed, built-in SVGs get parsed as markup. Source and diagnostics are always text.
function mark(parent, name) {
  parent.innerHTML = T.icons[name];
}
function notify(text) {
  clearTimeout(toastTimer);
  put('#toast', text);
  toastTimer = setTimeout(() => put('#toast', ''), 2200);
}

// A native, soft-wrapping text area owns editing, selection, the caret and keyboard behavior.
// Its mirror uses the same metrics, without line numbers becoming part of the source.
function paint() {
  const lines = draft.code.split('\n').map((line, i) => {
    const row = document.createElement('span');
    row.dataset.line = i + 1;
    const tokens = line.match(/\/\/.*|[A-Za-z_]\w*|\d+|->|./gu) ?? [];
    for (const word of tokens) {
      const token = element('span', word);
      if (word.startsWith('//')) token.className = 'comment';
      else if (/^(?:pub|fn|let|if|else|true|false)$/.test(word) || (word === 'total' && line.includes('#[total]')))
        token.className = 'key';
      else if (/^(?:u8|u64|Option|bool|\d+)$/.test(word)) token.className = 'number';
      else if (/^(?:requires|ensures|result|prove|≡|≤|≥|→|∧|∨)$/.test(word)) token.className = 'promise';
      row.append(token);
    }
    if (!line) row.append('\u200b');
    return row;
  });
  $('#paint').replaceChildren(...lines);
  editor.onscroll();
}
editor.onscroll = () => {
  $('#paint').scrollTop = editor.scrollTop;
};
function emphasize(at, kind = 'selected') {
  focusLine?.classList.remove('selected', 'errorLine');
  focusLine = $('#paint').children[lineAt(at) - 1];
  focusLine?.classList.add(kind);
}
function visit(at) {
  const start = draft.code.lastIndexOf('\n', at - 1) + 1;
  const end = draft.code.indexOf('\n', at);
  editor.focus({ preventScroll: true });
  editor.setSelectionRange(start, end === -1 ? draft.code.length : end);
  emphasize(at, issue ? 'errorLine' : 'selected');
  editor.scrollTop = Math.max(0, focusLine.offsetTop - editor.clientHeight / 3);
  editor.scrollIntoView({ block: 'nearest' });
}
$('#find').onclick = () => visit(issue.at);
editor.onselect =
  editor.onclick =
  editor.onkeyup =
    () => {
      if (!issue) emphasize(editor.selectionStart);
    };
function showOptions() {
  const group = catalog[mode].group;
  latest.set(group, mode);
  for (const tab of document.querySelectorAll('[data-group]'))
    tab.setAttribute('aria-pressed', String(tab.dataset.group === group));
  $('#mode').replaceChildren(
    ...Object.keys(catalog)
      .filter((id) => id === 'mutation' || catalog[id].group === group)
      .map((id) => new Option(T.modes[id], id)),
  );
  $('#mode').value = mode;
}
function openDraft(next, loaded) {
  mode = next;
  draft = loaded ?? drafts.get(mode) ?? fresh(mode);
  drafts.set(mode, draft);
  previous = null;
  showOptions();
  editor.value = draft.code;
  editor.scrollTop = 0;
  refresh();
}
function load() {
  const entry = decode(location.hash, catalog);
  // An imported exercise has its own reset point. It is never a recorded compiler case.
  if (entry?.mode === 'mutation') catalog.mutation = { ...entry, group: 'mutation' };
  $('#bad').hidden = !location.hash || !!entry;
  openDraft(entry?.mode ?? 'guard', entry ?? fresh('guard'));
}
function updateLinks() {
  $('#original').hidden = $('#record').hidden = mode === 'mutation';
  if (mode !== 'mutation') {
    $('#original').setAttribute('href', original + '#v1/' + [mode, draft.a, draft.b, 0].join('/'));
    $('#record').href = record + '#' + catalog[mode].name;
  }
  if ($('.picker')?.open) languageLinks();
}
function showState() {
  const starter = catalog[mode];
  const changed = edited(),
    suggested = draft.code === starter.change;
  $('#changed').hidden = !changed;
  put('#reset span', previous ? T.undo : T.reset);
  const custom = mode === 'mutation' || (changed && !suggested);
  put('#prompt', custom ? T.custom : T.introHint);
  put('#hint', custom ? T.customHint : T.hints[mode]);
  $('#apply').hidden = custom;
  put('#apply', suggested ? T.revert : T.apply);
  updateLinks();
}
function traceRow(label, value, at, kind) {
  const row = element('button', '');
  row.className = 'step ' + kind;
  const badge = element('span', '');
  mark(badge, kind === 'pass' ? 'check' : kind === 'skip' ? 'skip' : 'alert');
  const title = element('strong', label);
  row.append(badge, title);
  if (value !== undefined) {
    const info = element('code', value);
    info.dir = 'ltr';
    row.append(info);
  }
  row.append(element('small', T.line(lineAt(at))));
  row.title = T.jump;
  row.onclick = () => visit(at);
  return row;
}
function showCall() {
  const outcome = call(program, draft.a, draft.b);
  const { steps, kind, key, result } = outcome;
  $('#steps').replaceChildren();
  $('.call').dataset.kind = kind;
  for (const step of steps) {
    const missed = step.value === 'false' && !['return', 'let'].includes(step.kind);
    const label = missed ? T.failures[step.kind] : T.steps[step.kind];
    $('#steps').append(traceRow(label, step.value, step.at, missed ? kind : 'pass'));
  }
  if (key && !['requires', 'ensures', 'prove'].includes(key))
    $('#steps').append(traceRow(T.failures[key], outcome.value, outcome.at, kind));
  put('#result', result ?? (kind === 'skip' ? T.excluded : T.noResult));
  for (const [i, input] of inputs.entries()) {
    input.parentElement.hidden = !program.args[i];
    input.previousElementSibling.textContent = program.args[i] ?? '';
    if (document.activeElement !== input) input.value = draft[input.id];
  }
  updateLinks();
}
function setPair(a, b) {
  draft.a = a;
  draft.b = b;
  previous = null;
  showState();
  showCall();
}
function clearSweep(key) {
  $('.sweep').dataset.kind = 'pending';
  $('#inspect').hidden = true;
  $('.distribution').hidden = true;
  mark($('#seal'), 'flask');
  put('#outcome', T[key]);
  $('#counts').replaceChildren();
}
function showSweep({ counts, first, total }) {
  const kind = counts.fail ? 'fail' : counts.unknown ? 'unknown' : counts.pass ? 'pass' : 'skip';
  const titles = { pass: T.passTitle, skip: T.empty, fail: T.failTitle, unknown: T.unknown };
  $('.sweep').dataset.kind = kind;
  mark($('#seal'), kind === 'pass' ? 'check' : 'alert');
  put('#outcome', titles[kind]);
  $('#counts').replaceChildren();
  $('.rail').replaceChildren();
  $('.distribution').hidden = false;
  for (const [key, n] of Object.entries(counts)) {
    if (!n) continue;
    const label = element('span', fmt(n) + ' ' + T.counts[key]);
    label.className = key;
    $('#counts').append(label);
    const piece = document.createElement('i');
    piece.className = key;
    piece.style.flexGrow = n / total;
    $('.rail').append(piece);
  }
  const action = kind === 'pass' && first.skip ? 'skip' : kind;
  const item = first[action];
  const inspect = $('#inspect');
  inspect.hidden = kind === 'skip' || (kind === 'pass' && !first.skip);
  put('#inspect span', { fail: T.tryFail, skip: T.trySkip, unknown: T.tryUnknown, pass: T.tryPass }[action]);
  inspect.onclick = () => {
    setPair(item.a, item.b);
    emphasize(item.at, 'errorLine');
    $('.call').scrollIntoView({ block: 'nearest' });
  };
}
function refresh() {
  clearTimeout(timer);
  showState();
  paint();
  issue = program = null;
  try {
    program = parse(draft.code);
  } catch (error) {
    if (!(error instanceof Problem)) throw error;
    issue = error;
  }
  editor.setAttribute('aria-invalid', String(!!issue));
  $('#error').hidden = !issue;
  $('.args').hidden = $('#steps').hidden = !!issue;
  if (issue) {
    const detail = T.errors[issue.key];
    const column = issue.at - draft.code.lastIndexOf('\n', issue.at - 1);
    put(
      '#warning',
      T.loc(lineAt(issue.at), column) + ' · ' + (typeof detail === 'function' ? detail(issue.detail) : detail),
    );
    emphasize(issue.at, 'errorLine');
    clearSweep('waiting');
    return;
  }
  put('#warning', '');
  if (document.activeElement === editor) emphasize(editor.selectionStart);
  showCall();
  clearSweep('testing');
  const tests = sweep(program);
  function batch() {
    const since = performance.now();
    do {
      const answer = tests.next();
      if (answer.done) return showSweep(answer.value);
    } while (performance.now() - since < 10);
    timer = setTimeout(batch, 0);
  }
  timer = setTimeout(batch, 90);
}

for (const button of document.querySelectorAll('[data-group]')) {
  button.onclick = () => {
    const group = button.dataset.group;
    openDraft(latest.get(group) ?? Object.keys(catalog).find((id) => catalog[id].group === group));
  };
}
$('#mode').onchange = (event) => openDraft(event.target.value);
editor.oninput = () => {
  previous = null;
  draft.code = editor.value;
  refresh();
};
$('#apply').onclick = () => {
  const starter = catalog[mode];
  editor.value = edited() ? starter.code : starter.change;
  editor.oninput();
  const lines = draft.code.split('\n'),
    base = starter.code.split('\n');
  const changed = lines.findIndex((line, i) => line !== base[i]);
  if (changed >= 0) emphasize(lines.slice(0, changed).reduce((n, line) => n + line.length + 1, 0));
};
$('#reset').onclick = () => {
  const saved = previous;
  previous = saved ? null : { ...draft };
  Object.assign(draft, saved ?? fresh(mode));
  editor.value = draft.code;
  editor.scrollTop = 0;
  refresh();
};
for (const button of document.querySelectorAll('[data-symbol]')) {
  button.onmousedown = (e) => e.preventDefault();
  button.onclick = () => {
    editor.focus();
    if (editor.value.length - editor.selectionEnd + editor.selectionStart >= editor.maxLength) return;
    editor.setRangeText(button.dataset.symbol, editor.selectionStart, editor.selectionEnd, 'end');
    editor.oninput();
  };
}
for (const input of inputs) {
  input.oninput = () => {
    if (input.value !== '' && input.validity.valid) {
      previous = null;
      draft[input.id] = input.valueAsNumber;
      showState();
      showCall();
    }
  };
  input.onchange = () => {
    const n = input.valueAsNumber;
    input.value = Number.isFinite(n) ? Math.min(255, Math.max(0, Math.round(n))) : draft[input.id];
    input.oninput();
  };
  input.onblur = () => {
    input.value = draft[input.id];
  };
  input.onkeydown = (e) => {
    if (e.key === 'Enter') input.blur();
  };
}
$('#shuffle').onclick = () => setPair(Math.floor(Math.random() * 256), Math.floor(Math.random() * 256));

function showSheet(link) {
  put('#share-title', link ? T.shareTitle : T.copy);
  put('#notice', link ? T.notice : T.manual);
  $('#copyLink').hidden = !link;
  put('#copyLink span', T.copyLink);
  const url = location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0];
  $('#link').value = link ? url + encode(draft) : draft.code;
  $('#sheet').showModal();
  $('#link').select();
}
$('#share').onclick = () => showSheet(true);
$('#copyLink').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#link').value);
    put('#copyLink span', T.copied);
  } catch {
    put('#notice', T.notice + ' ' + T.manual);
    $('#link').select();
  }
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(draft.code);
    notify(T.copied);
  } catch {
    showSheet(false);
  }
};
$('#save').onclick = () => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([draft.code], { type: 'text/plain;charset=utf-8' }));
  a.download = 'lib.rt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
};
$('#syntax').onclick = () => $('#guide').showModal();
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
function languageLinks() {
  const hash = encode(draft);
  for (const a of document.querySelectorAll('.languages a'))
    a.setAttribute('href', a.getAttribute('href').split('#')[0] + hash);
}
const picker = $('.picker');
if (picker) {
  picker.ontoggle = () => {
    if (picker.open) languageLinks();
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
$('main').hidden = false;
load();

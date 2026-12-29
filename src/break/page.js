// URLs carry a round ID only. No submitted code or progress is put in a shared link.
const get = (sel) => document.querySelector(sel);
const all = (sel) => [...document.querySelectorAll(sel)];
const number = (n) => n.toLocaleString(document.documentElement.lang);
const put = (sel, value) => (get(sel).textContent = value);
const progressKey = 'learn-rattle.break';
const solved = new Set();
const picker = get('.picker');
const dialog = get('dialog');
let round,
  words,
  tokens = [];
try {
  const saved = JSON.parse(localStorage.getItem(progressKey));
  if (Array.isArray(saved)) for (const { id } of ROUNDS) if (saved.includes(id)) solved.add(id);
} catch {}

function progress() {
  put('#score', number(solved.size) + ' / ' + number(ROUNDS.length));
  for (const link of all('[data-round]')) {
    const id = link.dataset.round;
    const done = solved.has(id);
    link.classList.toggle('done', done);
    link.setAttribute('aria-label', link.textContent + ' · ' + T.rounds[id].name + (done ? ' · ' + T.solved : ''));
    if (round.id === id) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
}
function remember() {
  try {
    localStorage.setItem(progressKey, JSON.stringify([...solved]));
  } catch {}
}

function display(next) {
  tokens = next;
  document.body.removeAttribute('data-result');
  get('.result').hidden = true;
  put('#incomplete', '');
  for (const item of all('#rules li')) item.removeAttribute('data-kept');
  put('#expression', tokens.join(' ') + (tokens.length % 2 ? '' : ' ▢'));
  get('#undo').disabled = get('#clear').disabled = !tokens.length;
  for (const button of all('#ops button')) {
    button.disabled = !tokens.length;
    button.classList.toggle('active', button.textContent === tokens[1]);
  }
}

function keys(sel, labels) {
  get(sel).replaceChildren(
    ...labels.map((label) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.addEventListener('click', () => display(edit(round, tokens, label)));
      return button;
    }),
  );
}

function openRound(move) {
  const requested = location.hash.slice(1);
  const found = ROUNDS.find((r) => r.id === requested);
  if (dialog.open) dialog.close();
  round = found || ROUNDS[0];
  words = T.rounds[round.id];
  get('#unknown').hidden = !requested || !!found;
  put('#name', words.name);
  put('#job', words.job);
  put('#call', round.id + '(' + round.args.join(', ') + ')');
  get('#rules').replaceChildren(
    ...words.rules.map((rule) => {
      const item = document.createElement('li');
      item.textContent = rule;
      return item;
    }),
  );
  get('#hint').open = false;
  put('#hint p', words.hint);
  get('#compare').hidden = round.id !== 'lock';
  keys('#values', round.values);
  keys('#ops', round.ops);
  display([]);
  progress();
  // Changing an anchor's .hash also expands a relative link to an absolute URL.
  for (const link of all('.languages a')) {
    const [page] = link.getAttribute('href').split('#');
    link.setAttribute('href', page + '#' + round.id);
  }
  get('main').hidden = get('#share').hidden = false;
  if (move) {
    get('#name').focus({ preventScroll: true });
    get('.trail').scrollIntoView({ block: 'nearest' });
  }
}

function check() {
  const report = judge(round, tokens);
  if (!report) {
    put('#incomplete', T.incomplete);
    return;
  }
  const { kind, example, failures, count } = report;
  const won = kind === 'won';
  if (won) {
    // Pass the example only within this tab. The public link carries the round alone.
    if (get('#repair')) {
      const repair = get('#repair');
      repair.setAttribute('href', repair.getAttribute('href').split('#')[0] + '#' + round.id);
      try {
        sessionStorage.setItem('learn-rattle.example.' + round.id, JSON.stringify(example));
      } catch {}
    }
    solved.add(round.id);
    remember();
    progress();
  }
  const finished = solved.size === ROUNDS.length;
  document.body.dataset.result = kind;
  all('#rules li').forEach((li, i) => (li.dataset.kept = String(!failures[i])));
  put('#verdict', T[kind]);
  put(
    '#why',
    won ? T.fix + ' — ' + words.fix : kind === 'honest' ? T.honestWhy : words.rules[failures.findIndex(Boolean)],
  );
  put('#count', number(count));
  put('#input', round.args.map((name, i) => name + ' = ' + example.inputs[i]).join(', '));
  put('#actual', example.actual);
  put('#wanted', example.wanted);
  get('.success').hidden = !won;
  get('#finished').hidden = !finished;
  put('#next', finished ? T.again : T.next);
  const panel = get('.result');
  panel.hidden = false;
  panel.focus({ preventScroll: true });
  panel.scrollIntoView({ block: 'nearest' });
}
get('#check').addEventListener('click', check);
get('#undo').addEventListener('click', () => display(tokens.slice(0, -1)));
get('#clear').addEventListener('click', () => display([]));
get('#next').addEventListener('click', () => {
  const after = ROUNDS.indexOf(round) + 1;
  let next = [...ROUNDS.slice(after), ...ROUNDS.slice(0, after)].find((r) => !solved.has(r.id));
  if (!next) {
    solved.clear();
    remember();
    next = ROUNDS[0];
  }
  if (location.hash === '#' + next.id) openRound(true);
  else location.hash = next.id;
});

if (picker) {
  const closeAway = (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  };
  document.addEventListener('click', closeAway);
  document.addEventListener('focusin', closeAway);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      get('.picker summary').focus();
    }
  });
}

function share() {
  // Offline play still shares a public URL. Never share a local filename, query string or a solution.
  get('#url').value = ONLINE + '#' + round.id;
  put('#notice', '');
  put('#challenge', words.name);
  dialog.showModal();
  get('#copy').focus();
}
get('#share').addEventListener('click', share);
get('#share-win').addEventListener('click', share);
get('#url').addEventListener('click', (event) => event.target.select());
get('#copy').addEventListener('click', async () => {
  const field = get('#url');
  try {
    await navigator.clipboard.writeText(field.value);
    put('#notice', T.copied);
  } catch {
    field.focus();
    field.select();
    put('#notice', T.manual);
  }
});
window.addEventListener('hashchange', () => openRound(true));
openRound(false);

import { playlists, tasks, hashOf, readHash, restore, grade, totals } from './model.js';

const $ = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const put = (selector, value) => {
  $(selector).textContent = value;
};

let ids, student, state, current;
const preset = () => Object.keys(playlists).find((key) => playlists[key].join() === ids.join());
const nameOf = () => T.topics[preset()] || T.custom;
const keyOf = () => 'rattlify.academy.' + hashOf(ids);
// When storage is unavailable or full, preserve attempts across view changes
// in this document. Never let a stale saved copy overwrite newer practice.
const unsaved = new Map();
const offline = location.protocol === 'file:';
const sharedURL = () => (offline ? T.address : location.origin + location.pathname) + hashOf(ids);

// Teacher view. The bookmarkable plan and the student link contain only ordered lesson IDs.
function plan() {
  const name = preset();
  for (const button of all('[data-preset]')) button.setAttribute('aria-pressed', button.dataset.preset === name);
  put(
    '#estimate',
    T.summary(
      ids.length,
      ids.reduce((n, id) => n + T.lessons[id].minutes, 0),
    ),
  );
  const list = $('#plan');
  list.replaceChildren();
  ids.forEach((id, i) => {
    const { title, href } = T.lessons[id];
    const row = $('#lesson').content.firstElementChild.cloneNode(true);
    row.querySelector('.number').textContent = i + 1;
    const link = row.querySelector('a');
    link.textContent = title;
    link.href = href;
    link.setAttribute('aria-label', title + ' · ' + T.readNewTab);
    row.querySelector('p').textContent = T.exercises[id].goal;
    for (const button of row.querySelectorAll('button')) {
      const action = button.dataset.action;
      const label = { up: T.earlier, down: T.later, remove: T.remove }[action](title);
      button.title = label;
      button.setAttribute('aria-label', label);
      button.disabled = action === 'up' ? i === 0 : action === 'down' ? i === ids.length - 1 : ids.length === 1;
      button.onclick = () => {
        const remove = action === 'remove';
        const target = remove ? Math.min(i, ids.length - 2) : action === 'up' ? i - 1 : i + 1;
        ids.splice(i, 1);
        if (!remove) ids.splice(target, 0, id);
        changePlan(remove ? T.removed(title) : T.moved(title, target + 1));
        const item = list.children[target];
        const control = item.querySelector('[data-action="' + action + '"]');
        (control.disabled ? item.querySelector('a') : control).focus();
      };
    }
    list.append(row);
  });
  $('#add').hidden = ids.length === Object.keys(tasks).length;
}

function changePlan(message) {
  $('#bad').hidden = true;
  history.replaceState(null, '', hashOf(ids, false));
  plan();
  put('#notice', message);
}

for (const button of all('[data-preset]')) {
  button.onclick = () => {
    ids = [...playlists[button.dataset.preset]];
    changePlan(nameOf());
  };
}
$('#add').onclick = () => {
  for (const button of all('[data-add]')) button.hidden = ids.includes(button.dataset.add);
  for (const group of all('#library section')) group.hidden = !group.querySelector('button:not([hidden])');
  $('#library').showModal();
};
for (const button of all('[data-add]')) {
  button.onclick = () => {
    const id = button.dataset.add;
    ids.push(id);
    $('#library').close();
    changePlan(T.added(T.lessons[id].title));
    $('#plan').lastElementChild.querySelector('a').focus();
  };
}
$('#preview').onclick = () => {
  location.hash = hashOf(ids);
};
$('#edit').onclick = () => {
  location.hash = hashOf(ids, false);
};

$('#share').onclick = () => {
  $('#link').value = sharedURL();
  $('#offline').hidden = !offline;
  put('#status', '');
  put('#copy span', T.copy);
  $('#sheet').showModal();
  $('#link').select();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#link').value);
    put('#status', T.copied);
  } catch {
    put('#status', T.fallback);
    $('#link').focus();
    $('#link').select();
  }
};

// Student view. Each pair of consecutive exercises belongs to one lesson.
const stepButtons = all('[data-step]');
const choices = all('[data-pick]');
const input = $('#answer');
const lessonIndex = () => Math.floor(current / 2);
const finished = () => state.every((row) => row.done);
const nextOpen = (start) => {
  for (let i = 0; i < state.length; i++) {
    const index = (start + i) % state.length;
    if (!state[index].done) return index;
  }
  return 0;
};

function save(clear = false) {
  const key = keyOf();
  try {
    if (clear) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(state));
    if (unsaved.delete(key)) put('#storage', T.local);
  } catch {
    unsaved.set(key, state);
    put('#storage', clear ? T.clearWarning : T.storage);
  }
}

function progress() {
  const { done, size } = totals(state);
  put('#progress p', T.progress(done, size));
  $('#progress i').style.width = (100 * done) / size + '%';
  $('#report').classList.toggle('gold', finished());
  for (const [i, button] of all('#queue button').entries()) {
    const count = totals(state.slice(i * 2, i * 2 + 2)).done;
    button.classList.toggle('complete', count === 2);
    button.querySelector('b').textContent = count + '/2';
    button.setAttribute('aria-label', T.lessons[ids[i]].title + ' · ' + T.progress(count, 2));
    button.setAttribute('aria-pressed', i === lessonIndex());
  }
  stepButtons.forEach((button, i) => {
    const solved = state[lessonIndex() * 2 + i].done;
    button.setAttribute('aria-pressed', current % 2 === i);
    button.setAttribute('aria-label', T.steps[i] + (solved ? ' · ' + T.solved : ''));
    button.querySelector('i').hidden = !solved;
  });
}

function feedback() {
  const id = ids[lessonIndex()];
  const exercise = T.exercises[id];
  const choice = current % 2;
  const { done, tries } = state[current];
  $('#next').hidden = !done;
  put('#next span', finished() ? T.report : T.next);
  $('#feedback').className = done ? 'right' : 'hint';
  const hint = choice ? exercise.clue : exercise.hint;
  const explanation = choice ? exercise.why : exercise.result;
  put('#feedback', done ? T.correct + ' ' + explanation : tries ? T.wrong + ' ' + hint : '');
  if (!done) return;
  if (choice) {
    const right = choices[tasks[id].choice];
    right.className = 'right';
    right.setAttribute('aria-label', right.textContent + ' · ' + T.correct);
    for (const button of choices) button.disabled = true;
  } else {
    input.value = tasks[id].number;
    input.readOnly = true;
    $('#check').hidden = true;
  }
}

function show(index, focus = true) {
  current = index;
  const lesson = lessonIndex();
  const id = ids[lesson];
  const exercise = T.exercises[id];
  put('#part', T.part(lesson + 1, ids.length));
  put('#title', T.lessons[id].title);
  $('#read').href = T.lessons[id].href;
  put('#student code', tasks[id].example);
  put('#prompt', current % 2 ? exercise.ask : exercise.trace);
  $('#number').hidden = !!(current % 2);
  $('#choices').hidden = !(current % 2);
  input.value = '';
  input.readOnly = false;
  input.removeAttribute('aria-invalid');
  $('#check').hidden = false;
  choices.forEach((button, i) => {
    button.disabled = false;
    button.className = '';
    button.removeAttribute('aria-label');
    button.querySelector('span').textContent = exercise.choices[i];
  });
  progress();
  feedback();
  if (focus) $('#title').focus();
}

function check(value) {
  const result = grade(state, ids, current, value);
  if (result === null) {
    if (!state[current].done) {
      input.setAttribute('aria-invalid', 'true');
      put('#feedback', T.invalid);
      input.focus();
    }
    return;
  }
  input.removeAttribute('aria-invalid');
  save();
  progress();
  feedback();
  if (result) $('#next').focus();
  else if (current % 2) choices[value].className = 'miss';
  else {
    input.focus();
    input.select();
  }
}

function start() {
  const key = keyOf();
  if (unsaved.has(key)) {
    state = unsaved.get(key);
    put('#storage', T.storage);
  } else {
    try {
      state = restore(ids, localStorage.getItem(key));
      put('#storage', T.local);
    } catch {
      state = restore(ids);
      put('#storage', T.storage);
    }
  }
  put('#course-title', nameOf());
  const queue = $('#queue');
  queue.replaceChildren();
  ids.forEach((id, i) => {
    const button = addTo(queue, 'button');
    addTo(button, 'span', i + 1 + '. ' + T.lessons[id].title);
    addTo(button, 'b');
    button.onclick = () => {
      const first = i * 2;
      show(state[first].done && !state[first + 1].done ? first + 1 : first);
    };
  });
  show(nextOpen(0), false);
}

stepButtons.forEach((button, i) => {
  button.onclick = () => {
    show(lessonIndex() * 2 + i, false);
    $('#prompt').focus();
  };
});
choices.forEach((button, i) => {
  button.onclick = () => check(i);
});
$('#number').onsubmit = (event) => {
  event.preventDefault();
  check(input.value);
};
$('#next').onclick = () => {
  if (finished()) $('#report').click();
  else show(nextOpen(current + 1));
};
$('#reset').onclick = () => $('#clear').showModal();
$('#confirm').onclick = () => {
  $('#clear').close();
  state = restore(ids);
  save(true);
  show(0);
};

// Print the worksheet by default. Opening a report or the key explicitly changes the print target.
function printView() {
  preparePaper(ids, $('#record').open ? 'report' : $('#answers').open ? 'key' : 'sheetTitle', sharedURL());
}
$('#key').onclick = () => {
  $('#solutions').replaceChildren(exerciseSheet(ids, true));
  $('#answers').showModal();
};
$('#report').onclick = () => {
  $('#results').replaceChildren(reportFor(ids, state, nameOf()));
  $('#record').showModal();
};
$('#download').onclick = () => downloadReport($('#results'), sharedURL());
for (const button of all('#worksheet, #print-report, #print-key')) {
  button.onclick = () => {
    printView();
    window.print();
  };
}
window.addEventListener('beforeprint', printView);
window.addEventListener('afterprint', () => $('#paper').replaceChildren());

$('#help').onclick = () => $('#guide').showModal();
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
const picker = $('.picker');
if (picker) {
  picker.ontoggle = () => {
    if (!picker.open) return;
    for (const link of picker.querySelectorAll('a')) link.hash = hashOf(ids, student);
  };
  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
}

function load() {
  const assignment = readHash(location.hash);
  ids = assignment?.ids || [...playlists.contracts];
  student = assignment?.student || false;
  for (const dialog of all('dialog[open]')) dialog.close();
  $('#bad').hidden = !location.hash || !!assignment;
  $('#teacher').hidden = student;
  $('#student').hidden = $('#student-tools').hidden = !student;
  put('.intro p', student ? T.studentIntro : T.intro);
  if (student) start();
  else plan();
}
window.addEventListener('hashchange', () => {
  load();
  $(student ? '#title' : '#assignment-title').focus();
});
load();
$('main').hidden = false;

// The goals: each lesson has one, and you close it with the button at its end
const closed = new Set(); // the ids of the lessons whose goals are closed

// Another tab may have closed goals too, so the saved list is read again before every change
function readClosedGoals() {
  const saved = store.get('closed');
  if (!Array.isArray(saved)) return;
  closed.clear();
  for (const id of saved) if (ids.includes(id)) closed.add(id);
}
readClosedGoals();
addEventListener('storage', (event) => {
  if (event.key !== 'learn-rattle.closed') return;
  readClosedGoals();
  showGoals();
  drawScenery();
});

function showGoals() {
  for (const lesson of lessons) {
    const isClosed = closed.has(lesson.id);
    const isLast = lesson === lessons.at(-1);
    lesson.classList.toggle('closed', isClosed);
    $('.done', lesson).textContent = isClosed ? T.reopenGoal : isLast ? T.closeLastGoal : T.closeGoal;
  }
  for (const link of $$('[data-for]')) {
    const isClosed = closed.has(link.dataset.for);
    link.classList.toggle('closed', isClosed);
    describeBox($('.box', link), isClosed);
  }
  $('[data-progress]').innerHTML = T.progress(closed.size, ids.length);
  $('.track i').style.width = `${(100 * closed.size) / ids.length}%`;
  $('.fin').hidden = closed.size < ids.length;
  $('.again').hidden = closed.size === 0;
  showWhereToGoOn();
}

// The little square in front of a lesson says it to screen readers as well
function describeBox(box, isClosed) {
  if (isClosed) {
    box.removeAttribute('aria-hidden');
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', T.goalClosed);
  } else {
    box.setAttribute('aria-hidden', 'true');
    box.removeAttribute('role');
    box.removeAttribute('aria-label');
  }
}

// The big button on the overview: the lesson you opened last, or the first one that is still open
function showWhereToGoOn() {
  const button = $('[data-continue]');
  const last = store.get('last');
  const next = ids.includes(last) && !closed.has(last) ? last : ids.find((id) => !closed.has(id));
  if (closed.size === 0 && !ids.includes(last)) {
    button.textContent = T.start;
    button.href = `#${ids[0]}`;
  } else if (next) {
    button.textContent = T.goOn(document.getElementById(next).dataset.title);
    button.href = `#${next}`;
  } else {
    button.textContent = T.openCheatSheet;
    button.href = '#cheat-sheet';
  }
}

for (const button of $$('.done')) {
  button.addEventListener('click', (event) => {
    if (event.detail > 1) return; // the second half of a double click would undo the first
    const id = button.dataset.done;
    const lesson = document.getElementById(id);
    const wasClosed = closed.has(id);
    readClosedGoals();
    lesson.classList.add('turning');
    if (wasClosed) closed.delete(id);
    else closed.add(id);
    store.set('closed', [...closed]);
    showGoals();

    const next = ids[ids.indexOf(id) + 1];
    const goOn = () => {
      if (next) location.hash = next;
    };
    if (wasClosed) drawStage(lesson);
    else if (calm.matches || isPlain()) {
      drawStage(lesson);
      goOn();
    } else walkOneStep(lesson, goOn);
  });
}

$('[data-reset]').addEventListener('click', () => {
  if (!confirm(T.reopenAll)) return;
  closed.clear();
  store.set('closed', []);
  store.set('last', null);
  showGoals();
  drawOverview();
});

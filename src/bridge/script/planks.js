// The six planks under the title. You can press one, slide along them with a finger or the mouse, or use the keys.
const planks = $('#planks');
const ROPE = `<svg class="rope narrow" viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 2Q50 22 100 2" stroke="#8a5220" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>
</svg>`;
const plankButton = (n) => {
  const label = n === MISSING ? T.bridge.missingPlank : T.bridge.plank(n);
  return `<button class="plank" id="plank-${n}" style="--i:${n}" aria-pressed="${n === MISSING}" aria-label="${label}">${n}</button>`;
};
planks.innerHTML = ROPE + [1, 2, 3, 4, 5, 6].map(plankButton).join('');
const plankButtons = $$('.plank', planks);

function choosePlank(n) {
  chosenPlank = n;
  plankButtons.forEach((button, i) => pressed(button, i + 1 === n));
  if (plankButtons.includes(document.activeElement)) plankButtons[n - 1].focus({ preventScroll: true });

  if (small.matches) {
    scenes.forEach((scene) => (scene === current ? send(scene) : park(scene)));
    return;
  }
  scenes.forEach((scene) => send(scene, DELAY[scene.key]));
  $('#say').textContent = n === MISSING ? T.bridge.allMissing : T.bridge.allFound(n, n * 10);
}

// ---------- sliding along the planks: the walkers follow ----------

// The planks give way under the finger. x is its place in the drawing, or null for no finger
function bendPlanks(x) {
  plankButtons.forEach((button, i) => {
    const away = (x - middleOfPlank(1)) / 30 - i; // in planks
    const deep = x === null || i === 5 ? 0 : 9 * Math.exp(-(away ** 2) / 0.8);
    button.style.setProperty('--d', deep.toFixed(2));
  });
}
const markPlank = (n) => plankButtons.forEach((button, i) => button.classList.toggle('over', i + 1 === n));

// What is under the finger: the place in the drawing, and the plank next to it
function aim(clientX) {
  const first = plankButtons[0].getBoundingClientRect();
  const last = plankButtons[5].getBoundingClientRect();
  const x = middleOfPlank(1) + ((clientX - first.left - first.width / 2) / (last.left - first.left)) * 150;
  return { x: clamp(x, 62, 236), plank: clamp(Math.round((x - middleOfPlank(1)) / 30) + 1, 1, 6) };
}

let press = null; // the finger on the planks: { pointer, startX, sliding, timer } and what aim() says
let letGoAt = 0;

function startSliding() {
  if (!press || press.sliding) return;
  press.sliding = true;
  drag = press;
  if (still) return;
  (small.matches ? [current] : scenes).forEach(followFinger);
  wakeUp();
}
function followFinger(scene) {
  comeBack(scene);
  scene.held = true;
  scene.then = null;
  scene.notBefore = 0;
  scene.mode = 'seek';
  scene.told = true;
  scene.figure.classList.add('wait');
}

planks.addEventListener('pointerdown', (event) => {
  if (!isMainPointer(event)) return;
  noteTouch(event);
  press = { pointer: event.pointerId, startX: event.clientX, sliding: false, ...aim(event.clientX) };
  bendPlanks(press.x);
  markPlank(press.plank);
  vibrate(8);
  // who rests on a plank for a moment is sliding too
  press.timer = setTimeout(startSliding, touch ? 320 : 150);
});

addEventListener('pointermove', (event) => {
  if (!press || event.pointerId !== press.pointer) return;
  if (!press.sliding) {
    if (Math.abs(event.clientX - press.startX) < 6) return;
    capture(planks, press.pointer);
    startSliding();
  }
  const before = press.plank;
  Object.assign(press, aim(event.clientX));
  bendPlanks(press.x);
  if (press.plank === before) return;
  markPlank(press.plank);
  vibrate(press.plank === MISSING ? [10, 30, 10] : 8);
});

function letGo(event, onPurpose) {
  if (!press || event.pointerId !== press.pointer) return;
  const { plank: n, sliding, timer } = press;
  clearTimeout(timer);
  press = null;
  drag = null;
  bendPlanks(null);
  markPlank(0);
  scenes.forEach((scene) => {
    scene.held = false;
  });
  if (onPurpose) {
    letGoAt = performance.now();
    choosePlank(n);
  } else if (sliding) choosePlank(chosenPlank);
}
addEventListener('pointerup', (event) => letGo(event, true));
addEventListener('pointercancel', (event) => letGo(event, false));

// A click that doesn't come from a finger or a mouse, but from Enter, the space bar or a screen reader
planks.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button && performance.now() - letGoAt > 600) choosePlank(plankButtons.indexOf(button) + 1);
});

// ---------- keys ----------

planks.addEventListener('keydown', (event) => {
  if (event.repeat && event.key === 'Enter') event.preventDefault();
  const way = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!way || hasModifier(event)) return;
  event.preventDefault();
  const n = clamp(chosenPlank + way, 1, 6);
  if (n === chosenPlank && event.repeat) return;
  plankButtons[n - 1].focus({ preventScroll: true });
  choosePlank(n);
});
$('#bridge').addEventListener('keydown', (event) => {
  if (/^[1-6]$/.test(event.key) && !event.repeat && !hasModifier(event)) choosePlank(+event.key);
});

// On small screens the five scenes lie on top of each other, in a ring. A swipe wipes one over the next,
// and under the picture stand five buttons with the faces of the walkers.
const cast = $('#cast');
cast.innerHTML = scenes
  .map(({ key, name }) => `<button aria-pressed="false" aria-label="${name}">${portrait(key)}${name}</button>`)
  .join('');
const castButtons = $$('button', cast);
scenes.forEach((scene, i) => {
  scene.face = castButtons[i];
});

// Which scene you see: 0 is the first one, 0.5 half of it and half of the second, 5 the first one again
let position = 0;
let speed = 0; // in scenes per second
let glideFrame = 0; // not 0 while the scenes glide by themselves
let glideGoal = 0;
let swipe = null; // the finger on the picture
let swipedAt = 0;

const inRing = (n) => ((n % 5) + 5) % 5;
const markFace = (i) => castButtons.forEach((button, j) => pressed(button, i === j));

// Puts all scenes where they belong
function placeScenes() {
  if (!small.matches) return;
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const first = Math.floor(position + 1e-4);
  const part = Math.max(0, position - first); // how much of the next scene you see
  const between = part > 0.002;
  const lower = inRing(first);
  const upper = inRing(first + 1);
  // The edge between them leans over on its way
  const bow = Math.sin(Math.PI * part);
  const slant = width * 0.1 * bow;
  const x = (1 - part) * width;

  scenes.forEach((scene, i) => {
    const isLower = i === lower;
    const isUpper = between && i === upper;
    const { style } = scene.figure;
    style.visibility = isLower || isUpper ? 'visible' : 'hidden';
    style.zIndex = isUpper ? 2 : 1;
    style.clipPath = isUpper ? `polygon(${x + slant}px 0,100% 0,100% 100%,${x - slant}px 100%)` : 'none';
    if (!isLower && !isUpper) return;
    // sky and mountains move less than the bridge
    const away = isUpper ? 1 - part : -part;
    scene.sky.style.transform = `translate(${away * 80}px,${Math.abs(away) * 50}px)`;
    scene.mountains.style.transform = `translateX(${away * 26}px)`;
  });
  edge.style.opacity = between ? Math.min(1, bow * 3) : 0;
  edge.style.transform = `translateX(${x}px) skewX(${-Math.atan((2 * slant) / height)}rad)`;
}

// The scene is the one you see now
function arrive(i) {
  const before = current;
  current = scenes[i];
  markFace(i);
  if (drag && !still) {
    if (before !== current) {
      before.held = false;
      park(before);
    }
    followFinger(current);
    wakeUp();
  } else if (!current.seen) send(current);
  else if (current.told) speak(current);
}

// Like on a spring to the scene goal, which may be below 0 or above 4
function glide(goal) {
  glideGoal = goal;
  markFace(inRing(goal));
  cancelAnimationFrame(glideFrame);
  if (still) {
    position = goal;
    speed = 0;
    placeScenes();
    arrive(inRing(goal));
    return;
  }

  let before = performance.now();
  let there = false;
  const move = (now) => {
    const passed = Math.min(0.04, Math.max(0.001, (now - before) / 1000));
    before = now;
    for (let i = 0; i < 4; i++) {
      speed += ((-190 * (position - goal) - 27.5 * speed) * passed) / 4;
      position += (speed * passed) / 4;
    }
    if (!there && Math.abs(position - goal) < 0.1) {
      there = true;
      arrive(inRing(goal));
    }
    if (Math.abs(position - goal) < 0.002 && Math.abs(speed) < 0.03) {
      position = goal;
      speed = 0;
      glideFrame = 0;
      placeScenes();
      return;
    }
    placeScenes();
    glideFrame = requestAnimationFrame(move);
  };
  glideFrame = requestAnimationFrame(move);
}

// The shorter way round to one of the five
function glideToScene(i) {
  const here = Math.round(position);
  let way = inRing(i - inRing(here));
  if (way > 2) way -= 5;
  glide(here + way);
}

// ---------- the five faces ----------

cast.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const i = castButtons.indexOf(button);
  if (scenes[i] === current && !glideFrame) send(current);
  else glideToScene(i);
});
cast.addEventListener('keydown', (event) => {
  const way = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!way || hasModifier(event)) return;
  event.preventDefault();
  const i = inRing(castButtons.indexOf(document.activeElement) + way);
  castButtons[i].focus();
  glideToScene(i);
});

// ---------- swiping the picture ----------

stage.addEventListener('pointerdown', (event) => {
  if (!small.matches || !isMainPointer(event)) return;
  noteTouch(event);
  swipe = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY, moving: false, speed: 0 };
});

addEventListener('pointermove', (event) => {
  if (!swipe || event.pointerId !== swipe.pointer) return;
  if (!swipe.moving) {
    const x = Math.abs(event.clientX - swipe.startX);
    const y = Math.abs(event.clientY - swipe.startY);
    if (x < 8 || x < y) return; // so far it is a tap, or somebody scrolls the page
    Object.assign(swipe, {
      moving: true,
      startX: event.clientX,
      startPosition: position,
      home: glideFrame ? glideGoal : Math.round(position),
      lastX: event.clientX,
      lastTime: event.timeStamp,
    });
    cancelAnimationFrame(glideFrame);
    glideFrame = 0;
    capture(stage, swipe.pointer);
    return;
  }
  const passed = Math.max(1, event.timeStamp - swipe.lastTime);
  swipe.speed = 0.6 * swipe.speed + (0.4 * (event.clientX - swipe.lastX)) / passed; // pixels per millisecond
  swipe.lastX = event.clientX;
  swipe.lastTime = event.timeStamp;
  const moved = swipe.startPosition - (event.clientX - swipe.startX) / stage.clientWidth;
  position = clamp(moved, swipe.home - 1, swipe.home + 1);
  placeScenes();
});

function endSwipe(event, onPurpose) {
  if (!swipe || event.pointerId !== swipe.pointer) return;
  const { moving, startPosition, home, lastTime, speed: lastSpeed } = swipe;
  swipe = null;
  if (!moving) return;
  swipedAt = performance.now();
  const flick = event.timeStamp - lastTime > 90 ? 0 : lastSpeed; // the finger may have rested before it left
  speed = clamp((-flick / stage.clientWidth) * 1000, -6, 6);
  glide(onPurpose ? whereTo(startPosition, home, flick) : home);
  vibrate(6);
}
// A quick flick goes one further, a slow swipe goes on when it was longer than a third of the picture
function whereTo(startPosition, home, flick) {
  const moved = Math.sign(position - startPosition);
  const flicked = -Math.sign(flick);
  if (Math.abs(flick) > 0.3) {
    if (flicked === moved) return home + flicked;
    return flicked > 0 ? Math.ceil(position) : Math.floor(position);
  }
  return moved > 0 ? Math.floor(position + 0.7) : Math.ceil(position - 0.7);
}
addEventListener('pointerup', (event) => endSwipe(event, true));
addEventListener('pointercancel', (event) => endSwipe(event, false));

// A click on the bridge chooses that plank. Anywhere else a small screen shows the scene again.
stage.addEventListener('click', (event) => {
  if (performance.now() - swipedAt < 350) return;
  const place = event.target.closest('.hit');
  if (place) {
    if (!small.matches) stage.focus({ preventScroll: true });
    choosePlank(+place.dataset.n);
  } else if (small.matches) send(current);
});

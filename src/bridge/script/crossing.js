// Sends the walkers over the bridge and keeps them moving.
let chosenPlank = MISSING;
let current = scenes[0]; // the one that small screens show
let drag = null; // { x, plank }: where a finger slides along the planks right now, see planks.js
const onScreen = (scene) => !small.matches || scene === current;

// ---------- results ----------

const resultOf = (scene) => (chosenPlank === MISSING ? ENDINGS[scene.key].result : chosenPlank * 10);

function writeCaption(scene) {
  const found = chosenPlank !== MISSING;
  scene.coinText.textContent = chosenPlank * 10;

  // a new element, so that it falls into its place again. The class out is for what a program prints
  const result = document.createElement('span');
  result.className = found || scene.key === 'ra' ? 'rv' : 'rv out';
  result.textContent = resultOf(scene);
  scene.result.replaceWith(result);
  scene.result = result;

  if (!found) scene.why.textContent = T.bridge.missing[scene.key];
  else if (scene.key === 'ra') scene.why.textContent = T.bridge.foundWithProof(chosenPlank);
  else scene.why.textContent = T.bridge.found(chosenPlank);
}

function speak(scene) {
  $('#say').textContent = T.bridge.spoken(scene.name, resultOf(scene), scene.why.textContent);
}

// The small faces under the scene remember how each way ended. Without a pose they look as usual.
function showMood(scene, pose) {
  const face = $('.w', scene.face);
  const skin = $('.skin', scene.face);
  const ghost = pose && scene.key === 'ts' && chosenPlank === MISSING;
  face.dataset.eye = pose ? pose.eye : usualEye(scene.key);
  face.dataset.m = pose ? pose.mouth : 'smile';
  skin.setAttribute('fill-opacity', ghost ? 0.25 : 1);
  outline(skin, ghost ? '#fff' : 'none');
}

const VIBRATIONS = { py: [40, 50, 18], rs: 70, ra: [14, 24, 14, 24, 14, 24, 14] };

function tellResult(scene, pose) {
  scene.told = true;
  scene.figure.classList.remove('wait');
  showMood(scene, pose);
  if (!onScreen(scene)) return;
  if (chosenPlank === MISSING) {
    playSound(scene.key);
    vibrate(VIBRATIONS[scene.key] || 0);
  }
  if (small.matches) speak(scene);
}

// ---------- one way over the bridge ----------

// The scene so many seconds after its walker set off
function drawMoment(scene, seconds) {
  const pose = poseAt(scene.key, chosenPlank, seconds);
  scene.step = pose.step;
  show(scene, pose, seconds);
  if (seconds >= knownAfter(scene.key, chosenPlank) && !scene.told) tellResult(scene, pose);
}

// The picture at the very end, for people who want no motion
function drawEnd(scene) {
  scene.mode = 'off';
  drawMoment(scene, 99);
  showMood(scene, chosenPlank === MISSING ? FATES[scene.key](99) : null);
}

function hideResult(scene) {
  scene.told = still;
  scene.figure.classList.toggle('wait', !still);
}

// How far each walker may follow your finger, and from where it goes on to the missing plank
const EDGE = { ts: 204, py: 204, rs: 172, c: 204, ra: 21 };

// Starts the way to a plank as if the walker had come to its place from the beginning
function setOff(scene) {
  const from = scene.key === 'ra' ? START : Math.max(START, scene.x);
  scene.mode = 'act';
  scene.startedAt = performance.now() - secondsTo(from) * 1000;
}

// Who fell, left or was stopped at plank 6 begins again on the left
function comeBack(scene) {
  if (scene.lastPlank === MISSING && scene.key !== 'ra') {
    scene.x = START;
    scene.appearedAt = performance.now();
  }
  scene.lastPlank = 0;
}

// Sends a walker to the chosen plank, from where it stands. delay in seconds
function send(scene, delay = 0) {
  scene.seen = true;
  writeCaption(scene);
  hideResult(scene);
  showMood(scene);
  if (still) {
    scene.lastPlank = chosenPlank;
    drawEnd(scene);
    if (small.matches) speak(scene);
    return;
  }

  comeBack(scene);
  scene.lastPlank = chosenPlank;
  scene.then = null;
  scene.notBefore = performance.now() + delay * 1000;

  // who stands too far to the right walks back first. Rattle always begins at its gate
  const isRattle = scene.key === 'ra';
  const furthest = isRattle || chosenPlank === MISSING ? EDGE[scene.key] : middleOfPlank(chosenPlank);
  const tooFar = scene.x > furthest + (isRattle ? 3 : 0.5);
  if (tooFar || delay) {
    scene.mode = 'seek';
    scene.goal = tooFar ? furthest : scene.x;
    scene.then = () => setOff(scene);
  } else setOff(scene);
  wakeUp();
}

// Puts a walker back to the beginning, without showing it to anybody
function park(scene) {
  writeCaption(scene);
  showMood(scene);
  hideResult(scene);
  scene.seen = false;
  scene.mode = 'off';
  scene.x = START;
  scene.lastPlank = 0;
  if (still) drawEnd(scene);
  else drawMoment(scene, 0);
}

// ---------- the clock ----------

let nextFrame = 0;
let lastFrameAt = 0;
function wakeUp() {
  if (nextFrame) return;
  lastFrameAt = performance.now();
  nextFrame = requestAnimationFrame(tick);
}

// Only while somebody is moving
function tick(now) {
  const passed = Math.min(0.05, Math.max(0, (now - lastFrameAt) / 1000));
  lastFrameAt = now;
  let busy = !!drag;
  for (const scene of scenes) {
    if (scene.mode === 'seek') {
      busy = true;
      seek(scene, now, passed);
    } else if (scene.mode === 'act') {
      const seconds = (now - scene.startedAt) / 1000;
      drawMoment(scene, Math.max(0, seconds));
      if (seconds < THE_END + 0.2) busy = true;
      else {
        scene.mode = 'off';
        drawMoment(scene, 99);
      }
    }
  }
  nextFrame = busy ? requestAnimationFrame(tick) : 0;
}

// One step towards the goal, or towards the finger that slides along the planks
const SEEK_SPEED = 170;
function seek(scene, now, passed) {
  const { key } = scene;
  const follows = drag && scene.held;
  let goal = scene.goal;
  if (follows) goal = key === 'ra' ? EDGE.ra : clamp(drag.x, START, EDGE[key]);

  const left = goal - scene.x;
  const way = SEEK_SPEED * passed;
  const moving = Math.abs(left) > way;
  const pose = standing();
  pose.x = moving ? scene.x + Math.sign(left) * way : goal;
  if (moving) scene.step += way * 0.17;
  pose.step = scene.step;
  pose.stride = moving ? 9 : 0;
  if (key === 'c') pose.eye = 'shut';
  if (follows && drag.plank === MISSING && !moving) hesitate(pose, key, now);
  if (key === 'ra' && pose.x > 30) pose.gate = 1;
  show(scene, pose, 0);

  if (!follows && !moving && now >= scene.notBefore && scene.then) {
    const { then } = scene;
    scene.then = null;
    then();
  }
}

// The finger is on the missing plank, but hasn't let go yet
function hesitate(pose, language, now) {
  if (language === 'py' || language === 'rs') {
    pose.lean = Math.sin(now / 90) * 6;
    pose.eye = 'wide';
    pose.mouth = 'o';
  }
  if (language === 'ra') {
    pose.mouth = 'flat';
    pose.refuses = true;
  }
}

// The five scenes at the top of the page, and how a pose gets into them.
const stage = $('#posters');
stage.tabIndex = -1; // so that a click on the bridge can put the focus here, and the number keys work

// The title that lies over the picture on small screens. Screen readers get the real one above.
const TITLE = `<div class="tt" aria-hidden="true"><b>${T.bridge.title}</b><span>${T.bridge.shortIntro}</span></div>`;

function makeScene({ key, name }) {
  const figure = document.createElement('figure');
  figure.className = `poster ${key}${still ? '' : ' wait'}`;
  figure.innerHTML = `<svg class="${key}" preserveAspectRatio="none" aria-hidden="true">${canyon(key)}</svg>
    ${TITLE}
    <h2 class="name">${name}</h2>
    <figcaption><b class="res"><span class="nm" aria-hidden="true">${name}</span><span class="rv"></span></b><span class="why"></span></figcaption>`;
  stage.append(figure);

  const part = (selector) => $(selector, figure);
  return {
    key,
    name,
    figure,
    svg: part('svg'),
    title: part('.tt'),
    result: part('.rv'),
    why: part('.why'),
    sky: part('.skyg'),
    mountains: part('.farg'),
    face: null, // the same walker on its button under the scene, see swipe.js

    walker: part('.w'),
    actor: part('.actor'),
    leaning: part('.lean'),
    body: part('.bod'),
    skin: part('.skin'),
    legs: $$('.leg', figure),
    feet: $$('.ft', figure),
    tail: part('.tail'),
    coin: part('.coin'),
    coinText: part('.coin text'),

    // things that stand in one of the scenes only
    netEdge: part('.n1'),
    netThreads: part('.n2'),
    barrier: part('.shut'),
    warningLight: part('.beam'),
    houseWindow: part('.win'),
    sack: part('.sack'),
    snoring: part('.zz'),
    gate: part('.gate'),
    board: part('.bt'),
    rattling: part('.buzz'),

    // what is going on, see crossing.js
    mode: 'off', // off, act (a way over the bridge) or seek (walks to the place goal)
    x: START,
    step: 0,
    startedAt: 0,
    goal: START,
    then: null, // what comes when the goal is reached,
    notBefore: 0, // but not before this moment
    held: false, // follows a finger on the planks
    lastPlank: 0, // where the last way went, 0 for nowhere
    appearedAt: 0, // when it jumped back to the beginning
    seen: false, // somebody has seen the way to the plank that is chosen now
    told: still, // the result is on the screen
    boardWords: '', // what stands on the board over the gate
  };
}
const scenes = LANGUAGES.map(makeScene);

// The bright line between two scenes while you swipe
const edge = document.createElement('div');
edge.className = 'edge';
stage.append(edge);

// ---------- a pose ----------

function showWalker(scene, pose) {
  // after a jump back to the beginning the walker grows to its full size
  const grown = scene.appearedAt ? ease((performance.now() - scene.appearedAt) / 260) : 1;
  const size = 1.32 * (0.6 + 0.4 * grown);
  scene.actor.setAttribute('transform', `translate(${pose.x} ${pose.y}) scale(${size})`);
  scene.actor.setAttribute('opacity', pose.opacity);
  scene.leaning.setAttribute('transform', `rotate(${pose.lean} 0 -18)`);
  if (scene.walker.dataset.eye !== pose.eye) scene.walker.dataset.eye = pose.eye;
  if (scene.walker.dataset.m !== pose.mouth) scene.walker.dataset.m = pose.mouth;

  const bob = -Math.abs(Math.sin(pose.step)) * pose.stride * 0.18;
  scene.body.setAttribute('transform', `translate(0 ${bob})`);
  scene.legs.forEach((leg, i) => {
    const hip = i ? 6 : -5;
    const angle = pose.step + i * Math.PI;
    const x = hip + pose.stride * Math.sin(angle);
    const y = -Math.max(0, Math.cos(angle)) * pose.stride * 0.55;
    leg.setAttribute('d', `M${hip}-13Q${hip + 3} ${-8 + y * 0.6} ${x} ${y - 3}`);
    scene.feet[i].setAttribute('cx', x + 2);
    scene.feet[i].setAttribute('cy', y - 2);
  });

  scene.skin.setAttribute('fill-opacity', 1 - pose.ghost * 0.8);
  scene.leaning.setAttribute('opacity', 1 - pose.ghost * 0.22);
  outline(scene.skin, pose.ghost ? 'var(--on)' : 'none');
}
// The broken line around a ghost
function outline(skin, colour) {
  skin.setAttribute('stroke', colour);
  skin.setAttribute('stroke-width', 2);
  skin.setAttribute('stroke-dasharray', '4 4');
}

function showCoin(scene, pose) {
  const shown = pose.coin || 0;
  scene.coin.setAttribute('opacity', shown);
  scene.coin.setAttribute('transform', `translate(${pose.x} ${-86 - 24 * ease(shown)})`);
}

// The net hangs between (60, 54) and (290, 54). pose.net is how deep somebody pulls it down.
function showNet(scene, pose) {
  const left = 60;
  const right = 290;
  const deep = pose.net || 62;
  const x = pose.net ? 228 : 175; // the deepest place
  const thread = (i) => {
    const at = left + i * 25.5;
    const part = Math.abs(at - x) / (at < x ? x - left : right - x);
    const y = deep - part * (deep - 54);
    return `M${at} ${y - 1}l-9 15M${at} ${y - 1}l9 15`;
  };
  scene.netEdge.setAttribute(
    'd',
    `M60 54C${x - 60} ${deep + 2} ${x - 30} ${deep} ${x} ${deep}S${x + 30} ${deep} 290 54`,
  );
  const lowerEdge = `M66 68C${x - 60} ${deep + 16} ${x - 30} ${deep + 15} ${x} ${deep + 15}S${x + 30} ${deep + 15} 284 68`;
  scene.netThreads.setAttribute('d', [1, 2, 3, 4, 5, 6, 7, 8].map(thread).join('') + lowerEdge);
}

function showBarrier(scene, pose, seconds) {
  const turn = Math.cos((pose.alarm || 0) * 5);
  const width = seconds >= THE_END ? 1.5 : (turn < 0 ? -1 : 1) * (0.9 + 0.6 * Math.abs(turn));
  scene.barrier.setAttribute('transform', `translate(0 ${pose.barrier ?? -112})`);
  scene.warningLight.setAttribute('opacity', pose.alarm ? 1 : 0);
  scene.warningLight.setAttribute('transform', `translate(219 0) scale(${width} 1) translate(-219 0)`);
}

function showHouse(scene, pose, seconds) {
  const breath = (seconds % 2) / 2;
  scene.houseWindow.setAttribute('fill', pose.light ? '#ffd84d' : '#241f63');
  scene.sack.setAttribute('opacity', pose.sack || 0);
  scene.sack.setAttribute('transform', `translate(${pose.x + 33} -1)`);
  scene.snoring.setAttribute('transform', `translate(${pose.x + 16} ${-88 - breath * 12})`);
  scene.snoring.setAttribute('opacity', seconds >= THE_END ? 1 : pose.opacity * (1 - breath));
}

function showGate(scene, pose) {
  scene.gate.setAttribute('transform', `translate(0 ${-84 * (pose.gate || 0)})`);
  writeOnBoard(scene, pose.gate ? T.bridge.proved : T.bridge.prove);
  const flicker = Math.sin(pose.rattles * 30) > -0.3 ? 1 : 0.3;
  scene.rattling.setAttribute('opacity', pose.rattles ? flicker : pose.refuses ? 1 : 0);
  const wag = pose.rattles ? Math.sin(pose.rattles * 70) * 9 : 0;
  scene.tail.setAttribute('transform', `rotate(${wag} -14 -15)`);
}
function writeOnBoard(scene, words) {
  if (scene.boardWords === words) return;
  scene.boardWords = words;
  scene.board.textContent = words;
  scene.board.setAttribute('font-size', 19);
  fitText(scene.board, 86);
}

// Puts a walker, and the things around it, into a pose
function show(scene, pose, seconds) {
  scene.x = pose.x;
  showWalker(scene, pose);
  showCoin(scene, pose);
  if (scene.key === 'py') showNet(scene, pose);
  if (scene.key === 'rs') showBarrier(scene, pose, seconds);
  if (scene.key === 'c') showHouse(scene, pose, seconds);
  if (scene.key === 'ra') showGate(scene, pose);
}

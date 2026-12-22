// The parts of the page around the canvas: the sign, Ra with her bubble and her button, the planks and the points.

function setMode(mode) {
  game.mode = mode;
  root.dataset.mode = mode; // the stylesheet shows and hides things by it
}

// Some words are different for fingers and for the keyboard
const tapOrKeys = ({ tap, keys }) => (game.withKeys ? keys : tap);

/* ---------- longer words of other languages ---------- */
// The letters get smaller, pixel by pixel, until the words fit. fits() says if they do.
const SMALLEST_LETTERS = 12;
function shrinkToFit(element, fits) {
  element.style.fontSize = '';
  let pixels = parseFloat(getComputedStyle(element).fontSize);
  while (pixels > SMALLEST_LETTERS && !fits()) {
    pixels--;
    element.style.fontSize = `${pixels}px`;
  }
}

/* ---------- Ra's bubble ---------- */
let silentAt = 0; // when the bubble disappears, or 0

function say(text, seconds = 2.6) {
  silentAt = game.clock + seconds;
  const bubble = $('#say');
  bubble.hidden = !text;
  if (!text) return;
  bubble.textContent = withFormulas(text);
  shrinkToFit(bubble, () => leavesRoadFree(bubble));
}
// The bubble grows upwards. It must not hide the road, or the sign on a phone on its side.
function leavesRoadFree(bubble) {
  const { top } = bubble.getBoundingClientRect();
  if (view.low) return top >= $('#sign').getBoundingClientRect().bottom;
  return root.classList.contains('side') || top >= view.bridge - 10;
}
function hideOldWords() {
  if (!silentAt || game.clock <= silentAt) return;
  silentAt = 0;
  $('#say').hidden = true;
}

/* ---------- the sign ---------- */
// The list of the rule “place”: numbers in boxes, with their places below. Boxes behind `left` have fallen off.
const BOXES = [70, 25, 90, 44, 81, 31, 56];
function boxesHtml(count, left = count) {
  const boxes = BOXES.slice(0, count).map(
    (number, i) => `<span class="${i < left ? '' : 'off'}"><b>${number}</b>${i}</span>`,
  );
  return `<div class="boxes" aria-hidden="true">${boxes.join('')}</div>`;
}

// dots(5, 2): five small fields, and two of them are full
function dots(count, full) {
  return Array.from({ length: count }, (_, i) => `<i${i < full ? ' class="in"' : ''}></i>`).join('');
}

// jolt: it shakes, because boxes have fallen off
function showSign({ jolt = false } = {}) {
  const { rule, places } = game;
  const isList = rule.kind === 'place';
  const title = isList ? T.rules.place.title(places - 1) : rule.title;
  const showsWay = game.mode === 'wave' && !rule.runners;
  const sign = $('#sign');
  sign.innerHTML = [
    `<h2>${title}</h2>`,
    signCode(rule),
    isList ? boxesHtml(rule.places, places) : '',
    showsWay ? `<div class="way" aria-hidden="true">${dots(game.need, game.across)}</div>` : '',
  ].join('');
  sign.classList.remove('jolt');
  if (jolt) playAgain(sign, 'jolt');
  fitPage();
}

// An animation starts again only if the browser has seen the element without its class
function playAgain(element, className) {
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
}

/* ---------- points, planks and the proof ---------- */
function showNumbers() {
  $('#score').textContent = grouped(game.score);
  showMultiplier();
  showPlanks();
  showProof();
  const way = $('#sign .way');
  if (way) way.innerHTML = dots(game.need, game.across);
  const crossed = game.big?.across;
  $('#steps').textContent = crossed ? T.across(crossed) : '';
}

let shownMultiplier = 1;
function showMultiplier() {
  const label = $('#mult');
  const now = multiplier();
  label.textContent = leftToRight(`×${now}`);
  label.hidden = now < 2 || game.mode !== 'wave';
  if (now > shownMultiplier) playAgain(label, 'up');
  if (now < shownMultiplier) label.classList.remove('up');
  shownMultiplier = now;
}

function showPlanks() {
  const look = (plank, i) => {
    if (plank) return 'gone';
    return game.cracks[i] ? 'crack' : '';
  };
  $('#planks').innerHTML = game.planks.map((plank, i) => `<i class="${look(plank, i)}"></i>`).join('');
  $('#planks').setAttribute('aria-label', T.planks(planksLeft(), PLANKS));
}

function showProof() {
  const button = $('#prove');
  const ready = game.proofParts >= PROOF.parts && !game.proved;
  button.classList.toggle('full', ready);
  button.classList.toggle('done', game.proved);
  button.setAttribute('aria-disabled', !ready);
  let label = T.prove.notReady(game.proofParts, PROOF.parts);
  if (game.proved) label = T.prove.done;
  else if (ready) label = T.prove.ready;
  button.setAttribute('aria-label', label);
  const word = $('#prove b');
  word.textContent = game.proved ? T.prove.done : T.prove.button;
  if (ready || game.proved) shrinkToFit(word, () => word.offsetWidth <= button.offsetWidth + 10);
  $('#stamps').innerHTML = dots(PROOF.parts, game.proofParts);
}

/* ---------- the first screen ---------- */
function showFirstScreen() {
  $('#best').textContent = saved.best ? T.best(grouped(saved.best)) : '';
  $('#straight').hidden = !saved.big;
  root.classList.toggle('back', Boolean(saved.big));
  $('#title .switch').setAttribute('aria-pressed', saved.slow);
  $('#sign').innerHTML = '';
  showNumbers();
  say('');
}

// On a phone on its side long words can push the title down to the links below it
function makeRoomForTitle() {
  root.classList.remove('crowded');
  const { bottom } = $('#title').getBoundingClientRect();
  if (bottom > $('#foot').getBoundingClientRect().top) root.classList.add('crowded');
}

// The sign can have one line or three. The road begins below it, so everything is put in its place again.
function fitPage() {
  const before = [view.width, view.height, view.horizon, view.pixelRatio].join();
  const above = game.mode === 'title' ? $('#title') : $('#sign');
  layout(above.innerHTML ? above.offsetTop + above.offsetHeight : 0);
  if (game.mode === 'title' && view.low) makeRoomForTitle();
  const after = [view.width, view.height, view.horizon, view.pixelRatio].join();
  if (after !== before) game.runners.forEach(place);
}

// The scenes of the canyon look: the poster at the top of a lesson, the bridge on the overview, its planks at the end of
// a lesson, and the sign next to the quiz. The figures and mountains come from src/shared/canyon.mjs, which stands in
// the page before this part. The drawings run from left to right in every language.
const farButte = (x, width, height, ground) => butte(x, width, height, ground, 'var(--far)', 'var(--mid)');
const nearButte = (x, width, height, ground) => butte(x, width, height, ground, 'var(--mid)', 'var(--near)');

// Draws what belongs to the page you see. Only the canyon look has scenes.
function drawScenery() {
  stopWalking(); // you went somewhere else
  if (isPlain()) return;
  const lesson = currentLesson();
  if (!lesson) return drawOverview();
  drawPoster(lesson);
  drawStage(lesson);
  const quiz = $('.quiz', lesson);
  if (quiz) holdUpSign(quiz, $('.judge', quiz)?.dataset.answer ?? 'ask');
}

// ---- The poster at the top of a lesson

// Two rows of mountains. Each repeats itself after a while. A mountain is [x, width, height].
const FAR_ROW = {
  period: 1200,
  speed: 37,
  draw: farButte,
  mountains: [
    [0, 176, 150],
    [300, 240, 104],
    [640, 170, 88],
    [880, 210, 128],
  ],
};
const NEAR_ROW = {
  period: 1250,
  speed: 71,
  draw: nearButte,
  mountains: [
    [60, 96, 44],
    [420, 130, 64],
    [700, 150, 50],
    [1010, 110, 58],
  ],
};

// The canyon moves past as the course goes on, the near row faster than the far one
function mountainRow({ period, speed, draw, mountains }, lessonNumber) {
  const shift = ((lessonNumber * speed) % period) - period;
  return [-3, -2, -1, 0]
    .flatMap((n) => mountains.map(([x, width, height]) => draw(n * period + x - shift, width, height, 10)))
    .join('');
}

function drawPoster(lesson) {
  const { hour, part } = lesson.dataset;
  const rustWalksAlong = part === '3'; // the section about ordinary Rust
  const isStuck = part === '12'; // "When it doesn't work"
  const number = ids.indexOf(lesson.id);
  const rust = rustWalksAlong ? `<g transform="translate(-262 7) scale(1.75)">${walker('rs')}</g>` : '';
  const ra = isStuck ? walker('ra', 'wide', 'o') : walker('ra');
  $('.land')?.remove();
  $('header', lesson).insertAdjacentHTML(
    'afterbegin',
    `<svg class="land" viewBox="-2600 -330 2600 400" aria-hidden="true">
      <g transform="translate(-352 0)">${SKY[hour]}</g>
      ${mountainRow(FAR_ROW, number)}${mountainRow(NEAR_ROW, number)}
      <path d="M-2700 4Q-1500-12-700 2T60-2V90H-2700z" fill="var(--near)"/>
      <path d="M-2700 4Q-1500-12-700 2T60-2V6Q-320-4-700 11T-2700 13z" fill="var(--far)"/>
      ${rust}<g transform="translate(${rustWalksAlong ? -126 : -164} 8) scale(2.1)">${ra}</g>
    </svg>`,
  );
}

// ---- The bridge. Every closed goal lays one plank, and Rattle only steps on planks that are there.

const PLANK = 30; // the width of one plank with its gap
const PLANKS = ids.length;
const SPAN = PLANKS * PLANK; // the bridge goes from x = 0 to here
const RATTLE_SIZE = 1.32;

// Where Rattle stands after this many goals: on the last plank, or on one of the two cliffs
function standingPlace(goals) {
  if (goals === 0) return -40;
  if (goals === PLANKS) return SPAN + 46;
  return (goals - 0.5) * PLANK;
}

// numbers: 'all', or 'few' for the overview, where they are larger and only every fifth one fits
function drawPlank(number, goals, numbers) {
  const left = (number - 1) * PLANK;
  const isLaid = number <= goals;
  const wood = isLaid
    ? `<rect x="${left + 1.5}" width="27" height="8" rx="2.5" fill="#e8ac66"/><rect x="${left + 1.5}" y="5" width="27" height="4" rx="2" fill="#9a5c25"/>`
    : `<rect x="${left + 2.5}" y="1" width="25" height="7" rx="2.5" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`;
  const [y, size] = numbers === 'few' ? [40, 27] : [31, 17];
  const isNumbered = numbers === 'all' || number % 5 === 0;
  const label = `<text x="${left + PLANK / 2}" y="${y}" font-size="${size}" opacity="${isLaid ? 1 : 0.8}">${number}</text>`;
  return `<g class="plank">${wood}${isNumbered ? label : ''}</g>`;
}

function drawBridge(goals, numbers) {
  const gap = 5 * PLANK; // from one post to the next
  const posts = [];
  for (let x = 0; x <= SPAN; x += gap) posts.push(x);
  const rope = posts.slice(1).map((x) => `Q${x - gap / 2}-4 ${x}-25`);
  const planks = ids.map((_, i) => drawPlank(i + 1, goals, numbers));
  return `<path d="${posts.map((x) => `M${x}-2v-26`).join('')}" stroke="#6b3b14" stroke-width="5" stroke-linecap="round"/>
    <path d="M0-25${rope.join('')}" stroke="#6b3b14" stroke-width="3" fill="none"/>
    <g class="planks" text-anchor="middle" fill="#fff">${planks.join('')}</g>`;
}

const CLIFF = `<path d="M-2000 0H-5q8 1 5 12l-6 26q-7 20 0 44l-9 60q-5 40 4 80l-8 600H-2000z" fill="var(--near)"/>
  <path d="M-2000 0H-5q8 1 5 7H-2000z" fill="var(--far)"/>
  <path d="M-900 34H-20M-900 62H-38M-900 104H-18" stroke="var(--mid)" stroke-width="5" opacity=".6" stroke-linecap="round"/>`;
const OTHER_CLIFF = `<g transform="translate(${SPAN} 0) scale(-1 1)">${CLIFF}</g>`;

const drawWater = (x) => `<g transform="translate(${x} 0)">
  <path d="M0 44q60 12 120 2t150 4 130-6v26q-60 8-130 0-70-10-130 0t-140-4z" fill="var(--far)" opacity=".2"/>
  <path d="M0 96q70 14 130 2t140 6 130-8v40q-60 8-130 0-70-12-134 0t-136-6z" fill="var(--near)" opacity=".4"/></g>`;

// Every gradient and clipping path needs a name of its own in the page
let scenes = 0;
const newName = (what) => `${what}${++scenes}`;

const drawSkyGradient = (name, top, bottom) =>
  `<linearGradient id="${name}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(${top})"/><stop offset="1" stop-color="var(${bottom})"/></linearGradient>`;

// ---- The overview shows the whole bridge. It crosses the five hours at the same lessons as the course does.

const pan = $('.pan');
// Where each hour ends
const HOURS = [1, 2, 3, 4, 5].map((hour) => lessons.filter((lesson) => lesson.dataset.hour <= hour).length * PLANK);

function drawOverview() {
  const { clientWidth, clientHeight } = pan;
  if (!clientWidth) return;
  const goals = closed.size;
  const rattle = standingPlace(goals);
  const hourNow = HOURS.findIndex((end) => rattle < end || end === SPAN) + 1;
  $('.hero').dataset.hour = hourNow;

  const zoom = Math.max(clientWidth / (SPAN + 330), 0.62);
  const width = clientWidth / zoom;
  const height = clientHeight / zoom;
  const top = 112 - height;
  const fits = width > SPAN + 320;
  const left = fits ? (SPAN - width) / 2 : clamp(rattle - width * 0.4, -165, SPAN + 165 - width);
  pan.setAttribute('viewBox', `${left} ${top} ${width} ${height}`);

  // A phone shows one hour at a time, because the words stand in front of it
  const isPhone = matchMedia('(max-width: 640px)').matches;
  const hours = isPhone
    ? [
        {
          hour: hourNow,
          start: -2000,
          end: SPAN + 2000,
          from: left + 60,
          wide: width - 60,
          isFirst: true,
          isLast: true,
        },
      ]
    : HOURS.map((end, i) => {
        const isFirst = i === 0;
        const isLast = i === HOURS.length - 1;
        const from = isFirst ? 0 : HOURS[i - 1];
        return {
          hour: i + 1,
          start: isFirst ? -2000 : from,
          end: isLast ? SPAN + 2000 : end,
          from,
          wide: end - from,
          isFirst,
          isLast,
        };
      });
  const walkerOnBridge = `<g transform="translate(${rattle} 0) scale(${RATTLE_SIZE})">${walker('ra')}</g>`;
  pan.innerHTML = hours.map((part) => drawHour(part, top)).join('') + drawBridge(goals, 'few') + walkerOnBridge;
}

// One hour of the day, from x = start to end. Its mountains stand between from and from + wide.
function drawHour({ hour, start, end, from, wide, isFirst, isLast }, top) {
  const middle = from + wide / 2;
  const clip = newName('hour');
  const sky = newName('sky');
  const size = `x="${start}" width="${end - start}"`;
  return `<g data-hour="${hour}">
    <clipPath id="${clip}"><rect ${size} y="-2000" height="3000"/></clipPath>${drawSkyGradient(sky, '--s1', '--s2')}
    <g clip-path="url(#${clip})">
      <rect ${size} y="${top}" height="${4 - top}" fill="url(#${sky})"/>
      <g transform="translate(${middle - 139 - (isFirst ? 20 : 0)} 0)">${SKY[hour]}</g>
      ${farButte(middle + 20, 190, 150, 6)}${farButte(from - 70, 190, 104, 6)}
      ${nearButte(middle - 90, 110, 46, 6)}${nearButte(from + wide - 110, 150, 66, 6)}
      <rect ${size} y="-3" height="900" fill="var(--deep)"/>
      ${[-200, 200, 600].map((x) => drawWater(from + x)).join('')}${isFirst ? CLIFF : ''}${isLast ? OTHER_CLIFF : ''}
    </g></g>`;
}

// The two cards on the overview: data-cast says who stands in the picture
for (const picture of $$('[data-cast]')) {
  const cast = picture.dataset.cast.split(' ');
  const place = (i) => (i - (cast.length - 1) / 2) * 56 - 4;
  const figures = cast.map(
    (who, i) => `<g transform="translate(${place(i)} 1)">${walker(who, who === 'cc' ? 'shut' : 'open')}</g>`,
  );
  picture.setAttribute('viewBox', '-136 -86 272 104');
  picture.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  picture.innerHTML = `${farButte(-250, 190, 70, 8)}${farButte(46, 150, 56, 8)}${nearButte(-60, 90, 34, 8)}${nearButte(150, 130, 40, 8)}
    <path d="M-900 3Q-140-8 0-2t900-2v60h-1800z" fill="var(--near)"/>
    <path d="M-900 3Q-140-8 0-2t900-2v5q-760-4-900 3t-900 2z" fill="var(--far)"/>${figures.join('')}`;
}

// ---- The end of a lesson shows the part of the bridge where you are. Closing the goal turns night to dawn.

const stage = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
stage.setAttribute('class', 'stage');
stage.setAttribute('aria-hidden', 'true');

// The same stars every night, and none behind the words
const NIGHT_STARS = Array.from({ length: 30 }, (_, i) => {
  const scattered = (seed) => Math.abs(Math.sin((i + 1) * seed) * 43758.5453) % 1; // looks random, but never changes
  const x = (scattered(12.9898) * 1900).toFixed(1);
  const y = (-40 - scattered(78.233) * 115).toFixed(1);
  const radius = (0.8 + scattered(39.425) ** 3 * 1.4).toFixed(2);
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="#fff" opacity=".8"/>`;
}).join('');

const STAGE_MOUNTAINS = [-1, 0, 1, 2, 3]
  .map((n) => n * 620)
  .map((x) => farButte(x + 40, 230, 118, 6) + farButte(x + 330, 170, 78, 6) + nearButte(x + 250, 110, 44, 6))
  .join('');

function drawStage(lesson, isDay = closed.has(lesson.id)) {
  const goals = closed.size;
  const dusk = newName('dusk');
  stopWalking();
  stage.dataset.hour = isDay ? 5 : 4;
  stage.innerHTML = `${drawSkyGradient(dusk, '--dusk1', '--dusk2')}
    <g class="sky"><rect x="-10" y="-190" width="4000" height="195" fill="url(#${dusk})"/>
      <g class="stars">${NIGHT_STARS}</g><g class="sun"></g></g>
    <g class="behind">${STAGE_MOUNTAINS}</g>
    <rect x="-2000" y="-3" width="6000" height="900" fill="var(--deep)"/>
    ${[0, 400, 800, 1200, 1600].map(drawWater).join('')}${CLIFF}${OTHER_CLIFF}${drawBridge(goals, 'all')}
    <g class="actor" transform="translate(${standingPlace(goals)} 0) scale(${RATTLE_SIZE})">${walker('ra')}</g>`;
  const footer = $('footer', lesson);
  if (stage.parentNode !== footer) footer.append(stage);
  lookAt(standingPlace(goals));
}

// Points the view of the stage at x. What is far away moves less.
function lookAt(x) {
  const { clientWidth, clientHeight } = stage;
  if (!clientWidth) return;
  const zoom = clientWidth < 640 ? 1 : 1.2;
  const width = clientWidth / zoom;
  const height = clientHeight / zoom;
  const left = clamp(x - width * 0.36, -190, SPAN + 190 - width);
  stage.setAttribute('viewBox', `${left} ${66 - height} ${width} ${height}`);
  $('.sky', stage).setAttribute('transform', `translate(${left} 0)`);
  $('.behind', stage).setAttribute('transform', `translate(${left * 0.6} 0)`);
  $('.sun', stage).innerHTML = rays(width * 0.74, 0);
}

// ---- One more goal is closed: the plank drops in, Rattle walks onto it, the sun comes up

let walkFrame = 0;
let goOnTimer = 0;
const stayOnThisPage = () => clearTimeout(goOnTimer);
function stopWalking() {
  cancelAnimationFrame(walkFrame);
  stayOnThisPage();
}

const DROP = 0.32; // all times are in seconds
const WALK_START = 0.4;

function walkOneStep(lesson, goOn) {
  const from = standingPlace(closed.size - 1);
  const to = standingPlace(closed.size);
  const walkTime = closed.size === PLANKS ? 1.1 : 0.55; // the last step, onto the cliff, is longer
  const walkEnd = WALK_START + walkTime;
  const end = walkEnd + 0.75;
  drawStage(lesson, false); // at night first, so that the dawn can come up
  stage.dataset.hour = 5;
  const plank = $$('.plank', stage)[closed.size - 1];
  const actor = $('.actor', stage);
  const start = performance.now();

  const drawNext = (now) => {
    const time = Math.max(0, (now - start) / 1000);
    const walked = clamp((time - WALK_START) / walkTime);
    const x = from + (to - from) * walked;
    const isRattling = time > walkEnd && time < end;
    plank.setAttribute('transform', `translate(0 ${plankHeight(time)})`);
    actor.setAttribute('transform', `translate(${x} 0) scale(${RATTLE_SIZE})`);
    moveLegs(actor, time * 12, walked > 0 && walked < 1 ? 9 : 0);
    $('.tail', actor).setAttribute('transform', `rotate(${isRattling ? Math.sin(time * 70) * 9 : 0} -14 -15)`);
    lookAt(x);
    if (time < end) walkFrame = requestAnimationFrame(drawNext);
  };
  walkFrame = requestAnimationFrame(drawNext);
  goOnTimer = setTimeout(goOn, end * 1000 + 250);
}

// The plank falls faster and faster, and then bounces a little
function plankHeight(time) {
  if (time < DROP) return -90 * (1 - (time / DROP) ** 2);
  const since = time - DROP;
  return -7 * Math.abs(Math.sin(since * 14)) * Math.exp(-7 * since);
}

// phase: how far the legs have swung. stride: how long the steps are, 0 to stand still
function moveLegs(actor, phase, stride) {
  const feet = $$('.ft', actor);
  $$('.leg', actor).forEach((leg, i) => {
    const hip = i ? 6 : -5;
    const swing = phase + i * Math.PI;
    const foot = hip + stride * Math.sin(swing);
    const lift = -Math.max(0, Math.cos(swing)) * stride * 0.55;
    leg.setAttribute('d', `M${hip}-13Q${hip + 3} ${-8 + lift * 0.6} ${foot} ${lift - 3}`);
    feet[i].setAttribute('cx', foot + 2);
    feet[i].setAttribute('cy', lift - 2);
  });
  $('.bod', actor).setAttribute('transform', `translate(0 ${-Math.abs(Math.sin(phase)) * stride * 0.18})`);
}

new ResizeObserver(() => {
  if (stage.isConnected) lookAt(standingPlace(closed.size));
}).observe(stage);
new ResizeObserver(drawOverview).observe(pan);

// ---- Rattle holds up a sign next to the quiz

const SIGNS = {
  ask: { turn: '', fill: '#fff', ink: '#2b1038', corner: 24, mouth: 'smile' },
  yes: { turn: 'rotate(5deg)', fill: '#fff', ink: '#2b1038', corner: 24, mouth: 'smile' },
  no: { turn: 'rotate(-7deg)', fill: '#c4145f', ink: '#fff', corner: 9, mouth: 'flat' },
};
const SIGN_LETTERS = 30; // their size, if the word is short enough

// answer: 'ask', 'yes' or 'no'
function holdUpSign(quiz, answer) {
  if (!$('.judge', quiz)) {
    $('.q', quiz).insertAdjacentHTML(
      'beforeend',
      `<svg class="judge" viewBox="-44 -122 88 124" aria-hidden="true">
        <g class="sign"><path d="M0-40v-32" stroke="#6b3b14" stroke-width="6"/>
          <rect x="-32" y="-120" width="64" height="48" stroke="#2b1038" stroke-width="4"/>
          <text y="-85" text-anchor="middle"></text></g>${walker('ra')}</svg>`,
    );
  }
  const { turn, fill, ink, corner, mouth } = SIGNS[answer];
  const judge = $('.judge', quiz);
  const board = $('.sign rect', judge);
  const word = $('.sign text', judge);
  judge.dataset.answer = answer;
  $('.sign', judge).style.transform = turn;
  board.setAttribute('rx', corner);
  board.setAttribute('fill', fill);
  word.setAttribute('fill', ink);
  word.textContent = T.sign[answer];
  word.setAttribute('font-size', SIGN_LETTERS);
  const width = word.getComputedTextLength();
  if (width > 56) word.setAttribute('font-size', (SIGN_LETTERS * 56) / width); // a long word gets smaller letters
  $('.w', judge).dataset.m = mouth;
}

$('.brand').insertAdjacentHTML('afterbegin', `<svg viewBox="-37 -66 70 68" aria-hidden="true">${walker('ra')}</svg>`);

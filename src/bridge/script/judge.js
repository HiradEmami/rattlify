// The cactus contest: which one is bigger, 3 or 7? Two answers in the code were swapped, and five judges look at it.
const cacti = $('#cacti');

const LEFT_ARM = '<path d="M-4-96h-44q-22 0-22-24v-34" stroke="#12805a" stroke-width="30"/>';
const RIGHT_ARM = '<path d="M4-120h42q22 0 22-24v-22" stroke="#0c6244" stroke-width="30"/>';
const cactus = (x, height, number, arms) => `<g transform="translate(${x} 300)"><g class="cac">
  <ellipse cy="4" rx="74" ry="9" fill="#b0600f" opacity=".5"/>
  <g stroke-linecap="round" fill="none">
    ${arms}
    <path d="M0 0V${-height}" stroke="#12805a" stroke-width="54"/>
    <path d="M14 0V${-height}" stroke="#0c6244" stroke-width="26"/>
    <path d="M-12-6V${-height}M4-6V${-height}M19-6V${-height}" stroke="#5fc493" stroke-width="3" stroke-dasharray="1 13"/>
  </g>
  <rect x="-29" y="-62" width="58" height="46" rx="9" fill="#fff"/>
  <text y="-26" text-anchor="middle" font-family="var(--head)" font-size="40" fill="#2b1038">${number}</text>
</g></g>`;

// The sand is a dune on wide screens, and a flat strip from edge to edge on phones
const SAND = `<g class="dune">
    <path d="M-40 330C20 306 70 294 150 295S330 284 430 292 520 316 566 330z" fill="#ffc633"/>
    <path d="M-40 330C70 312 170 310 270 315S450 306 566 330z" fill="#e79a2b"/>
  </g>
  <g class="slab">
    <path d="M-700 330v-30q360 8 680-4 130-18 270-6t290-8 660 10v38z" fill="#ffc633"/>
    <path d="M-700 330v-14q360 4 680-6 150-12 290 0t270-6 660 8v18z" fill="#e79a2b"/>
  </g>`;
// The invisible circle makes it easier to hit
const CROWN = `<g id="crown">
    <circle cy="-24" r="66" fill="#fff" opacity="0"/>
    <path d="M-38 0-46-42l24 18L0-54l22 30 24-18L38 0z" fill="#ffe14d" stroke="#2b1038" stroke-width="5" stroke-linejoin="round"/>
    <path d="M6-46 22-24l24-18L38 0H12z" fill="#f0a800"/>
    <circle cy="-13" r="6" fill="#c4145f"/>
    <circle cx="-21" cy="-11" r="4.5" fill="#2160e8"/>
    <circle cx="21" cy="-11" r="4.5" fill="#2160e8"/>
  </g>`;
cacti.innerHTML = `<circle cx="262" cy="120" r="96" fill="#fff" opacity=".45"/>
  ${SAND}
  ${cactus(130, 78, 3, '')}
  ${cactus(372, 196, 7, LEFT_ARM + RIGHT_ARM)}
  ${CROWN}`;
const crown = $('#crown');

// The longer of the two verdicts also lies there invisibly, so that the page keeps its height
$('#judge .ghost').textContent = T.judge.wrongVerdict;

const keyword = (word) => `<span class="ck">${word}</span>`;
const inBraces = (answer) => `<span class="cp">{</span> <mark>${answer}</mark> <span class="cp">}</span>`;

function judgeCard({ key, name }, i, wrong) {
  const refuses = wrong && key === 'ra';
  const answer = refuses ? T.judge.no : wrong ? 3 : 7;
  const [corner, colour, ink] = refuses ? [9, '#c4145f', '#fff'] : [24, '#fff', '#2b1038'];
  return `<div class="jd" style="--i:${i}"><svg class="${key}" viewBox="-44 -122 88 126" role="img" aria-label="${T.judge.sign(name, answer)}">
    <g class="sign">
      <path d="M0-40v-32" stroke="#6b3b14" stroke-width="6"/>
      <rect x="-29" y="-120" width="58" height="48" rx="${corner}" fill="${colour}" stroke="#2b1038" stroke-width="4"/>
      <text y="-84" text-anchor="middle" font-family="var(--head)" font-size="32" fill="${ink}">${answer}</text>
    </g>
    ${walker(key, usualEye(key), refuses ? 'flat' : 'smile')}
  </svg>${name}</div>`;
}

// wrong: the code with the mistake, or the corrected one
function holdContest(wrong) {
  $('#judge').classList.toggle('fixed', !wrong);
  pressed($('#bug'), wrong);
  pressed($('#fix'), !wrong);
  const [first, second] = wrong ? ['x', 'y'] : ['y', 'x'];
  $('#line').innerHTML = `${keyword('if')} x &lt; y ${inBraces(first)} ${keyword('else')} ${inBraces(second)}`;
  crown.style.transform = wrong ? 'translate(130px,188px) rotate(-6deg)' : 'translate(372px,72px) rotate(5deg)';

  const panel = $('#panel');
  panel.innerHTML = LANGUAGES.map((language, i) => judgeCard(language, i, wrong)).join('');
  $$('.sign text', panel).forEach((text) => fitText(text, 50));
  watchWalkers(panel);
  $('#verdict').textContent = wrong ? T.judge.wrongVerdict : T.judge.rightVerdict;
}
$('#bug').onclick = () => holdContest(true);
$('#fix').onclick = () => holdContest(false);
holdContest(true);

// ---------- the crown can be dragged to the other cactus, and the code changes with it ----------

const bothCacti = $$('.cac', cacti);
const overSmall = (x) => x < 251;
// The cactus under the crown ducks a little
const bendCactus = (x) =>
  bothCacti.forEach((one, i) => one.classList.toggle('near', x !== null && (i === 0) === overSmall(x)));
const inDrawing = (event) => new DOMPoint(event.clientX, event.clientY).matrixTransform(cacti.getScreenCTM().inverse());

let carried = null; // the crown in somebody's hand: where it is, where it was taken, how far it swings

// Otherwise the page would scroll along
crown.addEventListener('touchstart', (event) => event.preventDefault(), { passive: false });
crown.addEventListener('pointerdown', (event) => {
  if (!isMainPointer(event)) return;
  noteTouch(event);
  const hand = inDrawing(event);
  const { e: x, f: y } = new DOMMatrix(getComputedStyle(crown).transform);
  carried = { pointer: event.pointerId, handX: x - hand.x, handY: y - hand.y, x, lean: 0 };
  crown.classList.add('held');
  crown.setPointerCapture(event.pointerId);
  vibrate(8);
  bendCactus(x);
});
crown.addEventListener('pointermove', (event) => {
  if (!carried || event.pointerId !== carried.pointer) return;
  const hand = inDrawing(event);
  const x = clamp(hand.x + carried.handX, 40, 480);
  const y = clamp(hand.y + carried.handY, 30, 290);
  carried.lean = clamp(carried.lean * 0.8 + (x - carried.x) * 1.6, -26, 26);
  if (overSmall(x) !== overSmall(carried.x)) vibrate(8);
  carried.x = x;
  crown.style.transform = `translate(${x}px,${y}px) rotate(${carried.lean}deg) scale(1.08)`;
  bendCactus(x);
});
function dropCrown(event) {
  if (!carried || event.pointerId !== carried.pointer) return;
  const { x } = carried;
  carried = null;
  crown.classList.remove('held');
  bendCactus(null);
  vibrate(18);
  crown.getBoundingClientRect(); // the browser has to see it where it is now, then it glides from there
  holdContest(overSmall(x));
}
crown.addEventListener('pointerup', dropCrown);
crown.addEventListener('pointercancel', dropCrown);
bothCacti.forEach((one, i) => one.addEventListener('click', () => holdContest(i === 0)));

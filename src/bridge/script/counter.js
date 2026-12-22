// The toll counters: five booths with little wheels of numbers, and one more walker wants to come in.
const SMALL = { before: '255', after: { ts: ['256'], py: ['256'], rs: ['255', '000'], c: ['000'], ra: ['255'] } };
// 2 to the power of 53: from here on TypeScript's numbers can't count in steps of one
const SAME = '9007199254740992';
const NEXT = '9007199254740993';
const BIG = { before: SAME, after: { ts: [SAME], py: [NEXT], rs: [NEXT], c: [NEXT], ra: [NEXT] } };

const booths = $('#booths');
const addButton = $('#add');
const sizeButton = $('#huge');
let withBig = false;
let everyoneIn = false;
let nextTry = 0;

const counts = () => (withBig ? BIG : SMALL);
const outcomes = (big) => (big ? T.counter.withBig : T.counter.withSmall);

// ---------- the wheels ----------

const rollTo = (digit) => `translateY(calc(var(--h)*-${digit}))`;
const WHEEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => `<b>${digit}</b>`).join('');
const wheel = (digit) =>
  `<span class="dg" aria-hidden="true"><i style="transform:${rollTo(digit)}">${WHEEL}</i></span>`;
const wheels = (number, size = '') =>
  `<div class="odo ${size}" role="img" aria-label="${number}">${[...number].map(wheel).join('')}</div>`;

function roll(box, number) {
  box.setAttribute('aria-label', number);
  $$('i', box).forEach((strip, i) => {
    strip.style.transform = rollTo(number[i]);
  });
}

// ---------- the booths ----------

// Rust's small counter does one thing in its test version and another in its finished version, so it has two
const twoCounters = (number) => {
  const line = (label) => `<div><span>${label}</span>${wheels(number, 'small')}</div>`;
  return `<div class="two">${line(T.counter.testVersion)}${line(T.counter.finishedVersion)}</div>`;
};

// Three texts lie on top of each other: before, after, and an invisible one from the other size of counter.
// So the page keeps its height when you change the size. The invisible one begins with a capital letter: that is
// a little wider, so there is always room enough.
const capital = (text) => text[0].toUpperCase() + text.slice(1);
function booth({ key, name }) {
  const { before, after } = counts();
  const { result, why } = outcomes(withBig)[key];
  const other = outcomes(!withBig)[key];
  const refuses = key === 'ra' && !withBig;
  return `<div class="booth ${key}" data-k="${key}">
    ${portrait(key)}
    <div class="box">
      ${after[key].length > 1 ? twoCounters(before) : wheels(before, withBig ? 'long' : '')}
      ${refuses ? `<span class="lock">${T.counter.prove}</span>` : ''}
    </div>
    <p>
      <span class="now"><b>${name}</b>${T.counter.waiting}</span>
      <span class="then"><b>${T.counter.named(name, result)}</b>${why}</span>
      <span class="ghost" aria-hidden="true"><b>${T.counter.named(name, capital(other.result))}</b>${other.why}</span>
    </p>
  </div>`;
}

function showBooths() {
  everyoneIn = false;
  $('#countsay').textContent = '';
  addButton.textContent = T.counter.add;
  booths.innerHTML = LANGUAGES.map(booth).join('');
  watchWalkers(booths);
}

// One more walker at one booth
function letOneIn(element) {
  if (element.classList.contains('went')) return;
  element.classList.add('went');
  const language = element.dataset.k;
  $$('.odo', element).forEach((box, i) => roll(box, counts().after[language][i]));
  $('.lock', element)?.classList.add('on');

  const face = $('.w', element);
  face.dataset.eye = usualEye(language);
  face.dataset.m = 'smile';
  if (!withBig && language === 'rs') {
    face.dataset.eye = 'wide';
    face.dataset.m = 'o';
  }
  if (!withBig && language === 'ra') face.dataset.m = 'flat';

  if ($$('.booth', booths).every((one) => one.classList.contains('went'))) {
    everyoneIn = true;
    addButton.textContent = T.counter.again;
  }
}

// One more walker at every booth, or everything from the beginning
function addOne() {
  clearTimeout(nextTry);
  if (everyoneIn) {
    showBooths();
    addSoon(500);
    return;
  }
  $$('.booth', booths).forEach(letOneIn);
  const results = outcomes(withBig);
  $('#countsay').textContent = LANGUAGES.map(({ key, name }) => T.counter.spoken(name, results[key].result)).join(' ');
}
function addSoon(ms) {
  clearTimeout(nextTry);
  nextTry = setTimeout(addOne, still ? 0 : ms);
}

addButton.onclick = addOne;
booths.addEventListener('click', addOne);
sizeButton.onclick = () => {
  withBig = !withBig;
  $('#count').classList.toggle('fixed', withBig);
  sizeButton.textContent = withBig ? T.counter.trySmall : T.counter.tryBig;
  showBooths();
  addSoon(600);
};

showBooths();

// The first time, each booth lets its walker in when you can see it. On phones the buttons cover the lowest 84 pixels.
const boothInView = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      boothInView.unobserve(target);
      setTimeout(() => target.isConnected && letOneIn(target), still ? 0 : 650);
    }
  },
  { threshold: 0.9, rootMargin: small.matches ? '0px 0px -84px' : '0px' },
);
$$('.booth', booths).forEach((element) => boothInView.observe(element));

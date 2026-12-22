// The cards between the waves. Each one is a function that gives back its text and its row of buttons, as HTML.
// What a button does stands in ACTIONS in main.js, under the name in data-act.

/* ---------- pieces of cards ---------- */
const firstButton = (action, text) =>
  `<button type="button" data-act="${action}" class="button first">${text}</button>`;
const plainButton = (action, text) => `<button type="button" data-act="${action}" class="plain">${text}</button>`;
const switchButton = (action, text, on) =>
  `<button type="button" data-act="${action}" class="plain switch" aria-pressed="${on}">${text}</button>`;
// Not every browser lets a page write into the clipboard
const copyButton = () => (navigator.clipboard ? plainButton('copy', T.copy.button) : '');

// The number as it stands on a runner
const numberHtml = (label) => `<b class="bib">${label.map(escapeHtml).join('<br>')}</b>`;

// The signs ≤ ≢ ≡ × in a font that has them, and 7 % 2 stays together in one line
function explainHtml(rule) {
  return withFormulas(rule.explain)
    .replace(/(\d) % (\d+)/g, '$1\u00a0%\u00a0$2')
    .replace(/[≢≡≤×]/g, '<span class="sym">$&</span>');
}

// Two numbers with their names: sums([['Score', 1250], …])
function sumsHtml(sums) {
  const parts = sums.map(([name, number]) => `<div><dt>${name}</dt><dd>${grouped(number)}</dd></div>`);
  return `<dl class="sum">${parts.join('')}</dl>`;
}

// A large stamp instead of a title: it builds, or it doesn't
const stampHtml = (text, className) => `<p class="${className}" role="heading" aria-level="2">${text}</p>`;

/* ---------- the cards ---------- */
const CARDS = {
  // Before a wave: the new rule
  sign() {
    const { rule } = game;
    const words = T.cards.sign;
    const [good, bad] = rule.samples.map((values) => numberHtml(rule.label(values)));
    const showKeys = game.withKeys && !game.wave && !game.round;
    return {
      text: [
        `<p class="over">${words.over}</p>`,
        `<h2>${rule.title}</h2>`,
        signCode(rule),
        rule.places ? boxesHtml(rule.places) : '',
        '<ul class="samples">',
        `<li class="yes">${good}<span>${words.mayCross}</span></li>`,
        `<li class="no">${bad}<span>${words.tapIt}</span></li>`,
        '</ul>',
        `<p>${explainHtml(rule)}</p>`,
        showKeys ? `<p class="keys on">${withFormulas(words.keys)}</p>` : '',
      ],
      buttons: [firstButton('go', words.go)],
    };
  },

  // Before the big stampede
  big() {
    const words = T.cards.big;
    return {
      text: [
        `<p class="over">${T.cards.sign.over}</p>`,
        `<h2>${game.rule.title}</h2>`,
        signCode(game.rule),
        `<p>${words.ready}</p>`,
      ],
      buttons: [firstButton('startBig', words.start)],
    };
  },

  // In the middle of it: the program without an if …
  fail() {
    const words = T.cards.fail;
    return {
      text: [stampHtml(words.stamp, 'stamped no'), UNCHECKED_CODE, `<p>${words.why}</p>`],
      buttons: [firstButton('check', words.check)],
    };
  },

  // … and with it
  builds() {
    const words = T.cards.builds;
    return {
      text: [stampHtml(words.stamp, 'stamped'), CHECKED_CODE, `<p>${words.why}</p>`],
      buttons: [firstButton('openRoad', words.open)],
    };
  },

  // After the big stampede
  end() {
    const words = T.cards.end;
    return {
      text: [
        `<h2>${words.title}</h2>`,
        `<p>${howWavesWent()}</p>`,
        `<p>${words.proof(howBigWent())}</p>`,
        sumsHtml([
          [T.cards.score, game.score],
          [words.inARow, game.longestCombo],
        ]),
      ],
      buttons: [
        firstButton('keepGoing', words.keepGoing),
        `<a class="button" href="${LINKS.learn}">${words.learn}</a>`,
        copyButton(),
      ],
    };
  },

  // Endless rounds: two signs to choose from
  pick() {
    const words = T.cards.pick;
    game.offers = offerSigns(game.round);
    const signs = game.offers.map((offer, i) => {
      const rule = makeRule(...offer.rule);
      const points = offer.double ? words.double : words.normal;
      return `<button type="button" data-act="pick${i}"><b>${rule.title}</b>${signCode(rule)}<span>${points}</span></button>`;
    });
    return {
      text: [
        `<p class="over">${words.over(game.round)}</p>`,
        `<h2>${words.title}</h2>`,
        game.round === 1 ? `<p>${words.faster}</p>` : '',
        `<div class="signs">${signs.join('')}</div>`,
      ],
      buttons: [plainButton('title', words.stop)],
    };
  },

  lost() {
    const words = T.cards.lost;
    const { label, why, wrongTap } = game.lostBy;
    const sentence = withFormulas(wrongTap ? words.tappedGoodOne(why) : why);
    const because = `<p class="because">${numberHtml(label)}<span>${sentence}</span></p>`;
    if (!game.round) {
      return {
        text: [`<h2>${words.title}</h2>`, because],
        buttons: [firstButton('again', words.again(game.wave + 1)), plainButton('title', words.back)],
      };
    }
    const missing = Math.max(1, saved.best - game.score + 1);
    const reached = game.newBest ? words.newBest(game.round) : words.notBest(game.round, missing, grouped(missing));
    return {
      text: [
        `<h2>${words.title}</h2>`,
        because,
        `<p>${reached}</p>`,
        sumsHtml([
          [T.cards.score, game.score],
          [T.cards.bestScore, saved.best],
        ]),
      ],
      buttons: [firstButton('again', words.playAgain), copyButton(), plainButton('title', words.back)],
    };
  },

  pause() {
    const words = T.cards.pause;
    const keysClass = game.withKeys ? 'keys on' : 'keys';
    return {
      text: [
        `<h2>${words.title}</h2>`,
        `<p>${words.rules}</p>`,
        `<p>${words.proof}</p>`,
        `<p class="${keysClass}">${withFormulas(words.keys)}</p>`,
      ],
      buttons: [
        firstButton('goOn', words.goOn),
        switchButton('mute', T.sound, !saved.mute),
        switchButton('slow', T.slower, saved.slow),
        plainButton('title', words.stop),
      ],
    };
  },
};

function howWavesWent() {
  const words = T.cards.end;
  const { watched, missed, wrongTaps } = game;
  if (missed) return words.missed(watched, missed);
  if (wrongTaps) return words.stopped(watched, wrongTaps);
  return words.perfect(watched);
}

function howBigWent() {
  const words = T.cards.end;
  const caught = game.big?.caught ?? 0;
  if (caught === 0) return words.caughtNone;
  if (caught === BIG_BAD) return words.caughtAll;
  return words.caughtSome(caught, BIG_BAD - caught);
}

/* ---------- opening and closing ---------- */
let openedAt = -Infinity; // when a card was opened and closed the last time, by the clock of the browser
let closedAt = -Infinity;
let modeBehindPause = '';

function openCard(name) {
  if (name === 'pause') {
    modeBehindPause = game.mode;
  } else {
    game.card = name;
    if (name === 'sign') rememberRule(game.rule.kind);
    $('#say').hidden = true;
    delete root.dataset.ask;
  }

  const { text, buttons } = CARDS[name]();
  const card = $('#card');
  card.innerHTML = `<div class="sheet ${name}">${text.join('')}<div class="row">${buttons.join('')}</div></div>`;
  card.hidden = false;
  card.scrollTop = 0;
  setMode(name === 'pause' ? 'pause' : 'card');
  openedAt = performance.now();
  describeCard(card);
  showNumbers();
}

// Screen readers read the title and the first paragraph. Who plays with the keys finds the first button in focus.
function describeCard(card) {
  const title = $('#card h2,#card .stamped');
  title.tabIndex = -1;
  title.id = 'card-name';
  const paragraph = $('#card .sheet>p:not(.over,.stamped,.keys)');
  if (paragraph) {
    paragraph.id = 'card-text';
    card.setAttribute('aria-describedby', 'card-text');
  } else {
    card.removeAttribute('aria-describedby');
  }
  const first = game.withKeys ? $('#card button') : title;
  first.focus({ preventScroll: true });
}

function closeCard() {
  const card = $('#card');
  if (!card.hidden) closedAt = performance.now();
  card.hidden = true;
  card.innerHTML = '';
  if (document.activeElement !== document.body) document.activeElement?.blur();
}

// A kind of rule is explained only once
function rememberRule(kind) {
  if (saved.knows.includes(kind)) return;
  saved.knows.push(kind);
  keep();
}

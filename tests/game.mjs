// parts: hands keys rules proof finale odd sizes speed
// Tests the game Stampede! with real clicks, fingers and keys, in every size of screen.
// node tests/game.mjs runs all parts, and that takes some minutes. Only some of them: node tests/game.mjs hands finale
// Does a translation fit in all sizes? node tests/game.mjs sizes fr
// They need the whole site: npm run build. Whole games are played by game-bots.mjs, and the rules are checked by game-rules.mjs.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE, languages, speaks } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';
import { playerFor } from './lib/game-player.mjs';
import { sizes } from './lib/game-sizes.mjs';

/* ---------- clicks, fingers and questions ---------- */
function fingersFor({ cdp, run, wait }) {
  const click = async ([x, y]) => {
    for (const type of ['mousePressed', 'mouseReleased']) {
      await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    }
  };
  const fingers = (type, points) =>
    cdp('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
  const middleOf = (selector) =>
    run(`(() => {
      const element = document.querySelector(${JSON.stringify(selector)});
      element.scrollIntoView({ block: 'nearest' });
      const { x, y, width, height } = element.getBoundingClientRect();
      return [x + width / 2, y + height / 2];
    })()`);
  // A button doesn't listen right after a card has opened or closed, see isTooSoon() in main.js
  const press = async (selector) => {
    const isReady = 'performance.now() - Math.max(openedAt, closedAt) > 430';
    for (let i = 0; i < 100 && !(await run(isReady)); i++) await wait(60);
    await click(await middleOf(selector));
  };
  const mode = () => run('document.documentElement.dataset.mode');
  const textOf = (selector) => run(`document.querySelector(${JSON.stringify(selector)})?.textContent`);
  return { click, fingers, middleOf, press, mode, textOf };
}

// Where a click hits the belly of the first running runner that passes the test
const bellyOf = (test) => `(() => {
  const runner = game.runners.find((one) => isRunning(one) && (${test})(one));
  return runner && [runner.x, runner.y - 27 * view.unit * runner.size * runner.scale];
})()`;

/* ---------- hands: the real clock, a real mouse and fingers ---------- */
async function hands(t) {
  const { is, inPage, until, press, click, mode, textOf, wait, run, cdp } = t;
  const key = (name) => pressKey(t, name);

  await t.openGame();
  is('the page opens with the title', (await mode()) === 'title');
  is('a game plays itself behind it', await until(() => game.runners.length > 2));

  await press('[data-act=play]');
  is('Play shows the first sign', (await mode()) === 'card' && (await textOf('#card h2')) === 'Smaller than 10');
  is('the sound is on after Play', await inPage(() => audio?.state === 'running'));
  await press('[data-act=go]');
  is('Go starts the wave', (await mode()) === 'wave');

  // The lesson: 42 waits for a tap, and 3 may cross
  is('42 comes first and waits', await until(() => game.pupil?.stopped && game.pupil.values[0] === 42));
  await wait(1200);
  is('it goes on waiting', await inPage(() => game.pupil.stopped && planksLeft() === 5 && /Tap it/.test(bubble())));
  await click(await run(bellyOf('(one) => one.stopped')));
  is('a click sends 42 away', await until(() => game.caught === 1 && game.score >= 10));
  is('3 comes', await until(() => game.runners.some((one) => one.values[0] === 3 && one.progress > 0.25)));
  await click(await run(bellyOf('(one) => one.values[0] === 3')));
  const isSpared = await inPage(() => {
    const runs = game.runners.some((one) => one.values[0] === 3 && isRunning(one));
    return runs && planksLeft() === 5 && !game.cracks.some(Boolean) && /let 3 cross/.test(bubble());
  });
  is('a click on 3 does no harm', isSpared, await textOf('#say'));
  is('3 crosses', await until(() => game.across === 1));
  is('the lesson ends', await until(() => !game.scene));
  is('the browser remembers the lesson', await inPage(() => readSaved().taught && readSaved().knows.includes('small')));
  is('more runners come', await until(() => game.runners.filter(isRunning).length > 1));

  // Pause, and its two switches
  await press('#pause');
  is('the pause button pauses', (await mode()) === 'pause');
  const before = await inPage(() => game.clock);
  await wait(400);
  is('the clock stands still', (await inPage(() => game.clock)) === before);
  await press('#card [data-act=slow]');
  const isSlower = await inPage(
    () => readSaved().slow && $('#card [data-act=slow]').getAttribute('aria-pressed') === 'true',
  );
  is('“Slower runners” is remembered', isSlower);
  await press('#card [data-act=slow]');
  await press('[data-act=goOn]');
  is('the game goes on', (await mode()) === 'wave');

  // Sound
  await press('#mute');
  const isMuted = await inPage(
    () => readSaved().mute && $('#mute').getAttribute('aria-pressed') === 'false' && isQuiet(),
  );
  is('the sound can be switched off', isMuted);
  await press('#mute');
  is('and on again', await inPage(() => !isQuiet()));

  // Keys for the pause
  await key('p');
  is('P pauses', (await mode()) === 'pause');
  await key('p');
  is('P goes on', (await mode()) === 'wave');
  await key('Escape');
  is('Escape pauses', (await mode()) === 'pause');
  const held = { key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, autoRepeat: true };
  await cdp('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...held });
  is('a key that is held down does nothing more', (await mode()) === 'pause');
  await press('#card [data-act=title]');
  is('a game can be stopped', (await mode()) === 'title');

  await thumbs(t);
}

async function thumbs({ is, openGame, inPage, fingers, middleOf, run, wait, mode }) {
  await openGame();
  await inPage(() => {
    beginEmptyWave(0);
    isFrozen = false;
    for (const [x, lane] of [
      [42, -1],
      [77, 1],
      [5, 0],
    ]) {
      addRunner([x], { lane, time: 0.5, seconds: 9 });
    }
  });
  await wait(150);
  const both = [
    await run(bellyOf('(one) => one.values[0] === 42')),
    await run(bellyOf('(one) => one.values[0] === 77')),
  ];
  await fingers('touchStart', both);
  await wait(80);
  is('two thumbs make two hits', await inPage(() => game.caught === 2));
  await fingers('touchEnd', []);

  const finishProof = () => {
    game.proofParts = PROOF.parts;
    showNumbers();
  };
  await inPage(finishProof);
  await inPage(() => {
    closedAt = performance.now();
  });
  await fingers('touchStart', [await middleOf('#prove')]);
  await wait(40);
  await fingers('touchEnd', []);
  is('a finger on Ra does nothing in the moment a card closes', await inPage(() => !game.proved));
  await wait(450);
  await inPage(finishProof);
  await fingers('touchStart', [await middleOf('#prove')]);
  await wait(60);
  is('a finger on Ra proves it', await inPage(() => game.proved));
  await fingers('touchEnd', []);
  await wait(200);
  is('only once', await inPage(() => game.proofParts === 0 && game.proved && game.mode === 'wave'));

  await inPage(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  is('the game pauses when you look at another tab', (await mode()) === 'pause');
}

// lib/browser.mjs knows the usual keys, and the game needs P too
async function pressKey({ key, cdp, wait }, name) {
  if (name !== 'p') return key(name);
  const p = { key: 'p', code: 'KeyP', windowsVirtualKeyCode: 80 };
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', text: 'p', ...p });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...p });
  await wait(60);
}

/* ---------- keys: the first two waves without a mouse, with the real clock ---------- */
async function keys({ is, openGame, inPage, key, mode, wait }) {
  await openGame({ width: 1280, height: 800 });
  const stops = ['#home', '#mute'];
  if (await inPage(() => !!document.querySelector('#languages'))) stops.push('#languages summary');
  for (const selector of stops) {
    await key('Tab');
    is(`Tab reaches ${selector}`, await inPage((target) => document.activeElement.matches(target), selector));
  }
  await key('Tab');
  const focused = () => inPage(() => document.activeElement.dataset.act);
  is('Tab reaches Play', (await focused()) === 'play', await focused());
  await key('Enter');
  is('Enter plays, and the next button has the focus', (await focused()) === 'go', await focused());
  await wait(450);
  await key('Enter');
  is('Enter starts the wave', (await mode()) === 'wave');

  // What would a player with keys do now? A lane whose first runner is a bad one, the proof, or a card
  const look = () => {
    const road = game.runners
      .filter((one) => isRunning(one) && one.progress > 0.02)
      .sort((a, b) => b.progress - a.progress);
    const firstIn = (lane) => road.find((one) => Math.abs(one.lane - lane) < (one.kind === 'lazy' ? 0.3 : 0.55));
    const lane = [-1, 0, 1].find((one) => {
      const first = firstIn(one);
      return first && isBad(first) && first.progress > 0.25 && (first !== game.pupil || first.stopped);
    });
    return {
      card: game.mode === 'card',
      proof: game.proofParts >= PROOF.parts && !game.proved && !game.ending && game.toldToProve,
      // Leave the second wave's crowd for Space. Hitting every runner by hand can skip the proof prompt.
      lane: game.blocked > 0 || game.proved || game.hadGift ? undefined : lane,
    };
  };
  const pressed = { hits: 0, proofs: 0 };
  const end = Date.now() + 80000;
  while (Date.now() < end && (await inPage(() => game.wave < 2 && game.mode !== 'title'))) {
    const { card, proof, lane } = await inPage(look);
    if (card) {
      await wait(450);
      await key(' ');
    } else if (proof) {
      await key(' ');
      if (await inPage(() => game.proved)) pressed.proofs++;
    } else if (lane !== undefined) {
      await key(['ArrowLeft', 'ArrowDown', 'ArrowRight'][lane + 1]);
      pressed.hits++;
      await wait(50);
    } else {
      await wait(40);
    }
  }
  const saw = { ...pressed, ...(await inPage(() => ({ wave: game.wave, wrong: game.wrongTaps, left: planksLeft() }))) };
  is('two waves are won with keys alone', saw.wave >= 2, saw);
  is('the space bar proved it', saw.proofs === 1, saw);
  is('no wrong hits', saw.wrong === 0, saw);
}

/* ---------- rules: points, planks, the proof and everything else that a game counts ---------- */
async function rules(t) {
  await t.openGame();
  await taps(t);
  await planks(t);
  await chains(t);
  await losing(t);
  await wavesAndRounds(t);
  await firstPlank(t);
  await proofs(t);
  await fairness(t);
  await bestScore(t);
}

async function taps({ is, inPage, textOf }) {
  await inPage(() => beginEmptyWave(0));
  // Taps one runner and says what has changed
  const hit = (x, progress = 0.5) =>
    inPage(
      (x, progress) => {
        Object.assign(game, { blocked: 0, freeze: 0 });
        const runner = putRunner([x], 0, progress);
        touch(runner);
        return {
          state: runner.state,
          planks: planksLeft(),
          cracks: game.cracks.filter(Boolean).length,
          combo: game.combo,
          score: game.score,
          proof: game.proofParts,
        };
      },
      x,
      progress,
    );
  const isSame = (saw, expected) => JSON.stringify(saw) === JSON.stringify(expected);
  const right = { state: 'bowl', planks: 5, cracks: 0 };

  let saw = await hit(42, 0.2);
  is('a hit far away gives 10 points', isSame(saw, { ...right, combo: 1, score: 10, proof: 1 }), saw);
  saw = await hit(42, 0.6);
  is('half way 20', isSame(saw, { ...right, combo: 2, score: 30, proof: 2 }), saw);
  saw = await hit(42, 0.9);
  is(
    'on the yellow strip 30, and two parts of the proof',
    isSame(saw, { ...right, combo: 3, score: 60, proof: 4 }),
    saw,
  );
  await hit(42);
  saw = await hit(42);
  is('five in a row double the points', saw.combo === 5 && (await inPage(() => multiplier() === 2)), saw);

  saw = await hit(9);
  const isPunished = saw.state === 'sit' && saw.planks === 5 && saw.cracks === 1 && saw.combo === 0 && saw.proof === 3;
  is('a wrong tap: a crack, the row is over, three parts of the proof less', isPunished, saw);
  is('Ra says why', /9 is smaller than 10/.test(await textOf('#say')), await textOf('#say'));
  saw = await hit(9);
  is('one more, and the plank is gone', saw.planks === 4 && saw.cracks === 0, saw);
}

async function planks({ is, inPage, textOf }) {
  const letCross = (x, seconds) =>
    inPage(
      (x, seconds) => {
        Object.assign(game, { runners: [], freeze: 0, blocked: 0 });
        addRunner([x], { lane: 1, time: 0.99 });
        letPlay(seconds, 'sleeper');
        return { planks: planksLeft(), missed: game.missed, across: game.across, says: bubble() };
      },
      x,
      seconds,
    );
  let saw = await letCross(10, 2.2);
  const breaks = saw.planks === 3 && saw.missed === 1 && /10 isn’t smaller than 10/.test(saw.says);
  is('a bad one breaks a plank, and Ra says why', breaks, saw);
  saw = await letCross(9, 3);
  is('a good one crosses over the holes', saw.across === 1 && saw.planks === 3 && saw.missed === 1, saw);
}

async function chains({ is, inPage }) {
  let saw = await inPage(() => {
    Object.assign(game, { runners: [], freeze: 0, blocked: 0, combo: 0, proofParts: 0, caught: 0 });
    const runners = [
      putRunner([42], 0, 0.7),
      putRunner([43], 0, 0.5),
      putRunner([4], 0, 0.4),
      putRunner([44], 0, 0.3),
      putRunner([45], 1, 0.5),
    ];
    touch(runners[0]);
    letPlay(0.7, 'sleeper');
    const still = runners.filter(isRunning).map((one) => one.values[0]);
    return { still: still.join(), caught: game.caught, combo: game.combo };
  });
  is('a hit knocks over the bad ones behind it, and only those', saw.still === '4,45', saw);
  is('that makes three in a row', saw.caught === 3 && saw.combo === 3, saw);

  saw = await inPage(() => {
    Object.assign(game, { runners: [], freeze: 0, blocked: 0 });
    const good = putRunner([3], 0, 0.5);
    const bad = putRunner([42], 0, 0.47);
    tapAt((good.x + bad.x) / 2, (good.y + bad.y) / 2 - 27 * view.unit * good.size);
    return [good.state, bad.state].join();
  });
  is('between a good and a bad one the bad one gets the tap', saw === 'run,bowl', saw);
}

async function losing({ is, inPage }) {
  const saw = await inPage(() => {
    beginWave(3);
    Object.assign(game, { scoreAtStart: 700, score: 900, runners: [] });
    game.planks = game.planks.map((_, i) => (i < 4 ? { age: 2 } : null));
    addRunner([201], { lane: 0, time: 0.99 });
    letPlay(6, 'sleeper', () => game.mode === 'card');
    return { card: game.card, text: $('#card').textContent, button: $('#card button').textContent };
  });
  const isLost = saw.card === 'lost' && /201 is odd/.test(saw.text) && /wave 4/.test(saw.button);
  is('without the last plank the game is lost', isLost, saw);

  const again = await inPage(() => {
    openedAt = -Infinity;
    $('#card button').click();
    return [game.mode, game.wave, game.score, planksLeft()].join();
  });
  is('again: the same wave, the old points, a whole bridge', again === 'wave,3,700,5', again);
}

async function wavesAndRounds({ is, inPage, mode }) {
  let saw = await inPage(() => {
    beginWave(2);
    game.planks[1] = { age: 9 };
    game.planks[2] = { age: 9 };
    letPlay(90, 'perfect', () => game.mode === 'card');
    return [game.wave, planksLeft(), game.card].join();
  });
  is('after a wave Ra mends one plank', saw === '3,4,sign', saw);

  saw = await inPage(() => {
    beginWave(4);
    const before = game.places;
    letPlay(90, 'perfect', () => game.boxesFell);
    return [before, game.places, $('#sign h2').textContent, game.rule.ok([3]), game.rule.ok([2])].join();
  });
  is('boxes fall off the list, and the rule changes', saw === '5,3,Places 0 to 2,false,true', saw);

  for (const joke of ['nobody', 'everybody']) {
    saw = await inPage((joke) => {
      const { badShare } = ENDLESS[joke];
      beginRound(2, { rule: [joke], need: 9, seconds: [4, 4], rate: [2, 2], badShare, kinds: {} });
      letPlay(90, 'perfect', () => game.mode === 'card');
      return [game.card, game.round, planksLeft()].join();
    }, joke);
    is(`the joke “${joke}” comes to its end`, saw === 'pick,3,5', saw);
  }

  saw = await inPage(() => {
    clearGame();
    game.round = 2;
    game.planks[2] = { age: 9 };
    game.cracks[3] = true;
    chooseSign({ rule: ['tens'], need: 3, seconds: [3, 3], rate: [2, 2], badShare: 0.3, kinds: {} });
    game.wrongTaps++;
    letPlay(90, 'perfect', () => game.mode === 'card');
    return [planksLeft(), game.cracks[3]].join();
  });
  is('a round with a mistake mends nothing', saw === '4,true', saw);
  const signs = await inPage(() => document.querySelectorAll('#card [data-act^=pick]').length);
  is('there are two signs to choose from', signs === 2, signs);
  const isDouble = await inPage(() => {
    openedAt = -Infinity;
    $('[data-act=pick1]').click();
    return game.mode === 'wave' && game.level.double;
  });
  is('the second one counts double', isDouble);

  const sums = { rule: ['sum'], need: 5, seconds: [5, 5], rate: [1, 1], badShare: 0.4, kinds: {} };
  const isExplained = await inPage((level) => {
    saved.knows = ['small'];
    beginRound(2, level);
    const explains = /two numbers/.test($('#card-text').textContent);
    return game.card === 'sign' && game.mode === 'card' && explains && saved.knows.includes('sum');
  }, sums);
  is('a new kind of rule is explained first', isExplained);
  await inPage((level) => {
    startWave();
    chooseSign(level);
  }, sums);
  is('but only once', (await mode()) === 'wave');
}

// The very last moment: a bad one is on the bridge, and the plank hasn't broken yet
async function firstPlank({ is, inPage }) {
  const saw = await inPage(() => {
    beginEmptyWave(0);
    const runner = putRunner([42], 0, 0.995);
    letPlay(0.25, 'sleeper');
    const isOnPlank = runner.state === 'cross' && runner.progress > 1;
    tapAt(runner.x, runner.y - 27 * view.unit * runner.size);
    letPlay(1, 'sleeper');
    return { isOnPlank, planks: planksLeft(), score: game.score, missed: game.missed };
  });
  is('a bad one steps on the first plank', saw.isOnPlank, saw);
  is('and can still be stopped', saw.planks === 5 && saw.score === 50 && saw.missed === 0, saw);

  const isHidden = await inPage(() => {
    beginEmptyWave(3);
    const runner = addRunner([110], { lane: 0, time: 0.1, progress: 0.06, kind: 'umbrella' });
    touch(runner);
    return isRunning(runner) && !game.cracks.some(Boolean) && /can’t see the number/.test(bubble());
  });
  is('a number under an umbrella can’t be tapped', isHidden);
}

async function proofs({ is, inPage }) {
  let saw = await inPage(() => {
    beginEmptyWave(0);
    const bad = putRunner([42], 1, 0.995);
    const good = putRunner([5], 0, 0.5);
    letPlay(0.25, 'sleeper');
    game.proofParts = PROOF.parts;
    prove();
    touch(good);
    touch(good);
    const { state } = bad;
    return { state, planks: planksLeft(), score: game.score, cheering: good.cheering, combo: game.combo };
  });
  is('the proof also turns back the one on the first plank', saw.state === 'bowl' && saw.planks === 5, saw);
  is('after the proof a tap on a good one gives points, once', saw.score === 10 && saw.cheering && !saw.combo, saw);

  saw = await inPage(() => {
    let least = Infinity;
    for (let i = 0; i < 12; i++) {
      beginWave(1 + (i % 4));
      letPlay(9, 'good', () => game.across > 2);
      Object.assign(game, { toldToProve: true, hadGift: true, scene: null, proofParts: PROOF.parts });
      if (game.mode === 'wave' && !game.ending) prove();
      if (!game.proved) continue;
      const known = new Set(game.runners);
      let all = 0;
      let bad = 0;
      letPlay(60, 'sleeper', () => {
        for (const runner of game.runners) {
          if (known.has(runner)) continue;
          known.add(runner);
          all++;
          if (isBad(runner)) bad++;
        }
        return game.mode === 'card';
      });
      least = Math.min(least, all, bad * 2);
    }
    return least;
  });
  is('after every proof at least ten more come, and half of them are bad', saw >= 10, saw);

  saw = await inPage(() => {
    let asked = 0;
    let mostParts = 0;
    for (let i = 0; i < 30; i++) {
      saved.taught = true;
      startGame();
      startWave();
      letPlay(90, 'good', () => game.mode === 'card');
      if (game.card !== 'sign') continue;
      startWave();
      let wasAsked = false;
      letPlay(90, 'good', () => {
        wasAsked ||= game.toldToProve;
        return game.mode === 'card';
      });
      if (wasAsked || game.card === 'lost') asked++;
      mostParts = Math.max(mostParts, game.proofParts);
    }
    return { asked, mostParts };
  });
  const isRight = saw.asked >= 22 && saw.mostParts < 15;
  is('in most first games Ra asks for the proof, and wave 3 starts without a finished one', isRight, saw);

  // In how many pictures of twelve seconds Ra says that the proof is still ready
  const reminders = (hasUsedProof) =>
    inPage((hasUsedProof) => {
      beginWave(2);
      Object.assign(game, { hasUsedProof, proofParts: PROOF.parts });
      $('#say').textContent = '';
      let pictures = 0;
      letPlay(12, 'sleeper', () => {
        if (/still ready/.test(bubble())) pictures++;
        return false;
      });
      return pictures;
    }, hasUsedProof);
  saw = { never: await reminders(false), used: await reminders(true) };
  is('who has never used a proof is reminded, and nobody else', saw.never > 0 && saw.used === 0, saw);

  saw = await inPage(() => {
    beginEmptyWave(2);
    putRunner([0], 0, 0.5);
    game.proofParts = PROOF.parts;
    prove();
    return game.flyingWords.map((word) => word.text);
  });
  is(
    'one alone “turns back”',
    saw.some((text) => /^1 turns back/.test(text)),
    saw,
  );
}

// A key hits the first runner in a lane. So the lazy helper must not stand in front of somebody else.
async function fairness({ is, inPage }) {
  const saw = await inPage(() => {
    let lost = 0;
    let hasTurnedBad = false;
    const reach = (one) => (one.kind === 'lazy' && !isBad(one) ? 0.3 : 0.55);
    const firstIn = (lane) =>
      game.runners
        .filter((one) => isRunning(one) && !one.cheering && one.progress > 0.02)
        .filter((one) => Math.abs(one.lane - lane) < reach(one))
        .sort((a, b) => b.progress - a.progress)[0];
    isFrozen = true;
    for (let i = 0; i < 40; i++) {
      beginWave(4);
      game.withKeys = true;
      for (let n = 0; n < 90 * 60 && game.mode === 'wave'; n++) {
        for (const lane of [-1, 0, 1]) {
          const first = firstIn(lane);
          if (first && isBad(first) && first.progress > 0.3) pressLane(lane);
        }
        hasTurnedBad ||= game.runners.some((one) => one.kind === 'lazy' && isBad(one));
        step(1 / 60);
      }
      lost += 5 - planksLeft();
    }
    game.withKeys = false;
    return { lost, hasTurnedBad };
  });
  is('keys can stop the lazy helper when its box falls off', saw.lost === 0 && saw.hasTurnedBad, saw);
}

async function bestScore({ is, inPage }) {
  const isNew = await inPage(() => {
    saved.best = 300;
    startEndless(0);
    Object.assign(game, { round: 3, score: 1100 });
    keepBestScore();
    beginWave(0);
    Object.assign(game, { round: 3, score: 1100, bestBefore: 300 });
    loseGame(putRunner([0], 0, 0.5), '0 is 0.');
    letPlay(6, 'sleeper', () => game.mode === 'card');
    return game.card === 'lost' && /New best/.test($('#card').textContent);
  });
  is('a best score that was reached in the round before counts as new', isNew);
  const isKept = await inPage(() => {
    saved.best = 5;
    clearGame();
    Object.assign(game, { round: 3, score: 777 });
    showTitle();
    return readSaved().best === 777 && /777/.test($('#best').textContent);
  });
  is('who stops keeps the best score', isKept);
}

/* ---------- proof: after it nobody bad can cross, whatever the sign says, and nobody good is stopped ---------- */
async function proof({ is, openGame, inPage }) {
  await openGame();
  const waves = await inPage(() => {
    const signs = [
      ['small', 50],
      ['upto', 50],
      ['not', 7],
      ['even'],
      ['tens'],
      ['between', 10, 40],
      ['place', 6],
      ['sum'],
      ['order'],
      ['nobody'],
    ];
    const played = [];
    for (const rule of signs) {
      for (let i = 0; i < 12; i++) {
        const [kind] = rule;
        const drop = kind === 'place' ? { share: 0.4, places: 4 } : null;
        const kinds = { sprint: 0.2, umbrella: 0.2, hop: 0.2 };
        beginRound(2, { ...ENDLESS[kind], rule, need: 12, kinds, drop });
        letPlay(i * 0.7, 'sleeper');
        if (game.mode !== 'wave' || game.ending) continue;

        const onBridge = game.runners.filter((one) => one.state === 'cross' && isBad(one)).length;
        const before = game.missed + onBridge;
        game.proofParts = PROOF.parts;
        prove();
        let goodTurnedBack = 0;
        letPlay(120, 'sleeper', () => {
          if (game.runners.some((one) => one.state === 'leave' && !isBad(one))) goodTurnedBack++;
          return game.mode === 'card';
        });
        played.push({ kind, card: game.card, badAcross: game.missed - before, goodTurnedBack });
      }
    }
    return played;
  });
  const none = (what, isWrong) => {
    const found = waves.filter(isWrong);
    is(what, !found.length, found.slice(0, 4));
  };
  is('there are enough waves with a proof', waves.length > 80, waves.length);
  none('nobody bad crosses after the proof', (one) => one.badAcross > 0);
  none('no good one turns back', (one) => one.goodTurnedBack > 0);
  none('every wave comes to its end', (one) => one.card !== 'pick');
}

/* ---------- finale: the big stampede, from the fifth wave to the endless rounds ---------- */
async function finale(t) {
  const { is, inPage, until, press, click, mode, textOf, wait, run } = t;
  await t.openGame({ width: 1280, height: 800 });
  await inPage(() => {
    beginWave(0);
    startGame();
    while (game.card !== 'big') {
      if (game.mode === 'card' && game.card === 'lost') tryAgain();
      else if (game.mode === 'card') startWave();
      letPlay(150, 'good', () => game.mode === 'card');
    }
    isFrozen = false;
  });
  is('the big stampede comes after the fifth wave', await inPage(() => game.wave === 5));
  const watched = await inPage(() => game.watched);

  await press('[data-act=startBig]');
  const different = await inPage(() => new Set(game.runners.map((one) => one.values[0])).size);
  is('256 different runners', different === 256, different);
  is('they come', await until(() => game.big.front > 0.4));
  for (let i = 0; i < 5 && (await inPage(() => game.big.phase === 'come')); i++) {
    const at = await run(bellyOf('(one) => one.progress > 0.3 && isBad(one)'));
    if (at) await click(at);
  }
  const caught = await inPage(() => game.big.caught);
  is('some can be caught by hand', caught > 1, caught);
  is('Ra stops them', await until(() => game.big.phase === 'stop'));
  is('nobody is on the bridge yet', await inPage(() => !game.runners.some((one) => one.state === 'cross')));
  // A stopped crowd can share bodies, but a frown and a new coat must still show.
  const standing = await inPage(() => {
    const paper = document.createElement('canvas');
    paper.width = 64;
    paper.height = 76;
    const c = paper.getContext('2d', { willReadFrequently: true });
    c.translate(32, 68);
    const runner = game.runners.find((one) => one.stopped && one.state === 'run');
    const pose = { swing: 0, lift: 0, squash: 1, running: false, onFeet: true, inTheAir: false };
    const picture = (coat, mood) => {
      c.clearRect(-32, -68, 64, 76);
      drawStanding(c, { ...runner, coat, mood }, pose);
      return paper.toDataURL();
    };
    const first = picture(0, '');
    const faces = COATS.flatMap((_, coat) => [picture(coat, ''), picture(coat, 'sad')]);
    return new Set(faces).size === COATS.length * 2 && first === picture(0, '');
  });
  is('stopped runners keep their coats and expressions', standing);
  // A reused number plate must give way to the live green and gold states.
  const plates = await inPage(() => {
    const paper = document.createElement('canvas');
    const c = paper.getContext('2d', { willReadFrequently: true });
    c.translate(100, 70);
    const runner = { ...game.runners[0], label: ['42'], measured: null };
    const colour = () => {
      c.clearRect(-100, -70, 200, 140);
      drawNumber(c, runner, 1 / view.unit);
      return Array.from(c.getImageData(86, 55, 1, 1).data).join();
    };
    const normal = colour();
    const reused = colour();
    runner.hasCrossed = true;
    const crossed = colour();
    runner.cheering = true;
    const cheered = colour();
    return { normal, reused, crossed, cheered };
  });
  is(
    'crowd numbers change colour after crossing and cheering',
    plates.normal === '255,255,255,255' &&
      plates.reused === plates.normal &&
      plates.crossed === '201,247,221,255' &&
      plates.cheered === '255,224,138,255',
    plates,
  );

  await press('#pause');
  is('a pause in the middle of it', (await mode()) === 'pause');
  await press('[data-act=goOn]');
  is('and on', (await mode()) === 'big');

  await press('#prove');
  const fails = { stamp: await textOf('.stamped'), wrong: await textOf('.wrong') };
  is('without an if it doesn’t build', /doesn’t build/.test(fails.stamp) && fails.wrong === 'cross(x)', fails);
  await press('[data-act=check]');
  const builds = { stamp: await textOf('.stamped'), code: await textOf('#card .code') };
  const isBuilt = builds.stamp === 'This builds' && builds.code.includes('if x < 200 { cross(x) }');
  is('with the if it builds', isBuilt, builds);
  await press('[data-act=openRoad]');
  const manyLeave = () => game.runners.filter((one) => one.state === 'leave').length > 20;
  is('the bad ones turn back', await until(manyLeave));
  is('all 200 good ones cross', await until(() => game.big?.across === 200, 15000));
  is('then comes the last card', await until(() => game.card === 'end' && game.mode === 'card'));
  const text = await textOf('#card');
  is('it counts right', text.includes(`You watched ${watched} runners by hand`), text);
  is('the best score is remembered', await inPage(() => readSaved().big && readSaved().best === game.score));

  await press('[data-act=copy]');
  await wait(200);
  const copied = await textOf('[data-act=copy]');
  is('the copy button says what it did', /Copied|didn’t/.test(copied), copied);
  const score = await inPage(() => game.score);
  await press('[data-act=keepGoing]');
  is('who keeps going keeps the points', await inPage((score) => game.score === score && game.card === 'pick', score));
  await press('[data-act=pick0]');
  is('the first endless round starts', await inPage(() => game.mode === 'wave' && game.round === 1));

  await t.reopen();
  const isOffered = await inPage(() => !$('#straight').hidden && /best score/.test($('#best').textContent));
  is('next time there is a way straight to the endless rounds', isOffered);
  await press('#straight');
  is('and it works', await inPage(() => game.card === 'pick' && game.score === 0));
}

/* ---------- odd: broken storage, no sound, no fonts, no JavaScript, opened from a folder, less motion ---------- */
async function odd(t) {
  const { is, inPage, mode, run, cdp, go, logs } = t;
  const playSome = (seconds) =>
    inPage((seconds) => {
      pressButton('play');
      startWave();
      letPlay(seconds);
    }, seconds);
  const isPlaying = async () => (await mode()) === 'wave' && !logs.length;

  await t.openGame();
  logs.length = 0;
  for (const junk of ['{', '7', 'null', '"x"', '[1,2]', '{"best":"many","slow":3}']) {
    await inPage((junk) => {
      localStorage.setItem('learn-rattle.stampede', junk);
      localStorage.setItem('learn-rattle.theme', junk);
    }, junk);
    await t.reopen();
    await playSome(5);
    is(`it plays with ${junk} in the storage`, await isPlaying(), logs);
  }
  await run('localStorage.clear()');

  // In a browser where something is missing. source runs before the page does.
  const playsAfter = async (source) => {
    const { identifier } = await cdp('Page.addScriptToEvaluateOnNewDocument', { source });
    await t.reopen();
    await playSome(9);
    await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier });
    return isPlaying();
  };
  const noStorage = `Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });`;
  is('it plays without storage', await playsAfter(noStorage), logs);
  const nothingExtra = `delete window.AudioContext;
    window.webkitAudioContext = undefined;
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
    Navigator.prototype.vibrate = undefined;`;
  is('it plays without sound, clipboard and buzzing', await playsAfter(nothingExtra), logs);
  is('then there is no copy button', await inPage(() => !CARDS.end().buttons.join('').includes('copy')));
  await cdp('Network.setBlockedURLs', { urls: ['*fonts.googleapis.com*', '*fonts.gstatic.com*'] });
  is('it plays without the web fonts', await playsAfter(''), logs);
  await cdp('Network.setBlockedURLs', { urls: [] });

  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('game/index.html', 900);
  const saysSo = await inPage(() => {
    const note = document.querySelector('body noscript');
    const isTitleHidden = getComputedStyle(document.querySelector('#title')).display === 'none';
    return note.getBoundingClientRect().height > 400 && isTitleHidden && /switched off/.test(note.textContent);
  });
  is('without JavaScript it says so', saysSo);
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });

  await fromFolder(t);

  await t.openGame({ lessMotion: true });
  const moving = await inPage(() => {
    beginWave(1);
    letPlay(40, { ...BOTS.normal, proof: false }, () => game.toldToProve);
    draw();
    return document.getAnimations().map((animation) => animation.animationName);
  });
  is('with less motion nothing on the page moves by itself', !moving.length, moving);
  const confetti = await inPage(() => {
    game.effects = [];
    addConfetti(170);
    return game.effects.length;
  });
  is('and there is less confetti', confetti <= 24, confetti);
}

// The site also works straight from a folder, without a server
async function fromFolder({ is, press, mode, textOf, wait, run, inPage, go, logs }) {
  const address = () => run('decodeURIComponent(location.pathname)');
  await go(pathToFileURL(path.join(SITE, 'game/index.html')).href, 1200);
  logs.length = 0;
  await press('[data-act=play]');
  is('it opens from a folder', (await mode()) === 'card' && !logs.length, logs);
  await inPage(() => showTitle());

  await press('#foot a');
  await wait(900);
  const puzzles = { at: await address(), title: await textOf('h1') };
  const isThere = puzzles.at.endsWith('/puzzles/index.html') && puzzles.title === 'Outsmart the lazy helper';
  is('from there to the puzzles', isThere, puzzles);
  await run(`document.querySelector('.others a').click()`);
  await wait(900);
  is('and back to the game', /Stampede/.test(await run('document.title')));
  await press('#home');
  await wait(900);
  const home = await address();
  const isStart = home.endsWith('/index.html') && !/\/(game|puzzles)\/index/.test(home);
  is('and to the start page', isStart, home);
}

/* ---------- speed: how long one picture takes, with a processor six times slower than this one ---------- */
async function speed({ is, openGame, inPage, cdp }) {
  for (const [width, height, deviceScaleFactor] of [
    [390, 844, 2],
    [1920, 1080, 1],
  ]) {
    await openGame({ width, height });
    const mobile = width < 900;
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile });
    await cdp('Emulation.setCPUThrottlingRate', { rate: 6 });
    // Milliseconds for one picture: the middle of forty, and one of the slowest
    const measure = (wave) =>
      inPage((wave) => {
        beginWave(wave);
        if (wave === 5) pressButton('startBig');
        letPlay(wave === 5 ? 7 : 9);
        const times = [];
        for (let i = 0; i < 40; i++) {
          const start = performance.now();
          step(1 / 60);
          draw();
          times.push(performance.now() - start);
        }
        times.sort((a, b) => a - b);
        return { middle: +times[20].toFixed(1), slow: +times[37].toFixed(1) };
      }, wave);
    const saw = { wave: await measure(2), big: await measure(5) };
    await cdp('Emulation.setCPUThrottlingRate', { rate: 1 });
    console.log(`${width} x ${height}: milliseconds for one picture`, JSON.stringify(saw));
    is(`fast enough on ${width} x ${height}`, saw.wave.middle < 17 && saw.big.middle < 50, saw);
  }
}

/* ---------- here it starts ---------- */
const PARTS = { hands, keys, rules, proof, finale, odd, speed, sizes };
const LANGUAGES = Object.keys(languages()).filter((lang) => speaks('game', lang));
const asked = process.argv.slice(2);
const wrong = asked.find((one) => !(one in PARTS) && !LANGUAGES.includes(one));
if (wrong) {
  const parts = Object.keys(PARTS).join(', ');
  throw new Error(`There is no ${wrong}. The parts are ${parts}, and the languages ${LANGUAGES.join(', ')}.`);
}
const choose = (all) => {
  const chosen = all.filter((one) => asked.includes(one));
  return chosen.length ? chosen : all;
};

await test(
  ['game', ...asked].join(' '),
  async (browser) => {
    const t = { ...browser, ...playerFor(browser), ...fingersFor(browser), langs: choose(LANGUAGES) };
    for (const part of choose(Object.keys(PARTS))) {
      let checks = 0;
      const is = (what, ok, saw) => {
        checks++;
        browser.is(`${part}: ${what}`, ok, saw);
      };
      await PARTS[part]({ ...t, is });
      console.log(`${part}: ${checks} checks`);
    }
  },
  { args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] },
);

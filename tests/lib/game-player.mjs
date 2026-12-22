// Used by game.mjs and game-bots.mjs: opens Stampede! in the browser of the tests, and bots that play it.
// inPage() sends a function into the page and runs it there, so it can use everything from src/game/script/.

// Like people, a bot reads one number after the other, the nearest one first, and it needs longer for two numbers.
// read: seconds until it has read a number.  slip: how often it misreads one.  hand: seconds between two taps.
// patient: how often it waits for the yellow strip.  proof: does it use the button?
export const BOTS = {
  good: { read: 0.34, slip: 0.02, hand: 0.16, patient: 0.4, proof: true },
  normal: { read: 0.52, slip: 0.04, hand: 0.24, patient: 0.15, proof: true },
  slow: { read: 0.8, slip: 0.06, hand: 0.34, patient: 0, proof: true },
  // hits everybody without reading
  masher: { hand: 0.13, hitsAll: true },
  // never does anything
  sleeper: { read: Infinity, slip: 0, hand: Infinity, patient: 0 },
  // makes no mistakes, and stops everybody by hand
  perfect: { read: 0.05, slip: 0, hand: 0.05, patient: 0 },
};

/* ---------- these two run in the page ---------- */
function installBots(bots) {
  window.BOTS = bots;
  const around = (value, spread) => value * (1 - spread + Math.random() * 2 * spread);
  const tapRunner = (runner) => tapAt(runner.x, runner.y - 27 * view.unit * runner.size);
  let handBusy = 0; // seconds until the next tap
  let reading = null; // the runner whose number it is reading
  let readIn = 0;
  let proofWaits = 0;

  function botStep(dt, bot) {
    if (game.mode !== 'wave') return;
    if (bot.proof) useProof(dt);
    handBusy -= dt;
    if (handBusy > 0 || game.blocked > 0 || game.proved) return;
    const road = game.runners.filter(isRunning).sort((a, b) => b.progress - a.progress);

    if (bot.hitsAll) {
      const first = road.find((runner) => runner.progress > 0.05);
      if (!first) return;
      handBusy = bot.hand;
      tapRunner(first);
      return;
    }
    const { pupil } = game;
    if (pupil && isRunning(pupil) && pupil.stopped) {
      handBusy = 1;
      if (bot.read < Infinity) tapRunner(pupil);
      return;
    }
    const target = road.find((runner) => runner.seemsBad && runner.progress >= runner.tapFrom);
    if (target) {
      handBusy = around(bot.hand, 0.3);
      tapRunner(target);
      return;
    }
    read(road, dt, bot);
  }

  function read(road, dt, bot) {
    const goesOn = game.runners.includes(reading) && isRunning(reading) && reading.seemsBad === undefined;
    if (!goesOn) {
      reading = road.find((one) => one.seemsBad === undefined && one.cover < 0.05 && one.progress > 0.04);
      const longer = reading?.values.length > 1 ? 1.6 : 1;
      readIn = around(bot.read, 0.4) * longer;
    }
    if (!reading) return;
    readIn -= dt;
    if (readIn > 0) return;
    const slips = Math.random() < bot.slip;
    reading.seemsBad = isBad(reading) !== slips;
    reading.tapFrom = Math.random() < bot.patient ? CLOSE + 0.02 : 0;
  }

  function useProof(dt) {
    const isReady = game.proofParts >= PROOF.parts && !game.proved && !game.ending;
    if (!isReady || (game.hadGift && !game.toldToProve && game.scene)) return;
    proofWaits += dt;
    if (proofWaits < 0.8) return;
    proofWaits = 0;
    prove();
  }

  // Plays with the real rules, but without waiting for the clock. until: stops as soon as this is true.
  window.letPlay = (seconds, bot = 'good', until = () => false) => {
    isFrozen = true;
    const steps = Math.round(seconds * 60);
    for (let i = 0; i < steps; i++) {
      step(1 / 60);
      botStep(1 / 60, typeof bot === 'string' ? bots[bot] : bot);
      if (until()) return true;
    }
    return false;
  };
  saved.knows = Object.keys(RULES); // so that no card has to explain a rule
}

function installHelpers() {
  // putRunner([42], 0, 0.5): 42 in the middle lane, half way down the road
  window.putRunner = (values, lane, progress) => addRunner(values, { lane, progress, time: progress ** (1 / 1.2) });
  // Starts one of the five waves (0 to 4), or the card of the big stampede (5), with a stopped clock
  window.beginWave = (wave) => {
    isFrozen = true;
    saved.taught = true;
    saved.mute = true;
    clearGame();
    Object.assign(game, { missed: 0, watched: 0, round: 0, wave });
    nextSign();
    if (wave < WAVES.length) startWave();
  };
  // The same, but nobody comes by himself
  window.beginEmptyWave = (wave) => {
    beginWave(wave);
    game.level = { ...game.level, rate: [0, 0] };
    game.due = -99;
  };
  window.beginRound = (round, level) => {
    isFrozen = true;
    clearGame();
    Object.assign(game, { round, missed: 0, wrongTaps: 0 });
    chooseSign(level);
  };
  window.pressButton = (action) => ACTIONS[action]($(`[data-act=${action}]`));
  window.bubble = () => $('#say').textContent;
}

/* ---------- and these in the tests ---------- */
export function playerFor({ cdp, run, go, size, wait, site }) {
  const inPage = (f, ...values) => run(`(${f})(${values.map((value) => JSON.stringify(value)).join()})`);
  const install = async () => {
    await run(`(${installBots})({ ${botsAsCode()} })`);
    await inPage(installHelpers);
  };

  let page = '';

  // The game as somebody finds it on the first visit
  async function openGame({ width = 390, height = 844, lessMotion = false, lang = 'en' } = {}) {
    page = `${lang === 'en' ? '' : `${lang}/`}game/index.html`;
    const motion = { name: 'prefers-reduced-motion', value: lessMotion ? 'reduce' : 'no-preference' };
    await size(width, height, 'light', [motion]);
    await cdp('Emulation.setFocusEmulationEnabled', { enabled: true });
    await go(new URL('/blank', site).href, 200);
    await run('localStorage.clear()');
    await reopen();
  }
  async function reopen() {
    await go(page, 1200);
    await install();
  }

  // Waits until something is true in the page
  async function until(f, ms = 9000) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      if (await inPage(f)) return true;
      await wait(60);
    }
    return false;
  }
  return { inPage, install, openGame, reopen, until };
}

// JSON doesn't know Infinity
const botsAsCode = () =>
  Object.entries(BOTS)
    .map(([name, bot]) => {
      const parts = Object.entries(bot).map(([key, value]) => `${key}: ${value}`);
      return `${name}: { ${parts.join(', ')} }`;
    })
    .join(', ');

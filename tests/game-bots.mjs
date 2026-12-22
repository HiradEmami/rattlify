// Bots play whole games of Stampede! with the real rules, but without waiting for the clock: node tests/game-bots.mjs
// Who reads can win, also slowly, and who only hits everybody can't. After a change in src/game/script/difficulty.js
// this says how hard the game is now. Some bots only: node tests/game-bots.mjs slow masher
import { BOTS, playerFor } from './lib/game-player.mjs';
import { test } from './lib/browser.mjs';

const GAMES = 30; // for every bot
const MUST_FINISH = { good: GAMES, normal: GAMES, slow: GAMES, masher: 0 };

const asked = process.argv.slice(2);
const bots = asked.length ? asked : Object.keys(MUST_FINISH);
const wrong = bots.find((bot) => !(bot in MUST_FINISH));
if (wrong) throw new Error(`There is no bot called ${wrong}. The bots are ${Object.keys(MUST_FINISH).join(', ')}.`);

await test(
  ['game-bots', ...asked].join(' '),
  async (browser) => {
    const { is } = browser;
    const { openGame, inPage } = playerFor(browser);
    await openGame();
    await inPage(installGames);
    for (const bot of bots) {
      const games = [];
      for (let i = 0; i < GAMES; i++)
        games.push(await inPage((bot, knowsLesson) => playGame(bot, knowsLesson), bot, i % 2 === 0));
      const rounds = [];
      for (let i = 0; i < GAMES / 2; i++) rounds.push(await inPage((bot) => playEndless(bot), bot));

      const finished = games.filter((one) => one.end === 'won');
      print(bot, games, finished, rounds);
      const stuck = games.filter((one) => one.end === 'stuck');
      is(`${bot}: every wave comes to its end`, !stuck.length && !rounds.includes(null), stuck);
      is(
        `${bot}: ${MUST_FINISH[bot]} of ${GAMES} games are won`,
        finished.length === MUST_FINISH[bot],
        finished.length,
      );
    }
  },
  { args: ['--mute-audio'] },
);

/* ---------- this runs in the page ---------- */
function installGames() {
  const MOST_LOST = 12; // then the bot gives up
  const LONGEST_WAVE = 150; // seconds
  const MOST_ROUNDS = 40;
  saved.mute = true;
  window.draw = () => {}; // nobody looks

  // From the first wave to the last card
  window.playGame = (bot, knowsLesson) => {
    saved.taught = knowsLesson;
    startGame();
    const result = { seconds: 0, lost: 0, proofs: 0, waves: {} };
    const finish = (end) => {
      const { score, watched, missed, wrongTaps, longestCombo } = game;
      return { ...result, end, score, watched, missed, wrongTaps, longestCombo };
    };

    let turns = 0;
    while (game.card !== 'end' || game.mode !== 'card') {
      if (++turns > 60) return finish('stuck');
      if (game.card === 'lost' && ++result.lost > MOST_LOST) return finish('gave up');
      leaveCard();
      const wave = (result.waves[game.wave + 1] ??= { seconds: 0, tries: 0 });
      wave.tries++;
      const start = game.clock;
      const hasEnded = playToNextCard(bot, result);
      wave.seconds += game.clock - start;
      result.seconds += game.clock - start;
      if (!hasEnded) return finish('stuck');
    }
    return finish('won');
  };

  function leaveCard() {
    const buttons = { sign: 'go', big: 'startBig', lost: 'again', fail: 'check' };
    pressButton(buttons[game.card]);
    if (game.card === 'builds') pressButton('openRoad');
  }

  function playToNextCard(bot, result) {
    let wasProved = false;
    return letPlay(LONGEST_WAVE, bot, () => {
      if (game.proved && !wasProved && game.mode === 'wave') result.proofs++;
      wasProved = game.proved;
      if (game.mode === 'big' && game.big.phase === 'stop') prove();
      return game.mode === 'card';
    });
  }

  // Endless rounds until the bot loses. Gives back how many, or null if a round never ends.
  window.playEndless = (bot) => {
    saved.taught = true;
    startEndless(0);
    for (let i = 0; i < MOST_ROUNDS && game.card !== 'lost'; i++) {
      pressButton(Math.random() < 0.5 ? 'pick0' : 'pick1');
      if (!letPlay(LONGEST_WAVE, bot, () => game.mode === 'card')) return null;
    }
    return game.round;
  };
}

/* ---------- what happened ---------- */
function print(bot, games, finished, rounds) {
  const average = (list, of) => {
    const sum = list.reduce((all, one) => all + of(one), 0);
    return list.length ? +(sum / list.length).toFixed(1) : '-';
  };
  console.log(`\n${bot} ${JSON.stringify(BOTS[bot])}`);
  console.log(
    `  won ${finished.length} of ${games.length}, lost waves in a game: ${average(games, (one) => one.lost)}`,
  );
  if (finished.length) {
    const names = ['seconds', 'score', 'proofs', 'watched', 'missed', 'wrongTaps', 'longestCombo'];
    console.log(
      `  in a won game: ${names.map((name) => `${name} ${average(finished, (one) => one[name])}`).join(', ')}`,
    );
  }
  for (const wave of [1, 2, 3, 4, 5]) {
    const played = games.map((one) => one.waves[wave]).filter(Boolean);
    const tries = average(played, (one) => one.tries);
    const seconds = average(played, (one) => one.seconds / one.tries);
    if (played.length) console.log(`  wave ${wave}: ${seconds} seconds, ${tries} tries`);
  }
  if (finished.length) console.log(`  the big stampede: ${average(finished, (one) => one.waves[6].seconds)} seconds`);
  console.log(`  endless rounds: ${rounds.sort((a, b) => a - b).join(' ')}`);
}

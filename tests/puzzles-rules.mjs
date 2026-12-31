// The rules of the puzzles, without a browser: node tests/puzzles-rules.mjs
// alone
// Each helper call has a 60 ms budget. Keep it separate from other CPU-heavy tests.
// It tries every choice of promises in every puzzle, in every language that the site speaks.
// node tests/puzzles-rules.mjs show fr prints in French what the helper can say, and when. Good for reading a translation.
import { play, sentenceFor } from '../src/puzzles/helper.js';
import { ROUNDS } from '../src/puzzles/rounds.js';
import { makeWriter } from '../src/puzzles/write.js';
import { PSEUDO } from '../src/shared/pseudo.mjs';
import { languages, speaks, words } from '../src/shared/site.mjs';
import { counter } from './lib/browser.mjs';

const { is, end } = counter('puzzles-rules');
const PLAYED = ROUNDS.filter((round) => !round.youAreLazy);
const ALL_LANGUAGES = Object.keys(languages()).filter((lang) => speaks('puzzles', lang));
const onlyShow = process.argv[2] === 'show';

if (onlyShow) {
  await show(process.argv[3] ?? 'en');
} else {
  for (const round of PLAYED) checkRules(round);
  for (const lang of ALL_LANGUAGES) await checkWords(lang);
  end();
}

// Every choice that you can make: for three promises there are eight
function choicesOf(round) {
  const ids = Object.keys(round.promises);
  return Array.from({ length: 2 ** ids.length }, (_, choice) => ids.filter((_, i) => (choice >> i) & 1));
}

// Every answer that anybody could give, as far as the promises can tell the difference
function everyAnswer(round, input) {
  const numbers = [-1, 0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 1000, 1001, 1e6];
  const subsets = (list) => list.reduce((sets, x) => [...sets, ...sets.map((set) => [...set, x])], [[]]);
  // every list with so many of these values
  const rows = (length, values) =>
    length === 0 ? [[]] : rows(length - 1, values).flatMap((row) => values.map((value) => [...row, value]));
  const ANSWERS = {
    biggest: () => numbers,
    empty: () => numbers,
    twice: (number) => [0, 1, 2, 4, 20, 200, number, 2 * number],
    order: (list) => [list, [...list].sort((a, b) => a - b), []],
    guest: ([, names]) => [0, ...names.map((_, i) => i + 1), 99],
    bill: ([dollars, friends]) =>
      rows(
        friends,
        Array.from({ length: Math.min(dollars, 10) + 2 }, (_, i) => i - 1),
      ),
    photos: () =>
      subsets(['beach', 'cat', 'birthday']).flatMap((phone) =>
        subsets(['beach', 'cat', 'birthday', 'snow', 'foot']).map((laptop) => [phone, laptop]),
      ),
  };
  return ANSWERS[round.id](input);
}

function checkRules(round) {
  const usedWays = new Set();
  let wins = 0;
  for (const ids of choicesOf(round)) {
    const choice = `${round.id} with ${ids.join(' + ') || 'no promise'}`;
    const started = performance.now();
    const answer = play(round, ids);
    const time = performance.now() - started;
    is(`${choice}: the helper answers at once`, time < 60, `${Math.round(time)} ms`);
    usedWays.add(answer.way);

    if (answer.end === 'stuck') {
      const promises = Object.values(round.helperPromises ?? round.promises);
      const kept = round.helperPromises ? promises : ids.map((id) => round.promises[id]);
      const possible = everyAnswer(round, answer.at).find((one) => kept.every((keeps) => keeps(answer.at, one)));
      is(`${choice}: nobody can do this`, possible === undefined, possible);
    }
    if (answer.end === 'won') {
      wins++;
      const needed = ids.filter((id) => !answer.spare.includes(id));
      is(`${choice}: the promises that you didn’t need can all go`, play(round, needed).end === 'won', answer.spare);
      // onlyNeeded() in the text files can put two promises into a sentence
      is(`${choice}: at most two are named as needed`, answer.spare.length < 2 || needed.length <= 2, needed);
    }
  }
  is(`${round.id} can be won`, wins > 0);
  const allWays = typeof round.ways === 'function' ? [] : Object.keys(round.ways);
  const unused = allWays.filter((way) => !usedWays.has(way));
  is(`${round.id}: every trick can appear`, !unused.length, unused);
}

async function checkWords(lang) {
  const T = (await words('puzzles', lang)).script;
  const write = makeWriter(T, lang);
  const isText = (text) => typeof text === 'string' && text.trim() !== '' && !/undefined|null|NaN/.test(text);

  for (const round of ROUNDS) {
    const its = T.rounds[round.id];
    const here = `${lang}, ${round.id}`;
    const missing = Object.keys(round.promises).filter((id) => !isText(its.promises[id]));
    is(`${here}: every promise has its sentence`, !missing.length, missing);
    for (const name of ['name', 'wish', 'learnt', 'short', 'word']) is(`${here}: ${name}`, isText(its[name]));
  }

  for (const round of PLAYED) {
    const its = T.rounds[round.id];
    for (const ids of choicesOf(round)) {
      const answer = play(round, ids);
      const choice = `${lang}, ${round.id} with ${ids.join(' + ') || 'no promise'}`;
      is(`${choice}: the helper has a sentence for it`, isText(sentenceFor(round, answer, its)));
      const shown = [write[round.brings](answer.refused ?? answer.at)];
      for (const value of [answer.gave, answer.wanted]) if (value !== undefined) shown.push(write[round.gives](value));
      is(`${choice}: the board can be written`, shown.every(isText), shown);
    }
  }

  // The passwords are words of the language, so a translation can break the rules of the puzzle.
  // The pretend languages put brackets around them, and those are signs.
  if (lang in PSEUDO) return;
  const { promises, picks } = ROUNDS.find((round) => round.youAreLazy);
  const BREAKS = { short: ['long'], hard: [], common: [], goats: ['capital', 'number', 'sign'] };
  for (const pick of picks) {
    const { password } = T.rounds.password.picks[pick];
    const broken = Object.keys(promises).filter((id) => !promises[id](password));
    is(`${lang}: the password “${password}” breaks the right rules`, broken.join() === BREAKS[pick].join(), broken);
  }
}

// Prints every sentence of the helper once, with the first choice that leads to it
async function show(lang) {
  const T = (await words('puzzles', lang)).script;
  const write = makeWriter(T, lang);
  for (const round of PLAYED) {
    const its = T.rounds[round.id];
    const seen = new Set();
    console.log(`\n${its.name}: ${its.wish}`);
    for (const ids of choicesOf(round)) {
      const answer = play(round, ids);
      const sentence = sentenceFor(round, answer, its);
      if (seen.has(sentence)) continue;
      seen.add(sentence);
      const result = answer.gave === undefined ? answer.end : write[round.gives](answer.gave);
      console.log(`  ${ids.map((id) => its.promises[id]).join(' + ') || '-'}`);
      console.log(`    “${sentence}”  ${write[round.brings](answer.refused ?? answer.at)} → ${result}`);
    }
  }
}

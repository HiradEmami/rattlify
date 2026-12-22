// The lazy helper: it keeps every promise you ask for, with as little work as possible.
import { lastOf, without } from './rounds.js';

// The numbers that the chosen promises test, in the puzzle where promises can be tests
const testsIn = (round, chosen) => chosen.filter((id) => id in (round.tests ?? {})).map((id) => round.tests[id]);

// What the helper does with these promises: it takes the first way, the laziest one, that keeps all of them on every
// input. ids: the promises that were chosen. The answer has an end:
//   stuck  No way keeps them all. at: an input where even the honest way breaks a promise.
//   trick  A lazy way is good enough. at: an input where you see it, gave and wanted: the two answers.
//          Or you promised too much, and refused is a good input that the helper may now send back.
//   won    Only an honest answer is left. at and gave: an example, spare: the promises you didn't need.
export function play(round, ids) {
  const chosen = Object.keys(round.promises).filter((id) => ids.includes(id));
  const ways = typeof round.ways === 'function' ? round.ways(testsIn(round, chosen)) : round.ways;
  const honest = ways.honest;
  const canBeAnswered = round.canBeAnswered ?? (() => true);

  // Usually you choose what the helper has to keep. If its promises are fixed, you choose which inputs are allowed.
  const yourPromises = chosen.map((id) => round.promises[id]);
  const helperPromises = round.helperPromises ? Object.values(round.helperPromises) : yourPromises;
  const allowed = round.helperPromises
    ? round.inputs.filter((input) => yourPromises.every((keeps) => keeps(input)))
    : round.inputs;
  const isGood = (input, answer) => helperPromises.every((keeps) => keeps(input, answer));

  const way = Object.keys(ways).find((name) => allowed.every((input) => isGood(input, ways[name](input))));
  if (!way) return { end: 'stuck', chosen, at: allowed.find((input) => !isGood(input, honest(input))) };

  const refused = round.inputs.find((input) => canBeAnswered(input) && !allowed.includes(input));
  if (refused !== undefined) return { end: 'trick', chosen, way, refused };

  const isHonest = (input) => JSON.stringify(ways[way](input)) === JSON.stringify(honest(input));
  const at = allowed.find((input) => canBeAnswered(input) && !isHonest(input));
  if (at !== undefined) return { end: 'trick', chosen, way, at, gave: ways[way](at), wanted: honest(at) };

  const winsWithout = (id) => play(round, without(chosen, [id])).end === 'won';
  const example = round.inputs[0];
  return { end: 'won', chosen, way, at: example, gave: ways[way](example), spare: chosen.filter(winsWithout) };
}

// What the helper says about its answer. words: the words of this puzzle
export function sentenceFor(round, answer, words) {
  if (answer.end === 'stuck') {
    // The last chosen promise that asks too much gets the blame
    const tooMuch = lastOf(answer.chosen.filter((id) => id in words.impossible));
    return words.impossible[tooMuch ?? 'otherwise'];
  }
  const sentence = words.ways[answer.way];
  return typeof sentence === 'function' ? sentence(testsIn(round, answer.chosen)) : sentence;
}

import { counter } from './lib/counter.mjs';
import { exhibits, initial, readHash, shareHash } from '../src/museum/model.js';
import { parse, call } from '../src/playground/engine.js';
import { encode, decode } from '../src/playground/links.js';
import en from '../src/museum/text/en.mjs';

const { is, end } = counter('museum-rules');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Independent expectations for all 256 inputs accepted by Playground's controls.
// null denotes a call outside the contract. An incorrect result breaks the promise.
const oracle = {
  ariane: (n, fix) => (fix && n > 67 ? null : 32700 + n),
  mars: (n, fix) => (fix ? Math.floor((n * 89) / 20) : n),
  azure: (n, fix) => (n < 1 || n > 29 ? null : fix ? Math.min(n, 28) : n),
  s3: (n, fix) => (n > (fix ? 8 : 12) ? null : 12 - n),
};
const breaks = { ariane: (n) => n > 67, mars: (n) => n !== 0, azure: (n) => n === 29, s3: (n) => n > 8 };
const identities = new Set();
let calls = 0;
for (const item of exhibits) {
  const { id, start, code, source, min, max, step } = item;
  const programs = code.map(parse);
  const policy = en.cases[id];
  is(id + ' source is a secure report link', new URL(source).protocol === 'https:' && policy.source.length > 5);
  is(id + ' opens on a broken promise', call(programs[0], start, 0).key === 'ensures');
  is(
    id + ' both versions declare the same promise',
    code[0].match(/ensures .*$/m)[0] === code[1].match(/ensures .*$/m)[0],
  );
  is(id + ' opens by link', same(readHash(shareHash(initial(item))), initial(item)));
  for (const fixed of [false, true]) {
    const k = Number(fixed);
    let wrong;
    for (let n = 0; n <= 255; n++) {
      const expected = oracle[id](n, fixed);
      const kind = expected === null ? 'skip' : !fixed && breaks[id](n) ? 'fail' : 'pass';
      const answer = call(programs[k], n, 0);
      calls++;
      if (
        answer.kind !== kind ||
        answer.result !== (expected === null ? undefined : String(expected)) ||
        (kind === 'fail' && answer.key !== 'ensures')
      )
        wrong ??= { n, expected, kind, answer };
      const state = { id, value: n, fixed };
      const hash = shareHash(state);
      if (n < min || n > max || (n - min) % step !== 0) {
        if (readHash(hash) !== null) wrong ??= { n, hash };
        continue;
      }
      identities.add(hash);
      const draft = { mode: 'museum', a: n, b: 0, code: code[k] };
      is(id + ' ' + hash + ' restores the exact state', same(readHash(hash), state));
      is(id + ' ' + hash + ' restores the exact draft', same(decode(encode(draft), {}), draft));
      const explanation = policy[kind](n, answer.result, call(programs[1], n, 0).result);
      is(id + ' ' + hash + ' explained', explanation.length > 10 && !/undefined|NaN/.test(explanation));
    }
    is(id + ' all byte inputs match the reference, fixed=' + fixed, !wrong, wrong);
  }
}
is('four documented exhibits, two versions of every selectable example', identities.size === 308 && calls === 2048);
for (const bad of [
  '',
  '#b1/azure/0/1',
  '#b1/s3/13/0',
  '#b1/mars/10/1',
  '#b1/mars/201/1',
  '#b1/mars/000/0',
  '#b1/ariane/-1/0',
  '#b1/ariane/7/2',
  '#b1/ariane/7/0/private',
  '#b1/other/4/0',
  '#b1/__proto__/1/1',
  '#b1/azure/29/0?x=3',
])
  is('reject invalid exhibit ' + bad, readHash(bad) === null);
is(
  'museum drafts cannot masquerade as recorded starters',
  decode('#v1/museum/68/0/0', { museum: { code: 'x' } }) === null,
);
console.log(calls + ' byte input checks, ' + identities.size + ' distinct states');
end();

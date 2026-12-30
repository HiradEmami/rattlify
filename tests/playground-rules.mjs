import { counter } from './lib/counter.mjs';
import { parse, call, sweep, Problem, maxLength } from '../src/playground/engine.js';
import { encode, decode } from '../src/playground/links.js';
import { starters } from '../src/playground/starters.mjs';
import { trace } from '../src/xray/model.js';

const { is, end } = counter('playground-rules');
const catalog = starters();
function all(program) {
  const iterator = sweep(program);
  let step;
  do {
    step = iterator.next();
  } while (!step.done);
  return step.value;
}
// Compare the parser's execution with the separately written Proof X-Ray model.
// A proved weak promise can hold even when the answer misses the shop's intention.
const failures = {
  guard: 255,
  plain: 0,
  checked: 0,
  wrap: 32640,
  strict: 256,
  inclusive: 0,
  halves: 16384,
  sum: 16384,
  repair: 16384,
};
for (const [mode, { code, change, a, b }] of Object.entries(catalog)) {
  const p = parse(code);
  let bad;
  for (let x = 0; x < 256; x++)
    for (let y = 0; y < 256; y++) {
      const ref = trace(mode, x, y);
      const answer = call(p, x, y, false);
      const expected = ref.kind === 'blocked' ? 'skip' : ref.kind === 'overflow' ? 'fail' : 'pass';
      if (
        (answer.kind !== expected ||
          (ref.result === null ? answer.result !== undefined : answer.result !== String(ref.result))) &&
        !bad
      )
        bad = { x, y, answer, expected, expectedResult: ref.result };
    }
  is(mode + ' agrees with the independent example for all 65,536 pairs', !bad, bad);
  const { counts, first, total } = all(parse(change));
  is(
    mode + ' suggested edit has the expected failures',
    counts.fail === failures[mode] && counts.unknown === 0,
    counts,
  );
  is(mode + ' counts every input once', Object.values(counts).reduce((a, b) => a + b) === total && total === 65536);
  for (const [kind, witness] of Object.entries(first))
    is(mode + ' restores ' + kind, call(parse(change), witness.a, witness.b).kind === kind);
  const hash = encode({ mode, a, b, code: change });
  is(mode + ' edited source restored', encode(decode(hash, catalog)) === hash && decode(hash, catalog).code === change);
  is(
    mode + ' opens directly from Proof X-Ray',
    decode('#v1/' + mode + '/' + a + '/' + b + '/0', catalog).code === code,
  );
  // Half-written source is routine in a live editor.
  for (let n = 0; n < code.length; n++) {
    try {
      parse(code.slice(0, n));
    } catch (e) {
      if (!(e instanceof Problem) || e.at > n) throw e;
    }
  }
}
const one = (body, clause = '') => parse('fn f(n: u8) -> u8 ' + clause + ' { ' + body + ' }');
const run = (p, n) => call(p, n, 0);
const inputs = all(one('n + 1', 'requires { n < 255 } ensures { result ≡ n + 1 }'));
is('the single-byte domain', inputs.total === 256 && inputs.counts.skip === 1 && inputs.counts.pass === 255);
is('impossible assumption', all(one('n+1', 'requires { n < 0 }')).counts.skip === 256);
is('arithmetic precedence', run(one('n + 2 * 4'), 7).result === '15');
is('natural numbers in clauses', run(one('0', 'ensures { result ≡ n - 5 }'), 1).kind === 'pass');
is('body subtraction checked', run(one('n-5'), 1).key === 'underflow');
is('each intermediate must fit', run(one('(n+1)-1'), 255).value === '256 > 255');
is('division by zero', run(one('4/n'), 0).key === 'zero');
is('unknown is distinct from pass', run(one('n', 'ensures {result ≡ n/n}'), 0).kind === 'unknown');
is('first false assertion stops evaluation', run(one('prove! { n < 2 }; n+1'), 255).key === 'prove');
is('unselected branch not evaluated', run(one('if n == 0 { 0 } else { 42 / n }'), 0).result === '0');
is('sets locals in order', run(one('let a = n + 1; let b = a * 2; b'), 4).result === '10');
is(
  'contract with conjunction and implication',
  run(one('n', 'ensures { (n ≤ 8 ∧ n ≥ 1) → result ≡ n }'), 6).kind === 'pass',
);
is(
  'no precision loss for 64-bit arithmetic',
  run(parse('fn f(x:u64)->u64{18446744073709551615 - x}'), 1).result === '18446744073709551614',
);
is('overflow at u64 maximum', run(parse('fn f(x:u64)->u64{18446744073709551615 + x}'), 1).key === 'overflow');
is(
  'cap on clause arithmetic',
  run(one('n', 'ensures {result ≡ 340282366920938463463374607431768211455 + 1}'), 1).kind === 'unknown',
);
for (const [source, key] of [
  ['fn f(x:u8)->u8 { y }', 'unknown'],
  ['fn f(x:u8)->u8 { true }', 'type'],
  ['fn f(x:u8)->u8 { x + }', 'expression'],
  ['fn f(x:u8)->u8 requires {result ≡ 3} { x }', 'unknown'],
  ['fn f(x:u8)->u8 { 256 }', 'literal'],
  ['fn f(x:u8)->bool ensures {result} { x > 0 }', 'claim'],
  ['fn f(x:u8)->bool { x ≤ 4 }', 'bodyOperator'],
  ['fn f(x:u8,x:u8)->u8 { x }', 'duplicate'],
  ['fn f(x:u8,y:u64)->u8 { x }', 'width'],
  ['fn f(x:u8,y:u8,z:u8)->u8 { x }', 'arity'],
  ['fn f(x:u8)->u8 { x.doThing() }', 'method'],
  ['fn f(x:u8)->u8 { x } fn g(x:u8)->u8 { x }', 'expected'],
  ['fn f(x:u8)->u8 { ' + '('.repeat(200) + 'x }', 'complex'],
  [' '.repeat(maxLength + 1), 'length'],
]) {
  let error;
  try {
    parse(source);
  } catch (e) {
    error = e;
  }
  is('diagnostic ' + key, error instanceof Problem && error.key === key && Number.isInteger(error.at), error);
}
for (const code of ['', 'fn sample(\n // امید 💡 你好\n', '界'.repeat(maxLength)]) {
  const hash = encode({ mode: 'guard', a: 1, b: 2, code });
  is('unfinished and multilingual drafts survive sharing', decode(hash, catalog)?.code === code);
}
for (const bad of [
  '#p1/guard/0/256/eA',
  '#p1/guard/0/0/_w',
  '#p1/guard/0/0/%%%%',
  '#v1/plain/1/1/3',
  '#p1/no/0/1/a',
  '#p1/constructor/0/0/',
  'a'.repeat(8000),
]) {
  is('invalid link rejected', decode(bad, catalog) === null);
}
end();

// Check the model across its entire finite domain. The compiler evidence is a separate assertion.
import { counter } from './lib/counter.mjs';
import { examples, trace, initial, encode, decode } from '../src/xray/model.js';
import { listings } from '../src/xray/sources.mjs';
import text from '../src/xray/text/en.mjs';

const { is, end } = counter('xray-rules');
const sources = listings();
const expected = {
  guard: (a, b) => (a + b < 256 ? a + b : null),
  plain: (a, b) => (a + b < 256 ? a + b : null),
  checked: (a, b) => (a + b < 256 ? 'Some(' + (a + b) + ')' : 'None'),
  wrap: (a, b) => (a + b) & 255,
  inclusive: (a, b) => a <= b,
  strict: (a, b) => a < b,
  halves: (a, b) => (a >> 1) + (b >> 1),
  sum: (a, b) => (a + b > 255 ? null : Math.floor((a + b) / 2)),
  repair: (a, b) => Math.floor((a + b) / 2),
};
const special = {
  guard: ['blocked', 32640],
  plain: ['overflow', 32640],
  checked: ['handled', 32640],
  wrap: ['handled', 32640],
  strict: ['wrong', 256],
  inclusive: ['wrong', 0],
  halves: ['wrong', 16384],
  sum: ['overflow', 32640],
  repair: ['wrong', 0],
};
for (const [group, config] of Object.entries(examples)) {
  const start = initial(group);
  is(group + ' opens with a valid link', encode(decode(encode(start))) === encode(start));
  for (const mode of config.modes) {
    const source = sources[mode];
    const lines = source.code.split('\n');
    is(mode + ' reports the original compiler decision', source.refused === (mode === 'plain' || mode === 'sum'));
    let invalid = null,
      exceptions = 0;
    const [unusual, number] = special[mode];
    for (let a = 0; a < 256; a++)
      for (let b = 0; b < 256; b++) {
        const call = trace(mode, a, b);
        if (call.kind === unusual) exceptions++;
        const wrongStep = call.steps.some((s) => !text.labels[s.key] || !lines[s.line - 1]?.trim() || !s.math);
        if (!invalid && (call.result !== expected[mode](a, b) || wrongStep || ![unusual, 'ok'].includes(call.kind)))
          invalid = { a, b, call };
      }
    is(mode + ' gives the expected result and valid steps for all 65,536 pairs', !invalid, invalid);
    is(mode + ' identifies the exact number of exceptional inputs', exceptions === number, exceptions);
    for (const [a, b] of [config.witness, config.edge]) {
      const call = trace(mode, a, b);
      for (const [index] of call.steps.entries()) {
        const hash = encode({ mode, a, b, index });
        is('link restores ' + hash, encode(decode(hash)) === hash);
      }
    }
  }
}
for (const bad of [
  '#v1/unknown/0/0/0',
  '#v1/plain/256/0/0',
  '#v1/wrap/1/-1/0',
  '#v1/guard/250/10/3',
  '#v1/guard/1/1/4',
  '#v1/sum/0/0/0/extra',
  '#v1/constructor/0/0/0',
  '#<script>',
]) {
  is('ignore invalid trace ' + bad, decode(bad) === null);
}
end();

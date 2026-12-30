import { puzzles } from './puzzles.mjs';
import { parse, call } from '../playground/engine.js';
import { encode } from '../playground/links.js';

function source(signature, rows, body) {
  return 'fn ' + signature + '\n' + rows.map((line) => '    ' + line).join('\n') + '\n{\n    ' + body + '\n}';
}
function outcome(program, a, b) {
  const { kind, key, result } = call(program, a, b);
  return { kind, key: key ?? '', result: result ?? '' };
}
export function prepare() {
  return puzzles.map(([id, signature, rows, body, mutations]) => {
    const original = source(signature, rows, body);
    const base = parse(original);
    const variants = mutations.map(([number, from, to, a, b = 0, which = 0]) => {
      const tokens = rows[number - 1].split(' ');
      const at = tokens.flatMap((word, i) => (word === from ? [i] : []))[which];
      if (at === undefined) throw new Error('Review the token for ' + id);
      const changed = [...rows];
      const left = tokens.slice(0, at).join(' ') + ' ',
        right = ' ' + tokens.slice(at + 1).join(' ');
      changed[number - 1] = left + to + right;
      const code = source(signature, changed, body);
      const before = outcome(base, a, b),
        after = outcome(parse(code), a, b);
      if (before.kind === 'fail' || before.kind === 'unknown' || after.kind === 'unknown' || before.kind === after.kind)
        throw new Error('Review the witness for ' + id);
      const input = base.fn + '(' + [a, b].slice(0, base.args.length).join(', ') + ')';
      return { number, left, right, from, to, input, before, after, hash: encode({ mode: 'mutation', code, a, b }) };
    });
    return { id, signature, rows, body, variants };
  });
}

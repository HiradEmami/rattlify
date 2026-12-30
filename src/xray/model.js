// The drawings cover all pairs of bytes. The order function also accepts larger u64 values.
export const examples = {
  bonus: {
    modes: ['guard', 'plain', 'checked', 'wrap'],
    inputs: ['score', 'bonus'],
    start: [200, 40],
    edge: [250, 5],
    witness: [250, 10],
  },
  order: {
    modes: ['strict', 'inclusive'],
    inputs: ['total', 'limit'],
    start: [80, 100],
    edge: [101, 100],
    witness: [100, 100],
  },
  average: {
    modes: ['halves', 'sum', 'repair'],
    inputs: ['a', 'b'],
    start: [9, 15],
    edge: [200, 100],
    witness: [255, 255],
  },
};

export function exampleFor(mode) {
  return Object.keys(examples).find((name) => examples[name].modes.includes(mode));
}

// The compiler judgment is constant for a source file. This is the outcome of just one call.
export function outcome(mode, a, b) {
  switch (mode) {
    case 'guard':
      return a + b > 255 ? 'blocked' : 'ok';
    case 'plain':
    case 'sum':
      return a + b > 255 ? 'overflow' : 'ok';
    case 'checked':
    case 'wrap':
      return a + b > 255 ? 'handled' : 'ok';
    case 'strict':
      return a === b ? 'wrong' : 'ok';
    case 'halves':
      return a % 2 && b % 2 ? 'wrong' : 'ok';
    case 'inclusive':
    case 'repair':
      return 'ok';
    default:
      throw new Error('Unknown example');
  }
}

export function trace(mode, a, b) {
  const kind = outcome(mode, a, b);
  const sum = a + b,
    fits = sum < 256;
  const left = Math.floor(a / 2),
    right = Math.floor(b / 2),
    half = left + right,
    carry = Math.floor(((a % 2) + (b % 2)) / 2);
  const mean = Math.floor(sum / 2);
  const group = exampleFor(mode);
  const steps = [];
  const step = (line, key, math) => steps.push({ line, key, math });
  const inputs = examples[group].inputs;
  step(
    mode === 'sum' || mode === 'repair' ? 2 : 1,
    group + 'Inputs',
    inputs[0] + ' = ' + a + '     ' + inputs[1] + ' = ' + b,
  );
  const finish = (result, expected) => ({ kind, steps, result, expected });
  const add = a + ' + ' + b + ' = ' + sum;
  const check = sum + (fits ? ' < ' : ' ≥ ') + '256';
  switch (mode) {
    case 'guard':
      step(2, fits ? 'allowed' : 'blocked', add + '   ·   ' + check);
      if (!fits) return finish(null, null);
      step(5, 'addition', add);
      step(3, 'kept', sum + ' ≡ ' + sum);
      return finish(sum, sum);
    case 'plain':
      step(2, 'mustFit', add);
      step(2, fits ? 'oneFits' : 'overflow', check);
      return finish(fits ? sum : null, sum);
    case 'checked':
      step(2, 'tryAdd', add + '   ·   ' + check);
      step(2, fits ? 'some' : 'none', fits ? 'Some(' + sum + ')' : 'None');
      return finish(fits ? 'Some(' + sum + ')' : 'None', sum);
    case 'wrap':
      step(2, 'wrapAdd', add);
      step(2, fits ? 'noWrap' : 'wrapped', sum + ' % 256 = ' + (sum % 256));
      return finish(sum % 256, sum);
    case 'strict':
    case 'inclusive': {
      const strict = mode === 'strict',
        result = strict ? a < b : a <= b,
        expected = a <= b;
      step(4, strict ? 'below' : 'within', a + (strict ? ' < ' : ' ≤ ') + b + ' → ' + result);
      step(2, result ? 'implication' : 'vacuous', result + ' → ' + expected);
      step(2, result === expected ? 'match' : 'loophole', result + (result === expected ? ' = ' : ' ≠ ') + expected);
      return finish(result, expected);
    }
    case 'halves':
      step(2, 'halved', a + ' / 2 = ' + left + '     ' + b + ' / 2 = ' + right);
      step(3, 'bounded', left + ' + ' + right + ' = ' + half + ' < 256');
      step(4, half === mean ? 'matchesMean' : 'lost', half + (half === mean ? ' = ' : ' ≠ ') + mean);
      return finish(half, mean);
    case 'sum':
      step(5, fits ? 'sumFirst' : 'overflow', add + '   ·   ' + check);
      if (!fits) return finish(null, mean);
      step(3, 'oneMean', sum + ' / 2 = ' + mean);
      return finish(mean, mean);
    case 'repair':
      step(5, 'halved', a + ' / 2 = ' + left + '     ' + b + ' / 2 = ' + right);
      step(5, 'restored', '(' + (a % 2) + ' + ' + (b % 2) + ') / 2 = ' + carry);
      step(3, 'fixed', left + ' + ' + right + ' + ' + carry + ' = ' + mean);
      return finish(half + carry, mean);
  }
}

// A versioned, bounded state for links, including links opened from local files.
export function initial(group = 'bonus') {
  const {
    modes,
    start: [a, b],
  } = examples[group];
  return { mode: modes[0], a, b, index: 0 };
}

export function encode({ mode, a, b, index }) {
  return '#v1/' + [mode, a, b, index].join('/');
}

export function decode(hash) {
  const m = /^#v1\/([a-z]+)\/(\d{1,3})\/(\d{1,3})\/([0-3])$/.exec(hash);
  if (!m || !exampleFor(m[1])) return null;
  const [, mode, x, y, s] = m;
  const a = Number(x),
    b = Number(y),
    index = Number(s);
  if (a > 255 || b > 255 || index >= trace(mode, a, b).steps.length) return null;
  return { mode, a, b, index };
}

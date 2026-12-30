// An interpreter for small classroom experiments. User text is only ever tokenized.
// The body has machine limits. Clauses use natural numbers, including saturating subtraction.
export const maxLength = 1800;
const operators = new Map([
  ['→', 1],
  ['||', 2],
  ['∨', 2],
  ['&&', 3],
  ['∧', 3],
  ['==', 4],
  ['≡', 4],
  ['!=', 4],
  ['≠', 4],
  ['<', 4],
  ['>', 4],
  ['<=', 4],
  ['>=', 4],
  ['≤', 4],
  ['≥', 4],
  ['+', 5],
  ['-', 5],
  ['*', 6],
  ['/', 6],
  ['%', 6],
]);
const limit = { u8: 255n, u64: 18446744073709551615n };
const mathLimit = (1n << 128n) - 1n;
const reserved = new Set('fn pub let if else true false result requires ensures prove u8 u64 bool Option'.split(' '));
export class Problem extends Error {
  constructor(key, at, detail = '') {
    super(key);
    this.key = key;
    this.at = at;
    this.detail = detail;
  }
}
function tokenize(source) {
  if (source.length > maxLength) throw new Problem('length', maxLength);
  const items = [];
  for (const match of source.matchAll(/\/\/[^\n]*|\s+|[A-Za-z_]\w*|\d+|->|<=|>=|==|!=|&&|\|\||./gu)) {
    const value = match[0];
    if (/^\s|^\/\//.test(value)) continue;
    if (items.length >= 180) throw new Problem('complex', match.index);
    items.push({ value, at: match.index });
  }
  items.push({ value: '', at: source.length });
  return items;
}

function apply(op, x, y) {
  switch (op) {
    case '+':
      return x + y;
    case '-':
      return x - y;
    case '*':
      return x * y;
    case '/':
      return x / y;
    case '%':
      return x % y;
    case '<':
      return x < y;
    case '>':
      return x > y;
    case '≤':
    case '<=':
      return x <= y;
    case '≥':
    case '>=':
      return x >= y;
    case '≡':
    case '==':
      return x === y;
    case '≠':
    case '!=':
      return x !== y;
  }
}

export function parse(source) {
  const tokens = tokenize(source);
  let i = 0,
    slots = 0;
  const token = () => tokens[i];
  const next = () => tokens[i++];
  const take = (s) => token().value === s && next();
  const fail = (key, where = token(), detail = where.value) => {
    throw new Problem(key, where.at, detail);
  };
  const need = (s) => take(s) || fail('expected', token(), s);
  const name = () => {
    if (!/^[A-Za-z_]\w*$/.test(token().value) || reserved.has(token().value)) fail('name');
    return next().value;
  };
  const names = new Map();
  const add = (id, type, where) => {
    if (names.has(id)) fail('duplicate', where, id);
    const index = slots++;
    names.set(id, { type, index });
    return index;
  };
  const typed = (node, type, where) => {
    if (type === 'claim' && node.type === 'bool') fail('claim', where);
    if (node.type !== type) fail('type', where, type);
    return node;
  };
  if (take('#')) {
    need('[');
    need('total');
    need(']');
  }
  take('pub');
  need('fn');
  const fn = name();
  need('(');
  const args = [];
  let width;
  do {
    const where = token();
    if (args.length === 2) fail('arity');
    const id = name();
    need(':');
    if (!['u8', 'u64'].includes(token().value) || (width && token().value !== width)) fail('width');
    width = next().value;
    args.push(id);
    add(id, 'number', where);
  } while (take(',') && token().value !== ')');
  need(')');
  need('->');
  const max = limit[width];
  let resultType = 'number';
  if (take('bool')) resultType = 'bool';
  else if (take('Option')) {
    need('<');
    need(width);
    need('>');
    resultType = 'option';
  } else need(width);

  // A typed expression is a function of the slots in one call. No loops or function calls.
  const node = (type, run) => ({ type, run });
  function atom(math) {
    const t = token();
    if (take('(')) {
      const term = expr(math);
      need(')');
      return term;
    }
    if (take('!')) {
      const arg = typed(atom(math), 'bool', t);
      return node('bool', (env) => !arg.run(env));
    }
    if (!math && take('if')) {
      const condition = typed(expr(false), 'bool', t);
      need('{');
      const yes = expr(false);
      need('}');
      need('else');
      need('{');
      const no = typed(expr(false), yes.type, t);
      need('}');
      return node(yes.type, (env) => (condition.run(env) ? yes.run(env) : no.run(env)));
    }
    if (take('true') || take('false')) return node('bool', () => t.value === 'true');
    if (/^\d+$/.test(t.value)) {
      next();
      const n = BigInt(t.value);
      if (n > (math ? mathLimit : max)) fail('literal', t, String(math ? mathLimit : max));
      return node('number', () => n);
    }
    if (!names.has(t.value)) fail(t.value && /^\w/.test(t.value) ? 'unknown' : 'expression', t);
    next();
    const { index, type } = names.get(t.value);
    return node(type, (env) => env[index]);
  }
  function expr(math, min = 1) {
    const predicate = math ? 'claim' : 'bool';
    let left = atom(math);
    while (!math && take('.')) {
      const base = typed(left, 'number', token());
      const checked = take('checked_add');
      if (!checked && !take('wrapping_add')) fail('method');
      need('(');
      const other = typed(expr(false), 'number', token());
      need(')');
      left = node(checked ? 'option' : 'number', (env) => {
        const sum = base.run(env) + other.run(env);
        return checked ? (sum > max ? 'None' : 'Some(' + sum + ')') : sum % (max + 1n);
      });
    }
    while ((operators.get(token().value) ?? 0) >= min) {
      const t = next(),
        op = t.value,
        precedence = operators.get(op);
      if (!math && ['≡', '≠', '≤', '≥', '∧', '∨', '→'].includes(op)) fail('bodyOperator', t);
      const x = left,
        y = expr(math, precedence + (op === '→' ? 0 : 1));
      if (precedence <= 3) {
        typed(x, predicate, t);
        typed(y, predicate, t);
        if (precedence === 1) left = node(predicate, (env) => !x.run(env) || y.run(env));
        else if (precedence === 2) left = node(predicate, (env) => x.run(env) || y.run(env));
        else left = node(predicate, (env) => x.run(env) && y.run(env));
      } else {
        const equality = ['≡', '≠', '==', '!='].includes(op);
        if (!equality) typed(x, 'number', t);
        typed(y, x.type, t);
        const zero = { key: math ? 'mathZero' : 'zero', at: t.at };
        left = node(precedence === 4 ? predicate : 'number', (env) => {
          const a = x.run(env),
            b = y.run(env);
          if ((op === '/' || op === '%') && b === 0n) throw zero;
          const value = apply(op, a, b);
          if (precedence === 4) return value;
          if (value < 0n) {
            if (math) return 0n;
            throw { key: 'underflow', at: t.at, value: String(value) + ' < 0' };
          }
          if (value > (math ? mathLimit : max))
            throw {
              key: math ? 'capacity' : 'overflow',
              at: t.at,
              value: math ? undefined : String(value) + ' > ' + max,
            };
          return value;
        });
      }
    }
    return left;
  }
  const requires = [],
    ensures = [],
    body = [];
  const clause = (t) => {
    if (token().value !== '{') name();
    need('{');
    const test = typed(expr(true), 'claim', t);
    need('}');
    return { kind: t.value, at: t.at, run: test.run };
  };
  while (take('requires')) requires.push(clause(tokens[i - 1]));
  const resultSlot = add('result', resultType, token());
  while (take('ensures')) ensures.push(clause(tokens[i - 1]));
  names.delete('result');

  need('{');
  while (token().value === 'let' || token().value === 'prove') {
    const t = next();
    if (t.value === 'prove') {
      need('!');
      body.push(clause(t));
    } else {
      const tuple = take('(');
      const ids = [name()];
      if (tuple) {
        need(',');
        ids.push(name());
        need(')');
      }
      need('=');
      if (tuple) need('(');
      const values = [expr(false)];
      if (tuple) {
        need(',');
        values.push(expr(false));
        need(')');
      }
      ids.forEach((id, j) =>
        body.push({ kind: 'let', at: t.at, slot: add(id, values[j].type, t), run: values[j].run }),
      );
    }
    need(';');
  }
  const start = token();
  const result = typed(expr(false), resultType, start);
  need('}');
  need('');
  body.push({ kind: 'return', at: start.at, run: result.run, slot: resultSlot });
  return { fn, args, width, steps: [...requires, ...body, ...ensures] };
}

// Non-admitted inputs are skipped, never counted as successful tests.
export function call(program, a, b, explain = true) {
  const env = [BigInt(a), BigInt(b)];
  const steps = explain ? [] : null;
  let result;
  for (const step of program.steps) {
    let value;
    try {
      value = step.run(env);
    } catch (error) {
      if (!error.key) throw error;
      return { kind: ['capacity', 'mathZero'].includes(error.key) ? 'unknown' : 'fail', ...error, steps, result };
    }
    const { kind, at, slot } = step;
    if (steps) steps.push({ kind, at, value: String(value) });
    if (slot !== undefined) {
      env[slot] = value;
      if (kind === 'return') result = String(value);
    } else if (!value) {
      return { kind: kind === 'requires' ? 'skip' : 'fail', key: kind, at, steps, result };
    }
  }
  return { kind: 'pass', steps, result };
}

// Yield between batches so another edit can cancel a sweep before it finishes.
export function* sweep(program) {
  const per = program.args.length === 2 ? 256 : 1;
  const counts = { pass: 0, skip: 0, fail: 0, unknown: 0 };
  const first = {};
  for (let a = 0; a < 256; a++) {
    for (let b = 0; b < per; b++) {
      const { kind, key, at } = call(program, a, b, false);
      counts[kind]++;
      first[kind] ??= { a, b, key, at };
    }
    if (per > 1 && a % 16 === 15 && a !== 255) yield;
  }
  return { counts, first, total: 256 * per };
}

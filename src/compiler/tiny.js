// Compile a small expression to stack instructions, then run those instructions.
// Limiting each term to digits and the input to 12 digits keeps every result exact.
export function compile(source) {
  const input = source.replace(/\s/g, '');
  if (input.length > 23 || !/^\d(?:[+*]\d)*$/.test(input)) return null;
  const tokens = [...input];
  const ops = [];
  let at = 0;
  function atom() {
    const value = tokens[at++];
    ops.push(['PUSH', Number(value)]);
    return value;
  }
  // Parse the tighter multiplication groups before joining them with additions.
  function group(symbol, instruction, operand) {
    let left = operand();
    while (tokens[at] === symbol) {
      at++;
      const right = operand();
      left = `(${left} ${symbol} ${right})`;
      ops.push([instruction]);
    }
    return left;
  }
  const structure = group('+', 'ADD', () => group('*', 'MUL', atom));
  const stack = [];
  const trace = ops.map(([op, n]) => {
    if (op === 'PUSH') stack.push(n);
    else {
      const right = stack.pop(),
        left = stack.pop();
      stack.push(op === 'MUL' ? left * right : left + right);
    }
    return '[' + stack.join(', ') + ']';
  });
  return {
    tokens: tokens.join(' '),
    structure,
    code: ops.map((row) => row.join(' ')).join('\n'),
    trace: trace.join('\n'),
    answer: stack[0],
  };
}

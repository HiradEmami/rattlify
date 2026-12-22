// Code with colours: on the sign, on the cards and on the gate.
const CODE_COLOURS = { k: '#ff8db0', r: '#6fe3a8', t: '#7cc8ff', n: '#ff9a5c', f: '#ffc633', o: '#c9b3d6' }; // the same as in style.css

// The kinds of pieces, and how to find them. The names of the groups are the classes in style.css: .c-k, .c-r …
const CODE_PIECE = new RegExp(
  [
    String.raw`(?<space>\s+)`,
    String.raw`\b(?<r>requires)\b`,
    String.raw`\b(?<k>fn|if)\b`, // keywords
    String.raw`\b(?<t>u8|usize)\b`, // types
    String.raw`(?<n>\d+)`,
    String.raw`\b(?<f>cross|stampede|length|len)\b`, // functions
    String.raw`(?<name>[\p{L}_][\p{L}\d_]*)`,
    String.raw`(?<m>[≢≡≤×])`, // signs of mathematics
    String.raw`(?<o>[^\s\p{L}\d_≢≡≤×]+)`, // all other signs
  ].join('|'),
  'gu',
);
const PLAIN = ['space', 'name'];

// codePieces('x < 10') is [['', 'x'], ['', ' '], ['o', '<'], ['', ' '], ['n', '10']]
function codePieces(code) {
  return [...code.matchAll(CODE_PIECE)].map(({ 0: piece, groups }) => {
    const kind = Object.keys(groups).find((name) => groups[name] !== undefined);
    return [PLAIN.includes(kind) ? '' : kind, piece];
  });
}

const ESCAPED = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (sign) => ESCAPED[sign]);

const colourPieces = (code) =>
  codePieces(code)
    .map(([kind, piece]) => (kind ? `<span class="c-${kind}">${escapeHtml(piece)}</span>` : escapeHtml(piece)))
    .join('');

// In (10 ≤ x) × (x ≤ 40) a line may only break between the brackets
const colourLine = (line) =>
  line
    .split(/(\([^()]*≤[^()]*\))/)
    .map((part, i) => (i % 2 ? `<span class="nb">${colourPieces(part)}</span>` : colourPieces(part)))
    .join('');

// Several lines of code as HTML. One of them can be marked as wrong.
function codeHtml(codeLines, wrong = -1) {
  const html = codeLines.map((line, i) => {
    if (i !== wrong) return `<code>${colourLine(line)}</code>`;
    const indent = line.match(/^ */)[0];
    return `<code>${indent}<span class="wrong">${colourLine(line.trim())}</span></code>`;
  });
  return `<pre class="code">${html.join('')}</pre>`;
}

// The sign of a rule, and the two programs of the big stampede
const signCode = (rule) => codeHtml([`fn cross(${rule.signature})`, `  requires { ${rule.code} }`]);
const UNCHECKED_CODE = codeHtml(['fn stampede(x: u8) {', '  cross(x)', '}'], 1);
const CHECKED_CODE = codeHtml(['fn stampede(x: u8) {', '  if x < 200 { cross(x) }', '}']);

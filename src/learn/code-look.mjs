// How code looks in the course: Fira Code on a dark panel, with colours and line numbers, and long lines that go on in
// the next row instead of running off the screen. The text of the code never changes here, only the tags around it.
// What the classes look like is in style/code.css.

// Whoever writes a lesson marks only what can't be guessed. Types, numbers, signs and the names of functions are found
// by the rules below.
const MARKS = {
  '<b>': 'ck', // a keyword
  '<b class="g">': 'cg', // a keyword that starts a contract, in green
  '<span class="cl">': 'cl', // a contract: maths that never runs, in green
  '<i class="s">': 'cs', // a text
  '<i class="c">': 'cn', // a comment
  '<i class="a">': 'ca', // an attribute, such as #[total]
};

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const encoded = (text) => text.replace(/[&<>"]/g, (sign) => ENTITIES[sign]);
const decoded = (html) =>
  html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
// The text that a reader sees: no tags, and signs instead of entities
export const withoutTags = (html) => decoded(html.replace(/<[^>]+>/g, ''));

const span = (className, html) => `<span class="${className}">${html}</span>`;
// nb: stays in one piece, also at the end of a row
const name = (text) => (text.includes('-') && text.length < 31 ? span('nb', encoded(text)) : encoded(text));
const inOnePieceIfShort = (className, text) => span(text.length < 29 ? `${className} nb` : className, encoded(text));

// '<b>let</b> x' becomes [{ mark: 'ck', text: 'let' }, { mark: '', text: ' x' }]
function readMarks(html) {
  const pieces = [];
  let mark = '';
  let end = '';
  let bold = false;
  for (const part of html.split(/(<[^>]+>)/)) {
    if (!part.startsWith('<')) {
      if (part) pieces.push({ mark, text: decoded(part), bold });
    } else if (mark === 'cl' && (part === '<b>' || part === '</b>')) {
      bold = part === '<b>'; // a keyword inside a contract
    } else if (mark) {
      if (part !== end) throw new Error(`${part} stands inside another mark`);
      mark = '';
    } else {
      mark = MARKS[part];
      end = `</${part.match(/\w+/)[0]}>`;
      if (!mark) throw new Error(`${part} is not one of the marks for code: ${Object.keys(MARKS).join(' ')}`);
    }
  }
  if (mark) throw new Error(`${end} is missing`);
  return pieces;
}

// The same pieces, one list for each line of the code
function intoLines(pieces) {
  const lines = [[]];
  for (const piece of pieces) {
    piece.text.split('\n').forEach((text, i) => {
      if (i) lines.push([]);
      if (text) lines.at(-1).push({ ...piece, text });
    });
  }
  return lines;
}

const TYPE = /^([ui](8|16|32|64|128|size)|f32|f64|bool|char|str|ℕ|ℤ|\p{Lu}[\p{L}\p{N}_]*)$/u;
const TOKEN =
  /(?<number>\d[\d_]*(?:\.\d+)?)|(?<word>[\p{L}_][\p{L}\p{N}_]*(?:-[\p{L}\p{N}_]+)*[!?]?)|(?<space>\s+)|(?<sign>[^\s\p{L}\p{N}_]+)/gu;

// A sign like -> is never torn in two. A long chain may go on in the next row after ::, after an opening bracket, and
// before .method(
function colourSign(sign, before, after) {
  const callsMethod = /^[()]*\??\.$/.test(sign) && /^[\p{L}_][\p{L}\p{N}_]*(::<[^>]*>)?\(/u.test(after);
  if (callsMethod) return (sign.length > 1 ? span('cp nb', sign.slice(0, -1)) : '') + '<wbr>' + span('cp', '.');

  const dottedName = before.match(/[\p{L}\p{N}_.-]*$/u)[0] + after.match(/^[\p{L}\p{N}_.-]*/u)[0];
  if (sign === '.' && dottedName.length > 26) return '<wbr>' + span('cp', sign);

  const opensCall = sign.endsWith('(') && /[\p{L}\p{N}_!>]$/u.test(before) && /^[^\s)]/.test(after);
  return span(sign.length > 1 ? 'cp nb' : 'cp', encoded(sign)) + (sign === '::' || opensCall ? '<wbr>' : '');
}

// Rattle, Rust and AnTT. line.nameComes says that the next word is the name of what this line defines.
function colourCode(text, line) {
  return text.replace(TOKEN, (token, ...more) => {
    const { number, word, space } = more.at(-1);
    const at = more.at(-3);
    if (space) return token;
    if (token === '𝓁') return span('el', token); // a small letter in the maths font
    if (number) return span('cs', token);
    if (!word) return colourSign(token, text.slice(0, at), text.slice(at + token.length));
    if (line.nameComes) {
      line.nameComes = false;
      return span('cf', name(token));
    }
    if (token === 'λ') return span('ck', token);
    if (TYPE.test(token)) return span('ct', token);
    if (token.endsWith('!')) return span('cf', token);
    return name(token);
  });
}

// The inside of a contract is green, without other colours
const colourContract = (text) =>
  text.replace(TOKEN, (token, ...more) => (more.at(-1).word ? name(token) : encoded(token)));

// Build files and settings
function colourSettings(text) {
  const token =
    /(?<text>"[^"]*")(?=(?<key>:?))|(?<call>[\p{L}_]\w*)(?=\()|(?<word>[\p{L}_]\w*)|(?<space>\s+)|(?<sign>[^\s\p{L}_"]+)/gu;
  return text.replace(token, (found, ...more) => {
    const is = more.at(-1);
    if (is.text) return inOnePieceIfShort(is.key ? 'ct' : 'cs', found);
    if (is.call) return span('cf', found);
    if (is.word || is.space) return found;
    const goesOn = found.endsWith('(') && text[more.at(-3) + found.length];
    return span('cp', encoded(found)) + (goesOn ? '<wbr>' : '');
  });
}

// A terminal: the command, its switches, texts and addresses
function colourTerminal(text) {
  const token =
    /(?<text>"[^"]*")|(?<before>(?:^|&& |\| |\()\s*)(?<command>[\w./-]+)|(?<=\s)(?<flag>--?[a-z][\w-]*)|(?<address>https:\S+)|(?<hyphens>\w+(?:-\w+)+)/g;
  return text.replace(token, (found, ...more) => {
    const is = more.at(-1);
    if (is.hyphens) return name(found);
    if (is.address) return encoded(found).replace(/([^/])\/(?=[^/])/g, '$1/<wbr>');
    if (is.text) return inOnePieceIfShort('cs', found);
    if (is.flag) return span('ca nb', found);
    return encoded(is.before) + span('cf', is.command);
  });
}

// What the compiler says: error: …, note: …, and the code it points at, with line numbers at the side
function colourError(text) {
  const start = text.match(/^(error|note)(:.*)$/);
  if (start) return span(start[1] === 'error' ? 'ck' : 'ct', start[1]) + withAttributes(start[2]);
  return text.replace(/^(\s*(?:-->|\d*\s*\|))(.*)$/, (_, side, rest) => {
    const pointsAtSomething = /^[\s^]+$/.test(rest);
    return span('cn', encoded(side)) + (pointsAtSomething ? span('ck', rest) : encoded(rest));
  });
}

// Attributes such as #[total] in a comment or a message stay in one piece if they are short
const withAttributes = (text) =>
  text
    .split(/(#!?\[[^\]]*\])/)
    .map((part) => (/^#!?\[/.test(part) && part.length < 29 ? span('nb', encoded(part)) : encoded(part)))
    .join('');

// A folder with its files, and what each is for
const colourTree = (text) => text.replace(/^(\s*\S+\s{2,})(.*)$/, (_, file, use) => file + span('cn', encoded(use)));

// How each look colours the pieces that the writer didn't mark
const COLOURS = {
  code: colourCode,
  settings: colourSettings,
  terminal: colourTerminal,
  error: colourError,
  tree: colourTree,
  plain: encoded,
};

// In AnTT the name that a line defines stands first, after "abbrev", "pub" or "ruleset"
const DEFINES = /^(?:(?:abbrev|pub|ruleset) )*(?!(?:from|use|mod|unfolding|elim)\b)[\p{L}_][^=:]*(?: : | = )/u;
const BEFORE_A_DEFINED_NAME = /^(?:(?:abbrev|pub|ruleset) ?)*$/;

function colourLine(pieces, lineText, { look, antt }) {
  const defines = antt && DEFINES.test(lineText);
  const isContract = (piece) => piece?.mark === 'cl';
  const line = { nameComes: false };
  let before = '';
  let html = '';
  pieces.forEach((piece, i) => {
    const { mark, text, bold } = piece;
    if (look === 'code' && !mark) {
      const [space] = text.match(/^ +(?=\S)/) ?? [''];
      line.nameComes = /\bfn $/.test(before + space) || (defines && BEFORE_A_DEFINED_NAME.test(before));
    }
    if (isContract(piece)) {
      // Pieces of one contract that stand next to each other share one green box
      if (!isContract(pieces[i - 1])) html += '<span class="cl">';
      html += bold ? `<b>${encoded(text)}</b>` : colourContract(text);
      if (!isContract(pieces[i + 1])) html += '</span>';
    } else if (mark === 'cn') html += span('cn', withAttributes(text));
    else if (mark === 'ca') html += inOnePieceIfShort('ca', text);
    else if (mark) html += span(mark, encoded(text));
    else html += COLOURS[look](text, line);
    before += text;
  });
  return look === 'code' ? keepBrackets(html) : html;
}

// No row starts with a lonely closing bracket, and none ends with a bracket that has just opened
const keepBrackets = (html) =>
  html
    // a contract with a ; or , behind it may be torn, so that the sign doesn't stand alone
    .replace(
      /<span class="cl">(?=(?:(?!<span class="c)[\s\S])*?<\/span><span class="cp">[;,]<)/g,
      '<span class="cl on">',
    )
    .replace(/([{[](?:<\/span>)?) (?=\S)/g, '$1<span class="nb"> </span>')
    .replace(/ (?=(?:<span class="c[lp](?: nb)?">)?[}\]{][\]});,]*(?:<\/span>)*$)/, '<span class="nb"> </span>')
    .replace(/(\S) (?=(?:<span class="cp(?: nb)?">)?[}\]])/g, '$1<span class="nb"> </span>');

// How far the next rows of a long line are moved in: under its first word and a little further
function indentOf(lineText, look, hang) {
  if (look === 'tree') return (lineText.match(/^\s*\S+\s{2,}/) ?? [''])[0].length;
  return lineText.search(/\S|$/) + hang;
}

// html is the inside of a <pre> in a lesson. look is one of COLOURS. antt: is it AnTT?
// hang: how many letters the next rows of a long line are moved in
export function codeLook(html, { look, antt = false, hang = 2 }) {
  const lines = intoLines(readMarks(html));
  const texts = lines.map((pieces) => pieces.map((piece) => piece.text).join(''));
  const numbered = (look === 'code' || look === 'settings') && lines.length > 1;
  let slides = false;

  const rows = lines.map((pieces, n) => {
    const text = texts[n];
    // Arrows and columns that point at something must not move, so those lines slide sideways instead
    const keep = look === 'error' && !/^(error|note):/.test(text);
    if (keep && text.length > 30) slides = true;
    const end = n < lines.length - 1 ? '\n' : '';
    const inside = colourLine(pieces, text, { look, antt }) + end;
    return `<span class="l${keep ? ' keep' : ''}"><span style="--i:${indentOf(text, look, hang)}">${inside}</span></span>`;
  });

  const made = `<pre${numbered ? ' class="num"' : ''}${slides ? ' tabindex="0"' : ''}><code>${rows.join('')}</code></pre>`;
  if (withoutTags(made) !== withoutTags(html)) throw new Error('the colours changed the code');
  return made;
}

// Every sign in the code that isn't a plain letter, such as ≡ or ℕ. The usual font files leave these out, so they have
// to be asked for by name. The words of a translated comment don't count: they have fonts of their own.
const isSign = (letter) => letter > '\x7f' && /[\p{Script=Common}\p{Script=Greek}]/u.test(letter);
export function signsInCode(html) {
  const signs = new Set();
  for (const [, code] of html.matchAll(/<code[^>]*>([\s\S]*?)<\/code>/g)) {
    for (const sign of withoutTags(code)) if (isSign(sign)) signs.add(sign);
  }
  return [...signs].sort().join('');
}

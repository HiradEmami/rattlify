// Gives code its colours. Every class stands for a kind of word, and style.css says which colour it has:
//   ck a word of the language   ct a type            cf a name that this line defines   cn a comment
//   cs a text in quotes         ca a mark, #[total]  cp brackets and the like           cm a sign of logic
//   cd a number                 cg a word that starts a contract                        cl the contract itself
// Paper has fewer colours than a screen. cf, cg, cl and cd are only for screens (see paper.js).

export const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const KEYWORD =
  /^(pub|fn|if|else|for|in|while|let|mut|return|use|from|abbrev|mod|where|as|ensures|requires|panics_only_if|total_if|ghost|prove!|record|elim|struct|impl|λ|load|True|False)$/;
const CONTRACT_WORD = /^(ensures|requires|panics_only_if|total_if|ghost|prove!)$/;
const TYPE = /^(u8|u16|u32|u64|usize|i32|i64|bool|f64|str|ℕ|ℤ|Bool|Float|\p{Lu}\p{Ll}[\p{L}\p{N}]*|T)$/u;
const LOGIC = /[≡≢≤≥→×⊎¬∷↦⊤⊥]/;
const SMALL_LOGIC = /^[×¬]$/; // these are hard to see, so they are drawn bigger

// What code is made of. The first one that fits counts.
const TOKEN = new RegExp(
  [
    /(?<comment>\/\/ .*|# .*)/,
    /(?<string>"[^"]*")/,
    /(?<mark>#!?\[[^\]]*\])/,
    /(?<word>[\p{L}_][\p{L}\p{N}_]*(?:-[\p{L}\p{N}_]+)*[!?]?)/u,
    /(?:[^\s\p{L}"]+?(?=[\s\p{L}"#]|$))/u,
  ]
    .map((part) => part.source)
    .join('|'),
  'gu',
);

// The braces after one of these are a contract
const BEFORE_CONTRACT = /(?:ensures(?: \w+)?|requires|panics_only_if|total_if|prove!|ghost \w+(?::| =)) $/;

// Does this line of AnTT define something? Then it starts with the new name: "larger x y = …"
const DEFINITION = /^(?:(?:abbrev|pub|ruleset) )*(?!(?:from|use|mod|elim)\b|loop-)[\p{L}_][^=:]*(?: : | = )/u;
const BEFORE_NAME = /^(?:(?:abbrev|pub|ruleset) ?)*$/;
const WORD_BEFORE_NAME = /^(?:abbrev|pub|ruleset)$/;

const span = (className, html) => `<span class="${className}">${html}</span>`;

const withNumbers = (text) => escapeHtml(text).replace(/\d[\d_]*(?:\.\d+)?/g, (number) => span('cd', number));

const wordClass = (word) => {
  if (CONTRACT_WORD.test(word)) return 'ck cg';
  if (KEYWORD.test(word)) return 'ck';
  if (TYPE.test(word)) return 'ct';
  return word.includes('-') ? 'nb' : ''; // a name with a hyphen stays on one line
};

const signClass = (sign) => {
  if (!LOGIC.test(sign)) return 'cp';
  return SMALL_LOGIC.test(sign) ? 'cm big' : 'cm';
};

// line says what is known about the line that the code is from:
//   awaitsName    it defines something, and the name hasn't come yet
//   namesOfCalls  a name in front of a bracket gets the colour of a definition, as in BUILD.bazel
function colour(code, line = {}) {
  return code.replace(TOKEN, (token, ...more) => {
    const { comment, string, mark, word } = more.at(-1);
    const at = more.at(-3);

    if (comment) return span('cn', escapeHtml(token));
    if (string) return span('cs', escapeHtml(token));
    if (token === '𝓁') return span('el', token);
    if (mark) return span('ca', escapeHtml(token));
    if (!word) {
      const kind = signClass(token);
      return span(kind, kind === 'cp' ? withNumbers(token) : escapeHtml(token));
    }

    const before = code.slice(0, at);
    const isFunction = /\bfn $/.test(before);
    const isCall = line.namesOfCalls && code[at + token.length] === '(';
    const isDefined = line.awaitsName && BEFORE_NAME.test(before) && !WORD_BEFORE_NAME.test(token);
    if (isFunction || isCall || isDefined) {
      line.awaitsName = false;
      return span(KEYWORD.test(token) ? 'ck cf' : 'cf', escapeHtml(token));
    }
    const kind = wordClass(token);
    return kind ? span(kind, escapeHtml(token)) : escapeHtml(token);
  });
}

// The same, with a box around what is promised: ensures { … }
const colourWithContracts = (code, line) =>
  code
    .split(/(\{[^}]*\})/)
    .map((piece, i, all) => {
      const isContract = i % 2 && BEFORE_CONTRACT.test(all[i - 1]);
      return isContract ? span('cl', colour(piece)) : colour(piece, line);
    })
    .join('');

// Longer code, line by line. --i is how far a line is indented, so that it goes on a bit further to the right if it has
// to break. What stands between ⟦ and ⟧ stays on one line; the long pieces (w) only where there is room for them.
export const codeLines = (code, language) =>
  code
    .split('\n')
    .map((text) => {
      const line = { awaitsName: language === 'antt' && DEFINITION.test(text), namesOfCalls: language === 'bazel' };
      const html = text
        .split(/[⟦⟧]/)
        .map((piece, i) =>
          i % 2 ? span(piece.length < 16 ? 'nb' : 'w', colour(piece)) : colourWithContracts(piece, line),
        )
        .join('');
      const indent = text.search(/\S|$/) + 2;
      return `<span class="l"><span style="--i:${indent}">${html}\n</span></span>`;
    })
    .join('');

// The short code in a table. What is between brackets stays on one line, and so do options such as --only
export function shortCode(code) {
  if (code.startsWith('#')) return colour(code);
  const line = { awaitsName: DEFINITION.test(code) };
  return code
    .split(/(\{[^}]*\};?|\([^)]*\)|--[a-z]+|\|.*)/)
    .map((piece, i, all) => {
      if (i % 2 === 0) return colour(piece, line);
      if (piece.startsWith('--')) return span('nb cd', colour(piece));
      if (!BEFORE_CONTRACT.test(all[i - 1])) return span('nb', colour(piece));
      const [, contract, rest] = piece.match(/^(\{[^}]*\})(.*)$/);
      return span('nb', span('cl', colour(contract)) + colour(rest));
    })
    .join('')
    .replace(/^(bazel|rattle)(?= )/, (command) => span('cf', command));
}

// All code on the cheat sheet, once for every language. The words that explain it stand in text/en.mjs under the same
// names: the row `requires` of the part `promises` is explained in parts.promises.rows.requires.
//
// The parts stand here in the order in which they follow each other on paper. GROUPS below is the order on a screen.
// The names of parts and groups are also their addresses (cheatsheet/#promises), so they are the same in every language.
//
// lesson: the lesson of the course that explains this part
// content: what is in the part, from top to bottom. Each piece is one of these:
//   { rows }                      a table: code on the left, what it means on the right
//   { file, language, code }      a longer piece of code under the name of its file
//   { caption, language, code }   the same with a title from the text file
//   { note, onScreen }            a paragraph from the text file, and one more in front of it that paper leaves out
//   { checklist }                 the list of checks from the text file
//   { signs }                     the buttons that copy a sign
//
// A row is a piece of code, or a list of them if they share one explanation, or an object:
//   code   the same as above
//   wide   too long for the left half: the explanation stands below
//   signs  what it is called in other programming languages. The search finds the row with these signs.
//   codeFromText   a comment, so the text file has the code too
//
// look: the style of a table. "path" is for names of files, "tall" puts every explanation below its code, and "plain"
// leaves out the colours.
//
// In longer code, ⟦ and ⟧ mark what should stay on one line. They are not shown.

export const PARTS = {
  'one-function-three-files': {
    lesson: 'first-spec',
    content: [
      {
        file: 'src/lib.rt',
        language: 'rattle',
        code: `#[total]
pub fn max(x: u8, y: u8) -> u8
    ensures { result ≡ specs.larger x y }
{
    if x < y { y } else { x }
}`,
      },
      {
        file: 'specs/Lib.antt',
        language: 'antt',
        code: `from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond

abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x`,
      },
      {
        file: 'proofs/Lib.antt',
        language: 'antt',
        code: 'pub from Rattle.core.specs.Lemmas.Auto use auto as default_tactic',
      },
      { note: 'threeFiles' },
    ],
  },

  promises: {
    lesson: 'more-clauses',
    content: [
      {
        rows: {
          requires: 'requires { P }',
          ensures: 'ensures { Q }',
          ensuresWithName: 'ensures sum { Q }',
          panicsOnlyIf: 'panics_only_if { P }',
          totalIf: 'total_if { P }',
          ghost: 'ghost limit: { ℕ }',
          prove: 'prove! { P };',
        },
      },
      { note: 'order' },
    ],
  },

  'marks-above-a-function': {
    lesson: 'marks',
    content: [
      {
        rows: {
          noMark: { codeFromText: true },
          neverPanics: '#[never_panics]',
          total: '#[total]',
          unconfined: '#[unconfined]',
          totalFile: '#![total]',
          partial: '#[partial]',
          deriveDrop: '#[derive(Drop)]',
        },
      },
    ],
  },

  'names-in-a-contract': {
    lesson: 'old-new-now',
    content: [
      {
        rows: {
          result: 'result',
          value: 'x',
          now: 'x.now',
          old: 'x.old',
          new: 'x.new',
          length: 'length xs',
          specs: 'specs.f',
          types: 'types.LIMIT',
          quoted: '«data»',
        },
      },
    ],
  },

  'what-a-contract-sees': {
    lesson: 'values-in-clauses',
    content: [
      {
        rows: {
          unsigned: ['u8', 'u32', 'usize'],
          signed: ['i32', 'i64'],
          bool: 'bool',
          list: ['Vec<T>', '[T; 4]', '&[T]'],
          string: ['String', '&str'],
          pair: '(A, B)',
          box: 'Box<T>',
        },
      },
    ],
  },

  'saying-it-in-logic': {
    lesson: 'propositions',
    content: [
      {
        rows: {
          equal: { code: 'a ≡ b', signs: '== = ===' },
          notEqual: { code: 'a ≢ b', signs: '!= <> /=' },
          less: { code: ['a < b', 'a ≤ b'], signs: '<= >= > <' },
          and: { code: 'A × B', signs: '&&' },
          or: { code: 'A ⊎ B', signs: '||' },
          implies: { code: 'A → B', signs: '=> ->' },
          not: { code: '¬ A', signs: '!' },
          forAll: '(i : ℕ) → P',
          exists: '(i : ℕ) × P',
          trueAndFalse: ['⊤', '⊥'],
        },
      },
    ],
  },

  'antt-the-language-of-specs': {
    lesson: 'antt-basics',
    content: [
      {
        rows: {
          call: 'f x y',
          brackets: 'max (a + 1) b',
          spaces: 'a + b',
          lambda: 'λ n. n + 1',
          cond: 'cond test a b',
          compare: ['ltb a b', 'leb', 'eqb'],
          cons: { code: 'x ∷ rest', signs: '::' },
          append: 'xs ++ [ x ]',
          elim: { code: 'elim c [ true ↦ a | false ↦ b ]', signs: '=>', wide: true },
          abbrev: { code: 'abbrev pub f : ℕ → ℕ', wide: true },
          importInSpecs: { code: 'from A use b, c', wide: true },
          importInCode: { code: 'ghost { from A use b };', wide: true },
          importNumbers: { code: 'from Prim.Native.Nat use ℕ, ◌+◌, ◌≤◌', wide: true },
          importLength: { code: 'from native.List use length', wide: true },
        },
      },
    ],
  },

  'rattle-asks-for-a-proof-here': {
    lesson: 'every-plus',
    content: [
      {
        rows: {
          arithmetic: ['a + b', 'a - b', 'a * b'],
          division: ['a / b', 'a % b'],
          shift: ['a << n', 'a >> n'],
          index: 'a[i]',
          range: '&a[i..j]',
          cast: 'n as u8',
          floats: 'x + y',
        },
      },
      { note: 'mayNotFit' },
    ],
  },

  tactics: {
    lesson: 'which-tactic',
    content: [
      {
        rows: {
          refl: 'refl',
          omega: 'omega',
          grind: 'grind',
          grindQf: 'grind_qf',
          rewrite: 'rw lemma',
          simp: 'simp (a, b)',
          omegaWithFacts: 'omega (a, b)',
          hole: '?',
        },
      },
    ],
  },

  'a-loop-and-its-invariant': {
    lesson: 'count-loop',
    content: [
      {
        caption: 'specs',
        language: 'antt',
        code: `abbrev pub above : ℕ → List ℕ → ℕ
above _ [] = 0
above limit (x ∷ rest) = cond (ltb limit x) 1 0 + above limit rest`,
      },
      {
        file: 'src/lib.rt',
        language: 'rattle',
        code: `#[total]
fn count_above(readings: &[u32], limit: u32) ⟦-> usize⟧
    ensures { result ≡ specs.above limit readings.now }
{
    let mut count = 0;
    for &x in readings {
        if x > limit {
            count += 1;
        }
    }
    count
}`,
      },
      {
        file: 'proofs/Invariants.antt',
        language: 'antt',
        code: `from RattleGenerated.Prelude use ThisTarget
mod invariants ⦃this_target : ThisTarget⦄ where

from Rattle.spikes.crate.given use count_above-given
from Rattle.spikes.specs use above
from Prim.Native.Nat use ℕ, ◌+◌, ◌-◌, ◌≤◌
from native.List use length, take
from std.Path use ◌≡◌

abbrev pub count_above {𝓁} : count_above-given ⟦{𝓁, _}⟧
count_above = record {
  loop-x = λ now. ⟦(now.count + above now.limit now.x-iterator⟧ ⟦≡ above now.limit now.readings.now)⟧ ⟦× (now.count + length now.x-iterator⟧ ⟦≤ length now.readings.now);⟧
}`,
      },
      { note: 'names', onScreen: 'inWords' },
      { caption: 'measure', language: 'antt', code: 'loop-i-measure = λ now. length now.items - now.i;' },
      { note: 'measure' },
    ],
  },

  'a-type-with-a-rule': {
    lesson: 'invariants-models',
    content: [
      {
        file: 'src/lib.rt',
        language: 'rattle',
        code: `use std::marker::Model;

#[derive(Drop)]
pub struct Even {
    n: u8,
    ghost even: { n % 2 ≡ 0 },
}

impl Model for Even {
    ghost Value = { ℕ };
    ghost Even = { λ n. n };
}`,
      },
      { note: 'rule' },
    ],
  },

  'files-of-a-project': {
    lesson: 'new-project',
    content: [
      {
        look: 'path',
        rows: {
          main: 'src/main.rt',
          specs: 'specs/Lib.antt',
          proofs: 'proofs/Lib.antt',
          invariants: 'proofs/Invariants.antt',
          build: 'BUILD.bazel',
          module: 'MODULE.bazel',
          bazelVersion: '.bazelversion',
        },
      },
      {
        file: 'BUILD.bazel',
        language: 'bazel',
        code: `load("@rattle//bazel:rules.bzl", "rattle_binary")

rattle_binary(
    name = "program",
    deps = ["@rattle//library/std"],
)`,
      },
    ],
  },

  commands: {
    lesson: 'daily-commands',
    content: [
      {
        look: 'tall',
        rows: {
          dev: 'bazel run //PACKAGE:NAME.dev',
          devOnly: 'bazel run //PACKAGE:NAME.dev -- --only PREFIX',
          devTests: 'bazel run //PACKAGE:NAME.tests.dev',
          build: 'bazel build //PACKAGE:NAME',
          run: 'bazel run //PACKAGE:NAME',
          test: 'bazel test //PACKAGE:TEST',
          unproved: 'rattle build --unproved …',
        },
      },
    ],
  },

  'when-it-doesnt-work': {
    lesson: 'error-table',
    content: [
      {
        look: 'tall plain',
        rows: {
          staysOpen: 'result ≡ specs.f a',
          notAField: 'loop-i is not a field',
          mixedNumbers: 'expected type ℕ, but this has type ℤ',
          boolAsType: 'expected type Type ?ℓ0, but this has type Bool',
          lost: "a value that can't be dropped is lost here",
          unconfined: 'mark the function #[unconfined]',
          omegaFails: 'omega: the goal does not follow from what it read',
        },
      },
      { note: 'nameNotFound' },
      {
        file: 'proofs/Lib.antt',
        language: 'antt',
        code: `from Rattle.core.specs.Lemmas.Auto use auto
from std.List use append-nil, append_assoc

pub ruleset default_tactic = (auto, append-nil, append_assoc)`,
      },
    ],
  },

  'before-you-call-it-done': { lesson: 'weak-contracts', content: [{ checklist: true }] },

  'signs-to-copy': {
    lesson: 'antt-basics',
    signs: '== != <= >= && || ! => -> ::',
    content: [
      {
        signs: {
          equals: '≡',
          notEqual: '≢',
          atMost: '≤',
          arrow: '→',
          and: '×',
          or: '⊎',
          not: '¬',
          lambda: 'λ',
          cons: '∷',
          mapsTo: '↦',
          always: '⊤',
          never: '⊥',
          nat: 'ℕ',
          int: 'ℤ',
          input: '◌',
          instance: '⦃ ⦄',
          name: '« »',
          level: '𝓁',
          chain: '∙',
        },
      },
    ],
  },
};

// The parts as they stand on a screen. On paper the groups vanish.
export const GROUPS = {
  'write-it': [
    'one-function-three-files',
    'promises',
    'marks-above-a-function',
    'names-in-a-contract',
    'a-type-with-a-rule',
  ],
  'say-it': ['what-a-contract-sees', 'saying-it-in-logic', 'antt-the-language-of-specs', 'signs-to-copy'],
  'prove-it': ['rattle-asks-for-a-proof-here', 'tactics', 'a-loop-and-its-invariant'],
  'build-it': ['files-of-a-project', 'commands', 'when-it-doesnt-work', 'before-you-call-it-done'],
};

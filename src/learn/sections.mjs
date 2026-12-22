// The course in order: its sections, the lessons of each section, and how many minutes it takes to read them.
// The words are somewhere else: the titles in text/<language>.mjs, each lesson in lessons/<language>/<its id>.html.
export const SECTIONS = {
  start: { 'what-is-rattle': 3, 'first-contract': 4, 'honest-limits': 2, 'how-to-use': 3 },
  setup: { 'what-you-need': 2, 'build-compiler': 2, 'first-run': 2, 'new-project': 2, 'daily-commands': 2 },
  rust: { 'rust-basics': 5, ownership: 2, 'rust-dialect': 3, 'bank-program': 3, 'rust-practice': 2 },
  contracts: { ensures: 2, requires: 2, 'old-new-now': 3, marks: 2, 'more-clauses': 2, 'weak-contracts': 3 },
  specs: { 'antt-basics': 3, 'values-in-clauses': 3, 'first-spec': 3, 'lists-recursion': 4, propositions: 4 },
  proofs: {
    'goals-and-answers': 3,
    'default-tactic': 2,
    'which-tactic': 3,
    holes: 3,
    'prove-macro': 2,
    'prove-min': 2,
  },
  arithmetic: { 'every-plus': 3, 'three-answers': 2, 'average-practice': 2 },
  loops: { 'why-invariants': 2, 'count-loop': 5, 'while-measure': 3, induction: 5, 'loop-practice': 3 },
  ownership: { 'linear-types': 3, consuming: 2, 'mut-contracts': 2 },
  types: { 'invariants-models': 3, 'ghost-traits': 2, 'generics-closures': 2 },
  advanced: { 'io-contracts': 2, 'threads-locks': 2, 'async-cancel': 2, 'floats-simd': 2, 'unsafe-code': 2 },
  trouble: { 'read-errors': 2, 'open-goals': 3, 'error-table': 3 },
  trust: { 'trusted-base': 3, misleading: 3, 'axioms-and-ffi': 2 },
  project: {
    'capstone-brief': 2,
    'capstone-code': 3,
    'capstone-invariants': 3,
    'capstone-proof': 5,
    'case-studies': 3,
  },
  finish: { 'final-quiz': 2, 'cheat-sheet': 3, glossary: 5, 'next-steps': 3 },
};

// Section 1 stands on a bridge at noon and section 15 at sunrise: three sections to each of the five hours of the day
export const hourOf = (section) => Math.ceil(section / 3);

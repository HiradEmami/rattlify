// All words of the cheat sheet. To translate it, copy this file to <language>.mjs, such as fr.mjs, and translate what
// stands in quotes. The names before the colons stay as they are.
//
// `code` in backticks is code: leave it as it is. The same goes for the names of files, for Rattle, AnTT and for signs
// such as ≡. The code that a text explains is in ../data/parts.mjs under the same name.
//
// Keep it short. The printed sheet has only two pages, and they are full. If a language needs more room, the PDF gets
// smaller letters, and `node src/cheatsheet/pdf.mjs` tells you how small.
import { plural } from '../../shared/plural.mjs';

export default {
  // The title of the page and of the PDF
  title: 'Rattle cheat sheet',
  // For search engines, at most about 160 letters
  description:
    'The Rattle language in one place: promises, marks, logic, tactics, loops, commands, common errors, and the signs to copy. Made to be printed.',
  // Read aloud for the list of languages
  languages: 'Languages',

  top: {
    heading: 'Rattle cheat sheet',
    intro: 'What you look up again and again, all in one place. Keep it open while you work, or take it with you.',
    startPage: 'Start page',
    // Two labels on small papers that hang on a line: at most about 12 and 22 letters
    download: 'Download PDF',
    posters: 'Poster or mouse pad',
  },

  // The bar with the search field and the list of parts
  bar: {
    // Stands in front of the field and on the button next to it: one short word each
    find: 'Find',
    parts: 'Parts',
    // Grey in the empty field, at most about 18 letters
    example: 'for example: loop',
    showEverything: 'Show everything',
    closest: 'Nothing here has all of these words. This comes closest:',
  },

  // Four groups of parts. They are also in the list on the left: at most about 20 letters
  groups: { 'write-it': 'Write it', 'say-it': 'Say it', 'prove-it': 'Prove it', 'build-it': 'Build it' },

  // The link next to every title, and what is read aloud for it
  lesson: 'Lesson',
  lessonAbout: (part) => `Lesson: ${part}`,
  // The button above a piece of code
  copy: 'Copy',

  // The sixteen parts, in the order in which they stand on paper.
  //
  // title        at most about 30 letters, because it is in the list on the left too
  // says         what the code means. It starts the answer at once, without "this is"
  // search       words that people may type to find this part or row. Nobody sees them, so don't translate them one by
  //              one: think of what people who speak your language would type. Small letters, with spaces in between.
  //              Keep English words that programmers use in your language too. Signs such as == are there already.
  // searchFirst  the same, but a part with such a word comes before all others
  parts: {
    'one-function-three-files': {
      title: 'One function, three files',
      search:
        'example examples hello world first simple beginner basic basics begin together spec specs proof max maximum',
      notes: {
        threeFiles:
          'The code, what you promise, and the proof. This one line lets a tactic try every goal. If one stays open, you prove it by hand. The official example does that for `max`, without this line.',
      },
    },

    promises: {
      title: 'Promises',
      search:
        'contract contracts promise clause clauses spec specs specification guarantee precondition postcondition condition check',
      rows: {
        requires: {
          says: 'Whoever calls the function proves P.',
          search: 'precondition before input argument condition',
        },
        ensures: { says: 'Q is true when the function returns.', search: 'postcondition after output return result' },
        ensuresWithName: { says: 'The same, with a name of its own.' },
        panicsOnlyIf: { says: 'It can only panic if P is true.', search: 'panic crash' },
        totalIf: { says: 'It surely ends if P is true.', search: 'terminate termination halt finish' },
        ghost: { says: 'A value that only contracts see. The caller picks it.', search: 'variable parameter' },
        prove: {
          says: 'Inside the body: prove P here, and use it further down.',
          search: 'assert assertion fact step',
        },
      },
      notes: {
        order:
          'All but `prove!` stand between the signature and the body, in any order. You can have several `requires` and `ensures`. If a clause has more than one line, it starts below its `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Marks above a function',
      search: 'mark attribute attributes annotation annotations tag',
      rows: {
        noMark: {
          // A comment in the code: the words after // are translated
          code: '// no mark',
          says: 'May panic or run forever, but memory is safe. It can’t print, unless the crate has `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Doesn’t panic.', search: 'panic crash safe' },
        total: { says: 'Doesn’t panic, and it ends.', search: 'terminate termination halt infinite forever' },
        unconfined: {
          says: 'May print with `println!`, read files and exit.',
          search: 'printing output input io hello',
        },
        totalFile: { says: 'At the top of the main file: all functions are total.' },
        partial: { says: 'This function doesn’t have to be total, even under `#![total]`.' },
        deriveDrop: {
          says: 'On a type: you may throw its values away. Without it, each one has to be used up.',
          search: 'destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Names in a contract',
      search: 'name variable variables value values',
      rows: {
        result: {
          says: 'What the function returns. Parts of a pair are `result.0` and `result.1`.',
          search: 'return returns output',
        },
        value: { says: 'The value itself, if it isn’t a `&`.' },
        now: { says: 'What a `&` points to.', search: 'reference pointer borrow borrowed dereference' },
        old: {
          says: 'What a `&mut` pointed to at the call.',
          search: 'old before previous first mutable reference borrow',
        },
        new: { says: 'What is there when the borrow ends.', search: 'after changed mutable reference borrow' },
        length: {
          says: 'How long a list is, and never `xs.len()`. For a `&`, write `length xs.now`.',
          search: 'len size count many items elements vec vector array slice',
        },
        specs: { says: 'Your own `f` from `specs/Lib.antt`.' },
        types: { says: 'The constant `LIMIT` in your code.', search: 'const' },
        quoted: {
          // data, open and record are words of the language AnTT: leave them
          says: 'A parameter that is named like an AnTT word, such as data, open or record.',
          search: 'reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'What a contract sees',
      search: 'type types number numbers integer integers kind convert',
      rows: {
        unsigned: {
          says: 'ℕ, the numbers from 0 up. Careful: `3 - 5` is 0.',
          search: 'integer integers unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, with signs of its own: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'integer integers int signed negative minus',
        },
        bool: { says: 'Bool, which is a value. Write `result ≡ true`.', search: 'boolean true false' },
        list: {
          says: 'A list. For a `&`, add `.now`.',
          search: 'array arrays vector slice slices lists element elements',
        },
        string: { says: 'A list of its bytes. For a `&`, add `.now`.', search: 'strings text characters' },
        pair: { says: 'A pair, with `.0` and `.1`.', search: 'tuple tuples' },
        box: { says: 'Just the T.', search: 'pointer heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Saying it in logic',
      search: 'logic formula formulas proposition math maths',
      rows: {
        equal: { says: 'They are equal.', search: 'same equals equality' },
        notEqual: { says: 'They are not equal.', search: 'different unequal inequality' },
        less: {
          says: 'Less than. At most. For “at least”, turn it round: `b ≤ a`.',
          search: 'smaller greater bigger larger more fewer least compare comparison between number numbers',
        },
        and: { says: 'A and B.', search: 'and both conjunction' },
        or: { says: 'A or B.', search: 'or either disjunction' },
        implies: { says: 'If A, then B.', search: 'if implies implication when' },
        not: { says: 'A is false.', search: 'not negation' },
        forAll: {
          says: 'P is true for every number i.',
          search: 'forall for all each any everything element elements quantifier',
        },
        exists: {
          says: 'There is a number i for which P is true.',
          search: 'exists exist some element elements quantifier',
        },
        trueAndFalse: { says: 'Always true. Never true.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, the language of specs',
      search: 'spec specs syntax language',
      rows: {
        call: { says: 'Calls f with x and y, without commas.', search: 'apply argument arguments function' },
        brackets: { says: 'Longer inputs go in brackets.' },
        spaces: { says: 'Spaces matter. `a+b` is one name.' },
        lambda: { says: 'A small function without a name.', search: 'lambda anonymous closure' },
        cond: { says: 'a if the test is true, and b if not.', search: 'if else condition' },
        compare: {
          says: 'Less than, at most and equal, as a Bool.',
          search: 'compare comparison smaller number numbers',
        },
        cons: { says: 'A list that starts with x.', search: 'cons head first tail' },
        append: {
          says: 'Joins two lists. Mind the spaces in `[ x ]`.',
          search: 'append concat concatenate add push join end',
        },
        elim: { says: 'Looks at each case, like `match`.', search: 'cases pattern if' },
        abbrev: {
          says: 'Starts a definition that contracts can use and proofs can look into.',
          search: 'define definition function',
        },
        importInSpecs: { says: 'Imports. In an `.antt` file, even ℕ needs one.', search: 'import' },
        importInCode: { says: 'Imports in an `.rt` file.', search: 'import' },
        importNumbers: { says: 'Numbers and their signs. `◌` marks where an input goes.', search: 'import plus' },
        importLength: {
          says: 'Not from `std.List`, because that one doesn’t fit a contract.',
          search: 'import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle asks for a proof here',
      searchFirst: 'prove proof proofs proving',
      search: 'overflow panic panics crash integer integers number numbers automatic obligation obligations goal goals',
      rows: {
        arithmetic: {
          says: 'The result fits in the type, so there is no overflow. The same goes for `-a`.',
          search: 'overflow underflow too big large add plus minus subtract multiply times arithmetic sum',
        },
        division: {
          says: 'b isn’t zero, and the result of `a / b` fits.',
          search: 'divide division divisor remainder modulo zero',
        },
        shift: { says: 'n is at least 0, and less than the number of bits in a.', search: 'shift' },
        index: { says: 'i is inside the list.', search: 'index indexing out of bounds array slice vec element access' },
        range: {
          says: 'The whole range is inside. In text, it doesn’t cut a character in two.',
          search: 'slice slices substring out of bounds part',
        },
        cast: { says: 'n fits in the new type.', search: 'cast convert conversion' },
        floats: {
          says: 'If they are `f64` or `f32`: the result isn’t NaN, which means “not a number”.',
          search: 'float floats floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'It may not fit? Ask the caller with `requires`, test with `a.checked_add(b)`, start again at 0 with `a.wrapping_add(b)`, or take a bigger type. With `#![dialect(Rust)]` there is no proof here: a sum that is too big or a bad index stops the program.',
      },
    },

    tactics: {
      title: 'Tactics',
      searchFirst: 'prove proof proofs proving',
      search: 'tactic solve solver automatic auto goal goals lemma',
      rows: {
        refl: { says: 'Both sides are the same once they are worked out.', search: 'reflexivity' },
        omega: {
          says: 'Plus, minus and comparisons. Try it first.',
          search: 'prove proof arithmetic linear number numbers inequality',
        },
        grind: { says: 'Arithmetic mixed with equations and cases. Try it next.' },
        grindQf: {
          says: 'Code with branches. It is quicker than `grind`, but give a lemma its inputs: `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Replaces one side of an equation by the other.', search: 'rewrite replace substitute' },
        simp: { says: 'Replaces with a and b, again and again, until nothing changes.', search: 'simplify rewrite' },
        omegaWithFacts: { says: 'The same `omega`, with a and b as extra facts.' },
        hole: { says: 'A hole. The build prints what is missing there.', search: 'hole holes missing stuck' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'A loop and its invariant',
      search:
        'loops invariants for while repeat iterate iteration iterator proof prove proving measure terminate terminates termination end ends counter counting',
      captions: { specs: 'specs/Lib.antt, after its imports', measure: 'A while loop that has to end' },
      notes: {
        // Stands in front of the next one on a screen, but not on paper. It says what the long line of the code means
        inWords:
          'In words: the count so far, plus the count in the rest of the list, is the full count, and `count` never gets bigger than the list is long.',
        names:
          'Put your crate’s name where `spikes` stands. A `for` loop is named after its variable, so `x` gives `loop-x`, and `x-iterator` is what is left of the list.',
        measure:
          'This goes into the same `record { … }`, after the loop’s invariant. It’s a number that shrinks. The loop is named after the first variable in its condition. In this line, a `&` is just `now.items`, and not `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'A type with a rule',
      search: 'struct structs class object enum data field fields invariant invariants model own types',
      notes: {
        rule: 'Whoever makes or changes an `Even` proves the rule. Everybody else may use it. The model says that contracts see just a number.',
      },
    },

    'files-of-a-project': {
      title: 'Files of a project',
      searchFirst: 'where put',
      search:
        'file folder folders project projects install installing installation setup set up start started begin create new configure download version dependency dependencies library crate bazel structure',
      rows: {
        main: { says: 'The program, with its contracts. A library has `src/lib.rt`.' },
        specs: { says: 'The definitions that contracts use.' },
        proofs: { says: 'The proofs.' },
        invariants: { says: 'What is true in each loop.' },
        build: { says: 'The name of the crate, and what it needs. A library uses `rattle_library`.' },
        module: { says: 'Where to find Rattle. One for the whole project, in its top folder.' },
        bazelVersion: { says: 'The right version of Bazel. Copy it from Rattle’s folder.' },
      },
    },

    commands: {
      title: 'Commands',
      search:
        'command run running build compile compiling compiler test tests testing check checking terminal shell cargo verify bazel',
      // PREFIX and TEST stand in the commands: leave them
      rows: {
        dev: { says: 'While you work. It shows the goals that are still open.' },
        devOnly: { says: 'Only functions whose names start with PREFIX.' },
        devTests: { says: 'A quick look at your `#[test]` functions. It isn’t the real check.' },
        build: { says: 'The real check. The `.dev` commands don’t count.' },
        run: { says: 'The real check, and then it runs the program.' },
        test: { says: 'Runs your `#[test]` functions. TEST is the name of a `rattle_test` rule in BUILD.bazel.' },
        unproved: {
          says: 'Skips all proofs, so there are no guarantees at all. It needs more options, which are in Rattle’s README.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'When it doesn’t work',
      search:
        'error errors message messages fail fails failed failing fix fixing problem problems broken wrong help stuck debug debugging bug warning build',
      rows: {
        staysOpen: {
          says: 'The goal looks easy but stays open: write `abbrev pub f`, so that proofs can look inside.',
        },
        notAField: { says: 'The loop has another name. The printed goals show it.' },
        mixedNumbers: { says: 'Signed and unsigned numbers are mixed. Use `<ℤ`, `+ℤ` and `pos 5`.' },
        boolAsType: { says: 'Write `b ≡ true` and not just `b`.' },
        lost: { says: 'Add `#[derive(Drop)]` to the type, or `T: Drop`.' },
        unconfined: { says: 'You print something. Add the mark, and keep the promises in another function.' },
        omegaFails: {
          says: 'A fact is missing, or it’s more than arithmetic. Read the values that it prints, or try `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'A name isn’t found? Most often the import is missing. A goal about a list stays open after a push? Write these lines instead of the one with `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Before you call it done',
      search: 'checklist check finish finished ready review done weak good quality complete',
      checklist: [
        'Every kind of result has a promise.',
        'Everything that changes is described, and also what stays the same.',
        'No `requires` is impossible.',
        'It has `#[total]`, if it has to end.',
        'If you break the code on purpose, the build fails.',
        '`bazel build` ends with exit status 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Signs to copy',
      search: 'sign symbol symbols character characters unicode type typing keyboard special copy paste arrow greek',
      // Small names under the signs: one or two short words, at most about 10 letters
      signs: {
        equals: 'equals',
        notEqual: 'not equal',
        atMost: 'at most',
        arrow: 'if, to',
        and: 'and',
        or: 'or',
        not: 'not',
        lambda: 'lambda',
        cons: 'in front',
        mapsTo: 'gives',
        always: 'always',
        never: 'never',
        nat: 'nat',
        int: 'int',
        input: 'input',
        instance: 'instance',
        name: 'name',
        level: 'level',
        chain: 'chain',
      },
    },
  },

  // At the foot of the page. The links are put in from outside: keep <a href="${…}"> and </a> around the same words
  end: {
    unofficial:
      'This site is unofficial. Anthropic didn’t make or check it. Rattle is brand new, and its contract syntax is still changing.',
    license: (repository, license) =>
      `The longer pieces of code are from the <a href="${repository}">official repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Go to the start page',
  },

  // Only on paper and in the PDF
  paper: {
    intro: 'What you look up again and again, all in one place.',
    // A long table goes on in the next column, under this title
    moreFiles: 'More files of a project',
    howToCopy: 'To copy code, use the Copy buttons on the web page.',
    unofficial: 'Unofficial: Anthropic didn’t make or check this sheet.',
    // date: such as 19 December 2026, written as your language does
    madeOn: (date) => `Made on ${date}. Rattle is brand new, and its contract syntax is still changing.`,
  },

  // What the page says while you use it. n is a number of parts
  script: {
    found: (n) => plural('en', n, { one: '1 part', other: `${n} parts, best first` }),
    // Read aloud
    foundAloud: (n) => plural('en', n, { one: 'Found in 1 part.', other: `Found in ${n} parts.` }),
    closestAloud: (n) =>
      plural('en', n, {
        one: 'Nothing here has all of these words. This comes closest: 1 part.',
        other: `Nothing here has all of these words. This comes closest: ${n} parts.`,
      }),
    nothing: (asked) => `Nothing here about “${asked}”. Try one word, such as loop, or pick a part from the list.`,
    // On the button above a piece of code, for a moment
    copied: 'Copied',
    selectIt: 'Select it to copy',
    // Read aloud
    copiedSign: (sign) => `Copied ${sign}`,
    cannotCopy: 'This browser doesn’t let the page copy. Select the text instead.',
  },

  // How the search understands a question such as "how do I write a loop proof". Nobody sees these words. They are not a
  // translation either: put in what does the same work in your language. Small letters, with spaces in between.
  search: {
    // Never looked for, because they are in every question
    small:
      "a an the is are am was be been it its it's i i'm me my we our you your how do does did to of on at what what's whats which who why can could should would will this that these there please",
    // Only looked for if the question has no other word
    soft: "? for in if or and with from by as into use using when where then need want get make write create say tell show have has put many much can't cannot couldn't don't getting something anything thing things stuff know learn mean means work works about example rattle way",
    // Left out if nothing has it together with the other words
    optional: 'not',
    // "it does not work" is a question about an error. Every word of the first list, followed by every word of the
    // second, is read as the word `means`, which has to stand in the search words of when-it-doesnt-work. If your
    // language says it in one piece, one list is enough, and if it takes three pieces, write three.
    failing: {
      lists: [
        [
          'do not',
          'does not',
          'did not',
          'is not',
          'are not',
          "don't",
          "doesn't",
          "didn't",
          "isn't",
          "aren't",
          "won't",
          "can't",
          'cannot',
          'not',
        ],
        [
          'work',
          'works',
          'working',
          'compile',
          'compiles',
          'compiling',
          'build',
          'builds',
          'building',
          'pass',
          'passes',
          'passing',
          'run',
          'runs',
        ],
      ],
      means: 'fail',
    },
    // A word that isn't on the page is tried again without its ending: loops, terminating. At least `stem` letters stay
    endings: 's es d ed r er ing ment ion ation e ly',
    stem: 4,
  },
};

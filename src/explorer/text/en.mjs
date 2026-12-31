// Case IDs, commands, excerpts and quoted findings come from verification/ and stay unchanged.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Proof Explorer',
  description:
    'Search Rattlify’s recorded checks and inspect the source, compiler diagnostics and commands behind each case.',
  open: 'Explore the proofs',
  intro: (n) => `Inspect the code and results from ${n} recorded checks. Some programs are meant to fail.`,
  home: 'Back to Rattlify',
  theme: 'Switch light and dark mode',
  language: 'Language',
  share: 'Share case',
  shareNote: 'This link opens the selected case without your search or filters.',
  fallback: 'Select and copy the text below.',
  copy: 'Copy',
  copied: 'Copied',
  close: 'Close',
  noScript: 'Turn on JavaScript to search, or read the verification report.',
  badLink: 'This case link is unknown. We’ve opened the starting example.',
  search: 'Search cases, code and messages',
  placeholder: 'Search cases or code',
  tool: 'Filter by tool',
  tools: { all: 'All tools', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filter by case type',
  kinds: {
    all: 'All cases',
    proof: 'Proofs',
    refusal: 'Refusals',
    run: 'Program runs',
    check: 'AnTT checks',
    upstream: 'Upstream',
  },
  kind: { proof: 'Proof', refusal: 'Expected refusal', run: 'Program run', check: 'Check', upstream: 'Upstream' },
  list: 'Choose a case',
  browse: 'Browse',
  count: (n) => plural('en', n, { one: '1 case', other: `${n} cases` }),
  reset: 'Reset',
  none: 'No matching cases',
  tryAgain: 'Try a function name, a lesson ID or a word from a compiler message.',
  previous: 'Previous case',
  next: 'Next case',
  pass: 'Case passed',
  fail: 'Case failed',
  unverified: 'This run did not verify the sample.',
  refused: 'The compiler rejected this code with the expected diagnostics. That’s why the case passed.',
  refusedTest:
    'This test passed because the compiler refused the source and produced the exact error text the test expected.',
  upstream: 'Rattle checked the full project. These are the excerpts shown in the course.',
  source: 'Source',
  chooseFile: 'Choose a file or excerpt',
  copyFile: 'Copy source',
  file: {
    sample: 'Course sample',
    mixed: 'Sample in context',
    context: 'Written for this case',
    copy: 'Copied from Rattle',
    excerpt: 'Course excerpt',
  },
  full: 'Full file',
  copyNote:
    'The runner copies this file from the pinned revision of Rattle. Its contents are available at the source link.',
  pathNote: 'The runner expands the path in braces to the matching folder in your Rattle clone.',
  steps: 'Recorded results',
  checks: {
    AnTT: 'AnTT check',
    compile: 'Compile',
    proof: 'Build with proofs',
    run: 'Run program',
    refusal: 'Compiler refusal',
    test: 'Upstream test',
  },
  expected: 'Expected',
  actual: 'Actual',
  outcome: { pass: 'Pass', fail: 'Fail' },
  diagnostics: 'Matching diagnostic lines',
  output: 'Exact output matched',
  expectedOutput: 'Expected output',
  constraints: 'Diagnostic checks',
  says: 'Required patterns',
  never: 'Excluded patterns',
  repeat: 'Repeat this case',
  guide: 'Compiler guide',
  prepare: 'In a fresh Rattlify checkout, use Node.js 22 or later and run <code>npm ci</code> once.',
  setup:
    'Follow the compiler guide to set up Rattle and Bazel on x86-64 Linux. Replace the path below with the root of your clean Rattle clone at the recorded revision.',
  rustSetup: 'Install the Rust compiler. These cases run independently of Rattle.',
  anttSetup:
    'Use the AnTT binary from the Rattle build on x86-64 Linux. Replace the path below with the root of your Rattle clone.',
  warning: 'The command updates the local verification records. This page only displays saved results.',
  copyCommand: 'Copy command',
  provenance: 'Sources and verification details',
  notes: 'Case notes',
  definition: 'Case definition',
  revision: 'Rattle revision',
  samples: 'Course samples',
  bridge: 'Visit the bridge',
  noSample: 'This case checks a claim made in the text. It has no sample from a lesson.',
  upstreamSource: 'Tested in the Rattle repository',
  report: 'Verification report',
  record: 'Build record',
  results: 'Results file',
  more: 'Verification instructions',
  provenanceFile: 'Excerpt sources',
  replacement: (id, before, after) => `In ${id}, the runner replaces ${before} with ${after}.`,
  names: {
    'accept-order': 'Exactly at the limit',
    'accept-order-strict': 'A stricter order limit',
    'add-bonus-checked': 'Check before adding',
    'add-bonus-plain': 'Adding two u8 values',
    'add-bonus-requires': 'Ask the caller to bound the sum',
    'add-bonus-wider': 'Add in a wider type',
    'add-bonus-wrapping': 'Let the sum wrap',
    'add-ten': 'Promise to add ten',
    'answer-program': 'A program that prints 42',
    'antt-functions': 'Two functions in AnTT',
    'antt-sum': 'Prove a lemma about sums',
    average: 'A safe average',
    'average-plain-body': 'Add before dividing',
    'bridge-big-counter': 'A larger bridge counter',
    'bridge-full-counter': 'A full bridge counter',
    'bridge-max': 'Pick the larger number',
    'bridge-max-swapped': 'Swap the answers in max',
    'bridge-missing-plank': 'A missing plank',
    'bridge-plank-in-range': 'Keep the plank in range',
    'clear-both-clauses': 'Count and clear the list',
    'clear-both-clauses-lazy': 'Leave the list full',
    'clear-count-only': 'Promise only the count',
    digits: 'Halving without a bound',
    'digits-solved': 'Bound the halving loop',
    'find-lazy': 'A search that never looks',
    'find-lazy-both-clauses': 'Add the missing search clause',
    'hello-project': 'Build a hello project',
    'is-small': 'Compare with ltb',
    'is-sorted': 'Check the sort order',
    largest: 'Find the largest item',
    'least-by-hand': 'Prove min by hand',
    'least-default-tactic': 'Prove min with the default tactic',
    'least-swapped': 'Swap the answers in min',
    'pattern-any-some': 'A name in a pattern',
    'pattern-equation': 'Use an equation instead',
    'pattern-equation-other': 'Return a different value',
    'rattle-bank': 'Bank program',
    'rattle-cancel': 'Cancellation program',
    'rattle-cards': 'Card traits',
    'rattle-cat': 'The cat program',
    'rattle-claims': 'Claims in proof terms',
    'rattle-clauses': 'Clauses by hand',
    'rattle-counter': 'Counter program',
    'rattle-counters': 'Counters in proof terms',
    'rattle-elements': 'Elements in proof terms',
    'rattle-errors-bodies': 'Errors in function bodies',
    'rattle-errors-rs-contracts': 'Errors in Rust dialect contracts',
    'rattle-hello': 'Rattle’s hello program',
    'rattle-invariants': 'Invariants in proof terms',
    'rattle-linear': 'Linear types',
    'rattle-operations': 'Operations program',
    'rattle-separate-a': 'Separate compilation',
    'rattle-slots': 'Slots by hand',
    'rattle-stack': 'Stack example',
    'rattle-word-frequency': 'Word frequency',
    'rust-borrowing': 'Borrow a string',
    'rust-grade': 'Print a grade',
    'rust-moved-value': 'Borrow a moved value',
    'rust-shapes': 'Shapes and options',
    'rust-total': 'Total three amounts',
    'rust-total-checked': 'Check each addition',
    'share-two-goals': 'Two goals left open',
    'share-with-nobody': 'Share with nobody',
    sift: 'The sift project',
    'sift-below-append': 'Add an induction lemma',
    'sift-count-small': 'Count the smaller items',
    'sift-keeps-equal': 'Keep items equal to the limit',
    'sift-one-goal-left': 'Leave one goal open',
    'sift-skips-positions': 'Skip every other position',
    'sift-without-miss': 'Remove the miss clause',
    'take-first': 'Take from the front',
    'three-propositions': 'Three propositions',
    'withdraw-below-zero': 'Withdraw more than the balance',
  },
  summaries: {
    'accept-order': 'The function of the exercise "Exactly at the limit", as the lesson shows it.',
    'accept-order-strict':
      'The same function after somebody changes <= to <. The lesson says that it still passes. The file is written out here, because the lesson shows only the first form.',
    'add-bonus-checked': 'The answer "Test it" of the same lesson.',
    'add-bonus-plain':
      'The first function of the lesson "Three answers": a plain + on two u8, with nothing that says that the sum fits.',
    'add-bonus-requires': 'The answer "Ask the caller" of the same lesson.',
    'add-bonus-wider':
      'The fourth answer of the lesson "Three answers", which the lesson gives in words: add the two u8 as u16. The lesson says that this can\'t overflow.',
    'add-bonus-wrapping':
      'The answer "Change the meaning" of the same lesson. The lesson says that there is nothing to prove, so this crate has no proof file at all.',
    'add-ten': 'The function of the lesson "ensures", alone in a crate, with the default tactic as its proof file.',
    'answer-program':
      'The program of the lesson "Marks": a total function with a contract, and a main that prints its answer. It has to build with its proof, and print 42.',
    'antt-functions':
      'The two functions of the lesson "AnTT in ten minutes", under a line that imports the numbers and the two operators that they use.',
    'antt-sum':
      'What the note at the end of the lesson "Lemmas by induction" describes, with AnTT alone: the lines of imports, the spec sum of the lesson "Lists and recursion", and the lemma of AnTT\'s own guide. antt checks the file without --allow-holes, so a hole would fail it.',
    average: 'The answer of the lesson "Practice: the average".',
    'average-plain-body':
      'What the lesson "Practice: the average" says of the natural body: (a + b) / 2 leaves the goal that a + b doesn\'t overflow. The file is written out here, because the lesson shows only the body that works.',
    'bridge-big-counter':
      'The page "The bridge" says that Rattle counts on correctly with a bigger counter, after proving that the sum fits. Here the counter is a u64, and the function asks its caller for the fact that one more fits.',
    'bridge-full-counter':
      'The second mistake of the page "The bridge", for which the page shows no code of Rattle: a counter in a u8 gets one more, and nothing says that it is below 255. The page says that Rattle refuses.',
    'bridge-max':
      'The Rattle program of the page "The bridge": the example of Rattle\'s guide, in the four parts that the page shows (code, promise, meaning, proof), put together as the guide has them. The page says that the program gets made when the code keeps the promise.',
    'bridge-max-swapped':
      'The third mistake of the page "The bridge": the two answers of max are swapped, so the code picks the smaller number and breaks the promise. The page says that Rattle refuses. The proof is left to the default tactic here, so that the compiler names the goal that stays open.',
    'bridge-missing-plank':
      'The first mistake of the page "The bridge", for which the page shows no code of Rattle: a function reads the plank with a number that comes from outside, and nothing says that the bridge has that many planks. The page says that Rattle won\'t build it. The lesson "Every + is a question" says that the goal is named after the list.',
    'bridge-plank-in-range':
      'The same function with the fact that the page asks for: the number is inside the bridge. The page says that Rattle has to prove this before a walker goes to a plank that is there. The clause is the one of the lesson "requires".',
    'clear-both-clauses': 'The same exercise with the second clause, and a body that does empty the list.',
    'clear-both-clauses-lazy':
      'The contract with both clauses and the body that leaves the list full. Now the build has to fail, at the clause `emptied`. The file is written out here, because no lesson shows this function.',
    'clear-count-only':
      'The exercise "Find the gap" of the lesson "old, new and now": the contract that only counts, with a body that returns the length and leaves the list full. The lesson says that such a function would pass.',
    digits:
      'The function of the exercise "Halving", as the lesson shows it: no contract, no measure and no invariant yet. Rattle refuses it as it stands, for one reason: nothing says that count + 1 fits in a u32.',
    'digits-solved':
      'A full answer to the exercise "Halving": the same function with #[total], the measure that the lesson gives (n itself), and an invariant that says why the count fits: count + n is at most start. The files are written out here, because the lesson asks for the measure in words only.',
    'find-lazy':
      'The first try at a contract for find in the lesson "Weak contracts", with the lazy body that the lesson puts under it. The lesson says: "This passes." The line above the function gives item_at its meaning, as Rattle\'s own example does.',
    'find-lazy-both-clauses':
      'The real contract of find, with both clauses, on the lazy body of the lesson "Weak contracts". The lesson says that the second clause is what stops the lazy body, so the build has to fail at the clause `miss`. The file is written out here.',
    'hello-project':
      'The project of the lesson "A new project", to the letter: the two lines of MODULE.bazel with the path of this machine in place of /home/you/rattle/rattle, a copy of Rattle\'s .bazelversion, hello/BUILD.bazel and the program of Rattle\'s own tests. The command of the lesson has to build it and run it, and the program has to print hello.',
    'is-small': 'The function of the same lesson that compares with ltb.',
    'is-sorted':
      'The function of the lesson "Every + is a question", which comes from Rattle\'s repository. The lesson counts three questions in it and says that all three follow from the loop. Here it stands alone in a crate, with the default tactic and no invariant.',
    largest:
      'The function of the exercise "The largest item", as the lesson shows it: no contract and no invariant yet.',
    'least-by-hand':
      'The same crate `least`, with the proof by hand of the lesson "Prove min" as the whole proof file.',
    'least-default-tactic':
      'The crate `least` of the lessons "Write your first spec" and "Prove min": the code, the spec and the Bazel file as the lessons show them, and the one line that asks for the default tactic as the whole proof file.',
    'least-swapped':
      'What the lesson "Prove min" tells the reader to try: the crate `least` with the two branches of min swapped, so that it gives the larger number. The build has to fail, with the goal `returns` open. The files are written out here, because the body is not the lesson\'s.',
    'pattern-any-some':
      'The trap of the lessons "Propositions" and "Contracts that mislead": a plain name in a pattern. Both functions return Some(3), LIMIT is 10, and the lessons say that Rattle accepts it without a warning.',
    'pattern-equation':
      'The clause that the lesson "Propositions" gives in its place, on a function that does return the constant.',
    'pattern-equation-other':
      'The same clause on a function that returns Some(3). The build has to fail, which is what tells the equation from the pattern. The file is written out here.',
    'rattle-bank':
      "The program tests/first_programs/bank of Rattle's own, as it stands in Rattle's repository. The course shows three excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-cancel':
      "The program tests/programs/cancel of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-cards':
      "The crate tests/programs/impl_trait/cards of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-cat':
      "The program tests/programs/cat of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-claims':
      "The crate compiler/proving/proof-terms/tests/examples/claims of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-clauses':
      "The crate tests/programs/by_hand/clauses of Rattle's own, as it stands in Rattle's repository. The course shows four excerpts of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-counter':
      "The program tests/programs/counter of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-counters':
      "The crate compiler/proving/proof-terms/tests/examples/scalars/counters of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-elements':
      "The crate compiler/proving/proof-terms/tests/examples/elements of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-errors-bodies':
      "Rattle's own test of the errors in tests/errors/bodies.rt, as it stands in Rattle's repository. The test passes only if the compiler refuses that file and prints exactly the text of tests/errors/bodies.stderr. The course shows three excerpts of that text.",
    'rattle-errors-rs-contracts':
      "Rattle's own test of the errors in tests/errors/dialect/rs_contracts.rs, as it stands in Rattle's repository. The test passes only if the compiler refuses that file and prints exactly the text of tests/errors/dialect/rs_contracts.stderr. The course shows one excerpt of that text.",
    'rattle-hello':
      "The program tests/programs/hello of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-invariants':
      "The crate compiler/proving/proof-terms/tests/examples/invariants of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-linear':
      "The program tests/programs/linear of Rattle's own, as it stands in Rattle's repository. The course shows three excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-operations':
      "The program tests/programs/operations of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rattle-separate-a':
      "The crate tests/programs/separate/a of Rattle's own, as it stands in Rattle's repository. The course shows four excerpts of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-slots':
      "The crate tests/programs/by_hand/slots of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-stack':
      "The crate tests/runner/stack of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.",
    'rattle-word-frequency':
      "The program tests/first_programs/word_frequency of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.",
    'rust-borrowing': 'The program that lends the string with & and &mut. Its output has to be the panel below it.',
    'rust-grade':
      'The first program of the lesson on Rust, as rustc compiles it. Its output has to be the panel below it, to the letter.',
    'rust-moved-value':
      'The program that uses a string after giving it away. rustc has to refuse it for that reason: error E0382, a borrow of the moved value `name`.',
    'rust-shapes':
      'The program with a struct, an enum and Option from the lesson on Rust. Its output has to be the panel below it.',
    'rust-total':
      "The exercise's starting program, which adds up three amounts. The lesson shows no output for it, so this case only says what it has to print: 250 + 1,000 + 5.",
    'rust-total-checked':
      "The exercise's solution with checked_add, checked apart from the exercise. Its output has to be the panel below it: a total that fits, and None for one that doesn't.",
    'share-two-goals':
      'The function of the exercise "Count the goals". The lesson says that two goals stay open: the division needs people to be other than 0, and the sum has to fit in a u32.',
    'share-with-nobody':
      'The contract of the exercise "Spot the problem", on a body that gives 0 when there is nobody to share with. The lesson says that the contract asks for exactly that.',
    sift: "The whole crate of Rattle's skills/rattle/SKILL.md, which the final project of the course is built on. The proof file is the one that the lesson shows, with the block of imports that SKILL.md says to paste where the comment stands.",
    'sift-below-append':
      'The same crate with the lemma of the lesson "Lemmas by induction" above the default tactic, and the line of the lesson that adds it to the set.',
    'sift-count-small':
      'The same crate with the third function of the exercise "Extend the crate", and an invariant for its loop as the lesson describes it: the count so far plus the length of below for what is left is the final answer, and the count plus the number of items left is at most the length of the list.',
    'sift-keeps-equal':
      'The first change of "Now break it" in the lesson "The proofs": x < limit becomes x <= limit. The lesson says that small then has an open goal.',
    'sift-one-goal-left':
      'The crate of the final project without the answer for the clause `miss`. The lesson "The proofs" says that the default tactic does everything but that one goal.',
    'sift-skips-positions':
      'The second change of "Now break it": i += 1 becomes i += 2. The lesson says that find then has an open goal, the one about the invariant.',
    'sift-without-miss':
      'The third change of "Now break it": find loses its clause `miss` and returns None at once, and the proofs lose what they say about find. The lesson says that it passes.',
    'take-first':
      'The contract of the exercise "Take from the front", on a body that removes the first item with Vec::remove.',
    'three-propositions':
      'The three answers of the exercise "Translate to AnTT", each as the requires of a function that has what it names. It shows that Rattle reads each as a statement.',
    'withdraw-below-zero':
      'The contract of the lesson "How Rattle values look in a contract" that subtracts, with a body that gives 0 when the amount is larger than the balance. The lesson says that the contract promises 0 then.',
  },
};

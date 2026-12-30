# What the tools said about the course’s code

This file is written by `npm run verify:samples`. Don’t edit it by hand: run the command again. [README.md](README.md) explains the words and how to repeat the run.

- Rattle: https://github.com/anthropics/rattle at commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`

| Tool   | Which one                                                                 |
| ------ | ------------------------------------------------------------------------- |
| antt   | `sha256 55f2587edfe34a4f843495b76ab23f3bd9d75234a68aae300c6ef269ade8918a` |
| bazel  | `bazel 9.3.1`                                                             |
| rattle | `sha256 f33002fbf311d44a0c1d4df229dbcbed5bdb06e401a992fb12f615fdc35747e0` |
| rustc  | `rustc 1.85.1 (4eb161250 2025-03-15)`                                     |

## In short

73 cases ran, and 73 passed.

| What the steps were     | Steps that passed |
| ----------------------- | ----------------- |
| Compilation             | 5                 |
| Compilation with proofs | 48                |
| Run of the program      | 7                 |
| Refusal that was wanted | 15                |
| Test of Rattle’s own    | 10                |

The course has 120 code panels. 68 are excerpts of Rattle’s repository, which [provenance.json](provenance.json) compares with the files they name. 34 of those are cut from crates and tests of Rattle’s own, and a run built or ran each of those where it stands in the repository. 41 were written for the course and carry a label. The other 11 are terminal commands, output and pictures in text. This is what the runs showed:

| What a run showed                                   | Samples |
| --------------------------------------------------- | ------- |
| proved in its own crate                             | 17      |
| proved in context                                   | 15      |
| proved                                              | 14      |
| proved and run in its own program                   | 12      |
| runs as Rust                                        | 5       |
| built                                               | 4       |
| checked by AnTT in context                          | 4       |
| printed by the compiler in its own test             | 4       |
| printed by the program                              | 4       |
| refused                                             | 3       |
| printed by its own program                          | 1       |
| refused by Rust                                     | 1       |
| nothing: a sample of the course that no run checked | 0       |

## Sample by sample

Every sample that was written for the course, and every other panel that a run looked at.

| Sample              | Kind   | Label in the lesson          | What a run showed                        | Case                                                                           |
| ------------------- | ------ | ---------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| first-contract-1    | rattle |                              | proved in its own crate                  | [rattle-separate-a](#rattle-separate-a)                                        |
| first-contract-2    | antt   |                              | proved in its own crate                  | [rattle-separate-a](#rattle-separate-a)                                        |
| new-project-2       | bazel  | built by Bazel               | built                                    | [hello-project](#hello-project)                                                |
| new-project-3       | bazel  | built by Bazel               | built                                    | [hello-project](#hello-project)                                                |
| new-project-4       | rattle |                              | built, proved and run in its own program | [hello-project](#hello-project), [rattle-hello](#rattle-hello)                 |
| rust-basics-1       | rust   | runs as Rust                 | runs as Rust                             | [rust-grade](#rust-grade)                                                      |
| rust-basics-2       | output |                              | printed by the program                   | [rust-grade](#rust-grade)                                                      |
| rust-basics-3       | rust   | runs as Rust                 | runs as Rust                             | [rust-shapes](#rust-shapes)                                                    |
| rust-basics-4       | output |                              | printed by the program                   | [rust-shapes](#rust-shapes)                                                    |
| ownership-1         | rust   | Rust refuses it              | refused by Rust                          | [rust-moved-value](#rust-moved-value)                                          |
| ownership-2         | rust   | runs as Rust                 | runs as Rust                             | [rust-borrowing](#rust-borrowing)                                              |
| ownership-3         | output |                              | printed by the program                   | [rust-borrowing](#rust-borrowing)                                              |
| rust-dialect-1      | rattle |                              | proved and run in its own program        | [rattle-word-frequency](#rattle-word-frequency)                                |
| bank-program-1      | rattle |                              | proved and run in its own program        | [rattle-bank](#rattle-bank)                                                    |
| bank-program-2      | rattle |                              | proved and run in its own program        | [rattle-bank](#rattle-bank)                                                    |
| bank-program-3      | output |                              | printed by its own program               | [rattle-bank](#rattle-bank)                                                    |
| rust-practice-1     | rust   | runs as Rust                 | runs as Rust                             | [rust-total](#rust-total)                                                      |
| rust-practice-2     | rust   | runs as Rust                 | runs as Rust                             | [rust-total-checked](#rust-total-checked)                                      |
| rust-practice-3     | output |                              | printed by the program                   | [rust-total-checked](#rust-total-checked)                                      |
| ensures-1           | rattle | checked by Rattle            | proved                                   | [add-ten](#add-ten)                                                            |
| requires-1          | rattle |                              | proved in its own crate                  | [rattle-elements](#rattle-elements)                                            |
| old-new-now-1       | rattle |                              | proved in its own crate                  | [rattle-elements](#rattle-elements)                                            |
| old-new-now-2       | rattle | checked by Rattle in context | proved in context                        | [clear-count-only](#clear-count-only)                                          |
| old-new-now-3       | rattle | checked by Rattle in context | proved in context                        | [clear-both-clauses](#clear-both-clauses)                                      |
| marks-1             | rattle | checked by Rattle            | proved                                   | [answer-program](#answer-program)                                              |
| more-clauses-1      | rattle |                              | proved in its own crate                  | [rattle-clauses](#rattle-clauses)                                              |
| more-clauses-2      | rattle |                              | proved in its own crate                  | [rattle-clauses](#rattle-clauses)                                              |
| more-clauses-3      | rattle |                              | proved in its own crate                  | [rattle-clauses](#rattle-clauses)                                              |
| weak-contracts-1    | rattle | checked by Rattle in context | proved in context                        | [find-lazy](#find-lazy)                                                        |
| weak-contracts-2    | rattle | checked by Rattle in context | proved in context                        | [find-lazy](#find-lazy)                                                        |
| weak-contracts-4    | rattle | checked by Rattle            | proved                                   | [accept-order](#accept-order)                                                  |
| antt-basics-1       | antt   | checked by AnTT in context   | checked by AnTT in context               | [antt-functions](#antt-functions)                                              |
| values-in-clauses-1 | rattle | checked by Rattle in context | proved in context                        | [withdraw-below-zero](#withdraw-below-zero)                                    |
| values-in-clauses-2 | rattle | checked by Rattle            | proved                                   | [is-small](#is-small)                                                          |
| first-spec-1        | antt   |                              | proved in its own crate                  | [rattle-separate-a](#rattle-separate-a)                                        |
| first-spec-2        | antt   | checked by Rattle            | proved, proved                           | [least-by-hand](#least-by-hand), [least-default-tactic](#least-default-tactic) |
| first-spec-3        | rattle | checked by Rattle            | proved, proved                           | [least-by-hand](#least-by-hand), [least-default-tactic](#least-default-tactic) |
| lists-recursion-3   | antt   | checked by AnTT in context   | checked by AnTT in context               | [antt-sum](#antt-sum)                                                          |
| propositions-2      | antt   | checked by Rattle in context | proved in context                        | [pattern-any-some](#pattern-any-some)                                          |
| propositions-3      | rattle | checked by Rattle in context | proved in context                        | [pattern-equation](#pattern-equation)                                          |
| propositions-4      | antt   | checked by Rattle in context | proved in context                        | [three-propositions](#three-propositions)                                      |
| prove-macro-1       | rattle |                              | proved in its own crate                  | [rattle-claims](#rattle-claims)                                                |
| prove-macro-2       | antt   |                              | proved in its own crate                  | [rattle-claims](#rattle-claims)                                                |
| prove-min-1         | bazel  | built by Bazel               | built, built                             | [least-by-hand](#least-by-hand), [least-default-tactic](#least-default-tactic) |
| prove-min-2         | antt   | checked by Rattle            | proved                                   | [least-default-tactic](#least-default-tactic)                                  |
| prove-min-3         | antt   | checked by Rattle            | proved                                   | [least-by-hand](#least-by-hand)                                                |
| every-plus-1        | rattle |                              | proved, proved in its own crate          | [is-sorted](#is-sorted), [rattle-counters](#rattle-counters)                   |
| every-plus-2        | rattle | Rattle refuses it            | refused                                  | [share-two-goals](#share-two-goals)                                            |
| three-answers-1     | rattle | Rattle refuses it            | refused                                  | [add-bonus-plain](#add-bonus-plain)                                            |
| three-answers-2     | rattle | checked by Rattle            | proved                                   | [add-bonus-requires](#add-bonus-requires)                                      |
| three-answers-3     | rattle | checked by Rattle            | proved                                   | [add-bonus-checked](#add-bonus-checked)                                        |
| three-answers-4     | rattle | checked by Rattle            | proved                                   | [add-bonus-wrapping](#add-bonus-wrapping)                                      |
| average-practice-1  | rattle | checked by Rattle            | proved                                   | [average](#average)                                                            |
| induction-1         | antt   |                              | proved in context                        | [sift-below-append](#sift-below-append)                                        |
| induction-2         | antt   | checked by Rattle in context | proved in context                        | [sift-below-append](#sift-below-append)                                        |
| induction-3         | antt   |                              | checked by AnTT in context               | [antt-sum](#antt-sum)                                                          |
| induction-5         | antt   | checked by AnTT in context   | checked by AnTT in context               | [antt-sum](#antt-sum)                                                          |
| loop-practice-1     | rattle | checked by Rattle            | proved                                   | [largest](#largest)                                                            |
| loop-practice-2     | rattle | Rattle refuses it            | refused                                  | [digits](#digits)                                                              |
| linear-types-1      | error  |                              | printed by the compiler in its own test  | [rattle-errors-bodies](#rattle-errors-bodies)                                  |
| consuming-1         | rattle |                              | proved and run in its own program        | [rattle-linear](#rattle-linear)                                                |
| consuming-2         | rattle |                              | proved and run in its own program        | [rattle-linear](#rattle-linear)                                                |
| consuming-3         | rattle |                              | proved and run in its own program        | [rattle-linear](#rattle-linear)                                                |
| mut-contracts-2     | rattle |                              | proved in its own crate                  | [rattle-slots](#rattle-slots)                                                  |
| mut-contracts-3     | rattle | checked by Rattle in context | proved in context                        | [take-first](#take-first)                                                      |
| invariants-models-2 | rattle |                              | proved in its own crate                  | [rattle-invariants](#rattle-invariants)                                        |
| ghost-traits-1      | rattle |                              | proved in its own crate                  | [rattle-cards](#rattle-cards)                                                  |
| generics-closures-1 | rattle |                              | proved in its own crate                  | [rattle-clauses](#rattle-clauses)                                              |
| generics-closures-2 | rattle |                              | proved in its own crate                  | [rattle-stack](#rattle-stack)                                                  |
| io-contracts-1      | rattle |                              | proved and run in its own program        | [rattle-cat](#rattle-cat)                                                      |
| threads-locks-1     | rattle |                              | proved and run in its own program        | [rattle-counter](#rattle-counter)                                              |
| threads-locks-2     | rattle |                              | proved and run in its own program        | [rattle-counter](#rattle-counter)                                              |
| async-cancel-1      | rattle |                              | proved and run in its own program        | [rattle-cancel](#rattle-cancel)                                                |
| unsafe-code-1       | rattle |                              | proved and run in its own program        | [rattle-operations](#rattle-operations)                                        |
| read-errors-1       | error  |                              | printed by the compiler in its own test  | [rattle-errors-bodies](#rattle-errors-bodies)                                  |
| read-errors-2       | error  |                              | printed by the compiler in its own test  | [rattle-errors-rs-contracts](#rattle-errors-rs-contracts)                      |
| read-errors-3       | error  |                              | printed by the compiler in its own test  | [rattle-errors-bodies](#rattle-errors-bodies)                                  |
| misleading-1        | rattle | checked by Rattle in context | proved in context                        | [pattern-any-some](#pattern-any-some)                                          |
| misleading-2        | rattle | checked by Rattle in context | proved in context                        | [share-with-nobody](#share-with-nobody)                                        |
| capstone-proof-1    | antt   |                              | proved in context                        | [sift](#sift)                                                                  |
| capstone-proof-2    | rattle | checked by Rattle in context | proved in context                        | [sift-count-small](#sift-count-small)                                          |
| cheat-sheet-2       | antt   |                              | proved in its own crate                  | [rattle-separate-a](#rattle-separate-a)                                        |

## Case by case

### accept-order

The function of the exercise "Exactly at the limit", as the lesson shows it.

Result: **pass**. It is about weak-contracts-4 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample weak-contracts-4, whole and unchanged

| Step                    | Command                             | Should | Did  | It said |
| ----------------------- | ----------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //accept-order:accept` | pass   | pass |         |

### accept-order-strict

The same function after somebody changes <= to <. The lesson says that it still passes. The file is written out here, because the lesson shows only the first form.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                    | Should | Did  | It said |
| ----------------------- | ------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //accept-order-strict:accept` | pass   | pass |         |

### add-bonus-checked

The answer "Test it" of the same lesson.

Result: **pass**. It is about three-answers-3 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample three-answers-3, whole and unchanged

| Step                    | Command                                     | Should | Did  | It said |
| ----------------------- | ------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //add-bonus-checked:add_bonus` | pass   | pass |         |

### add-bonus-plain

The first function of the lesson "Three answers": a plain + on two u8, with nothing that says that the sum fits.

Result: **pass**. It is about three-answers-1 (refused).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample three-answers-1, whole and unchanged

| Step                    | Command                                   | Should | Did  | It said                                                                                                                                                     |
| ----------------------- | ----------------------------------------- | ------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //add-bonus-plain:add_bonus` | fail   | fail | `error: 'add_bonus' has goals that its tactic doesn't prove`<br>`goal overflow_add-result, line 2 : (args.score + args.bonus) < (2 ^ 8)`<br>`found 1 error` |

### add-bonus-requires

The answer "Ask the caller" of the same lesson.

Result: **pass**. It is about three-answers-2 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample three-answers-2, whole and unchanged

| Step                    | Command                                      | Should | Did  | It said |
| ----------------------- | -------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //add-bonus-requires:add_bonus` | pass   | pass |         |

### add-bonus-wider

The fourth answer of the lesson "Three answers", which the lesson gives in words: add the two u8 as u16. The lesson says that this can't overflow.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                   | Should | Did  | It said |
| ----------------------- | ----------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //add-bonus-wider:add_bonus` | pass   | pass |         |

### add-bonus-wrapping

The answer "Change the meaning" of the same lesson. The lesson says that there is nothing to prove, so this crate has no proof file at all.

Result: **pass**. It is about three-answers-4 (proved).

- `BUILD.bazel`: written for this case
- `src/lib.rt`: the sample three-answers-4, whole and unchanged

| Step                    | Command                                      | Should | Did  | It said |
| ----------------------- | -------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //add-bonus-wrapping:add_bonus` | pass   | pass |         |

### add-ten

The function of the lesson "ensures", alone in a crate, with the default tactic as its proof file.

Result: **pass**. It is about ensures-1 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample ensures-1, whole and unchanged

| Step                    | Command                         | Should | Did  | It said |
| ----------------------- | ------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //add-ten:add_ten` | pass   | pass |         |

### answer-program

The program of the lesson "Marks": a total function with a contract, and a main that prints its answer. It has to build with its proof, and print 42.

Result: **pass**. It is about marks-1 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/main.rt`: the sample marks-1, whole and unchanged

| Step                    | Command                               | Should | Did  | It said |
| ----------------------- | ------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //answer-program:answer` | pass   | pass |         |
| Run of the program      | `bazel run //answer-program:answer`   | pass   | pass |         |

### antt-functions

The two functions of the lesson "AnTT in ten minutes", under a line that imports the numbers and the two operators that they use.

Result: **pass**. It is about antt-basics-1 (checked by AnTT in context).

- `antt-project.json`: written for this case
- `src/Lib.antt`: text of this repository around antt-basics-1

| Step | Command                   | Should | Did  | It said |
| ---- | ------------------------- | ------ | ---- | ------- |
| AnTT | `antt check src/Lib.antt` | pass   | pass |         |

### antt-sum

What the note at the end of the lesson "Lemmas by induction" describes, with AnTT alone: the lines of imports, the spec sum of the lesson "Lists and recursion", and the lemma of AnTT's own guide. antt checks the file without --allow-holes, so a hole would fail it.

Result: **pass**. It is about induction-5 (checked by AnTT in context), lists-recursion-3 (checked by AnTT in context), induction-3 (checked by AnTT in context).

- `antt-project.json`: written for this case
- `src/Lib.antt`: text of this repository around induction-5 and lists-recursion-3 and induction-3

| Step | Command                   | Should | Did  | It said |
| ---- | ------------------------- | ------ | ---- | ------- |
| AnTT | `antt check src/Lib.antt` | pass   | pass |         |

### average

The answer of the lesson "Practice: the average".

Result: **pass**. It is about average-practice-1 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample average-practice-1, whole and unchanged

| Step                    | Command                         | Should | Did  | It said |
| ----------------------- | ------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //average:average` | pass   | pass |         |

### average-plain-body

What the lesson "Practice: the average" says of the natural body: (a + b) / 2 leaves the goal that a + b doesn't overflow. The file is written out here, because the lesson shows only the body that works.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                    | Should | Did  | It said                                                                                                                                           |
| ----------------------- | ------------------------------------------ | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //average-plain-body:average` | fail   | fail | `error: 'average' has goals that its tactic doesn't prove`<br>`goal overflow_add-result, line 5 : (args.a + args.b) < (2 ^ 8)`<br>`found 1 error` |

### bridge-big-counter

The page "The bridge" says that Rattle counts on correctly with a bigger counter, after proving that the sum fits. Here the counter is a u64, and the function asks its caller for the fact that one more fits.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                   | Should | Did  | It said |
| ----------------------- | ----------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //bridge-big-counter:bridge` | pass   | pass |         |

### bridge-full-counter

The second mistake of the page "The bridge", for which the page shows no code of Rattle: a counter in a u8 gets one more, and nothing says that it is below 255. The page says that Rattle refuses.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                    | Should | Did  | It said                                                                                                                                           |
| ----------------------- | ------------------------------------------ | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //bridge-full-counter:bridge` | fail   | fail | `error: 'one_more' has goals that its tactic doesn't prove`<br>`goal overflow_add-result, line 2 : (args.count + 1) < (2 ^ 8)`<br>`found 1 error` |

### bridge-max

The Rattle program of the page "The bridge": the example of Rattle's guide, in the four parts that the page shows (code, promise, meaning, proof), put together as the guide has them. The page says that the program gets made when the code keeps the promise.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                      | Should | Did  | It said |
| ----------------------- | ---------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //bridge-max:a` | pass   | pass |         |

### bridge-max-swapped

The third mistake of the page "The bridge": the two answers of max are swapped, so the code picks the smaller number and breaks the promise. The page says that Rattle refuses. The proof is left to the default tactic here, so that the compiler names the goal that stays open.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                              | Should | Did  | It said                                                                                                                                                                               |
| ----------------------- | ------------------------------------ | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //bridge-max-swapped:a` | fail   | fail | `error: 'max' has goals that its tactic doesn't prove`<br>`goal returns, line 5 : ⟦result ≡ specs.larger x y⟧ where x = args.x, y = args.y, result = if-x-y.value`<br>`found 1 error` |

### bridge-missing-plank

The first mistake of the page "The bridge", for which the page shows no code of Rattle: a function reads the plank with a number that comes from outside, and nothing says that the bridge has that many planks. The page says that Rattle won't build it. The lesson "Every + is a question" says that the goal is named after the list.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                     | Should | Did  | It said                                                                                                                                                 |
| ----------------------- | ------------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //bridge-missing-plank:bridge` | fail   | fail | `error: 'plank' has goals that its tactic doesn't prove`<br>`goal in_bounds-planks, line 2 : args.number < (length args.planks.now)`<br>`found 1 error` |

### bridge-plank-in-range

The same function with the fact that the page asks for: the number is inside the bridge. The page says that Rattle has to prove this before a walker goes to a plank that is there. The clause is the one of the lesson "requires".

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                      | Should | Did  | It said |
| ----------------------- | -------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //bridge-plank-in-range:bridge` | pass   | pass |         |

### clear-both-clauses

The same exercise with the second clause, and a body that does empty the list.

Result: **pass**. It is about old-new-now-3 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around old-new-now-3

| Step                    | Command                                  | Should | Did  | It said |
| ----------------------- | ---------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //clear-both-clauses:clear` | pass   | pass |         |

### clear-both-clauses-lazy

The contract with both clauses and the body that leaves the list full. Now the build has to fail, at the clause `emptied`. The file is written out here, because no lesson shows this function.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                       | Should | Did  | It said                                                                                                                                                          |
| ----------------------- | --------------------------------------------- | ------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //clear-both-clauses-lazy:clear` | fail   | fail | `error: 'clear' has goals that its tactic doesn't prove`<br>`goal returns-clause-emptied, line 5 : ⟦items.new ≡ []⟧ where items = args.items`<br>`found 1 error` |

### clear-count-only

The exercise "Find the gap" of the lesson "old, new and now": the contract that only counts, with a body that returns the length and leaves the list full. The lesson says that such a function would pass.

Result: **pass**. It is about old-new-now-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around old-new-now-2

| Step                    | Command                                | Should | Did  | It said |
| ----------------------- | -------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //clear-count-only:clear` | pass   | pass |         |

### digits

The function of the exercise "Halving", as the lesson shows it: no contract, no measure and no invariant yet. Rattle refuses it as it stands, for one reason: nothing says that count + 1 fits in a u32.

Result: **pass**. It is about loop-practice-2 (refused).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample loop-practice-2, whole and unchanged

| Step                    | Command                       | Should | Did  | It said                                                                                                                                           |
| ----------------------- | ----------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //digits:digits` | fail   | fail | `error: 'digits' has goals that its tactic doesn't prove`<br>`goal overflow_add-count, line 6 : (loop-n.count + 1) < (2 ^ 32)`<br>`found 1 error` |

### digits-solved

A full answer to the exercise "Halving": the same function with #[total], the measure that the lesson gives (n itself), and an invariant that says why the count fits: count + n is at most start. The files are written out here, because the lesson asks for the measure in words only.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                              | Should | Did  | It said |
| ----------------------- | ------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //digits-solved:digits` | pass   | pass |         |

### find-lazy

The first try at a contract for find in the lesson "Weak contracts", with the lazy body that the lesson puts under it. The lesson says: "This passes." The line above the function gives item_at its meaning, as Rattle's own example does.

Result: **pass**. It is about weak-contracts-1 (proved in context), weak-contracts-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around weak-contracts-1 and weak-contracts-2

| Step                    | Command                        | Should | Did  | It said |
| ----------------------- | ------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //find-lazy:find` | pass   | pass |         |

### find-lazy-both-clauses

The real contract of find, with both clauses, on the lazy body of the lesson "Weak contracts". The lesson says that the second clause is what stops the lazy body, so the build has to fail at the clause `miss`. The file is written out here.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                     | Should | Did  | It said                                                                                                                                                                                                                                                    |
| ----------------------- | ------------------------------------------- | ------ | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //find-lazy-both-clauses:find` | fail   | fail | `error: 'find' has goals that its tactic doesn't prove`<br>`goal returns-clause-miss, line 7 : ⟦result ≡ None → (i : ℕ) → item_at items.now i ≢ Some key⟧ where items = args.items, key = args.key, result = option-Option-make-None ℕ`<br>`found 1 error` |

### hello-project

The project of the lesson "A new project", to the letter: the two lines of MODULE.bazel with the path of this machine in place of /home/you/rattle/rattle, a copy of Rattle's .bazelversion, hello/BUILD.bazel and the program of Rattle's own tests. The command of the lesson has to build it and run it, and the program has to print hello.

Result: **pass**. It is about new-project-2 (built), new-project-3 (built), new-project-4 (built).

- `MODULE.bazel`: the sample new-project-2, whole and unchanged
- `hello/BUILD.bazel`: the sample new-project-3, whole and unchanged
- `hello/src/main.rt`: the sample new-project-4, whole and unchanged
- `.bazelversion`: a copy of `{rattle}/.bazelversion`

In new-project-2, `/home/you/rattle/rattle` became `{rattle}`.

| Step               | Command             | Should | Did  | It said |
| ------------------ | ------------------- | ------ | ---- | ------- |
| Run of the program | `bazel run //hello` | pass   | pass |         |

### is-small

The function of the same lesson that compares with ltb.

Result: **pass**. It is about values-in-clauses-2 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample values-in-clauses-2, whole and unchanged

| Step                    | Command                           | Should | Did  | It said |
| ----------------------- | --------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //is-small:is_small` | pass   | pass |         |

### is-sorted

The function of the lesson "Every + is a question", which comes from Rattle's repository. The lesson counts three questions in it and says that all three follow from the loop. Here it stands alone in a crate, with the default tactic and no invariant.

Result: **pass**. It is about every-plus-1 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample every-plus-1, whole and unchanged

| Step                    | Command                             | Should | Did  | It said |
| ----------------------- | ----------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //is-sorted:is_sorted` | pass   | pass |         |

### largest

The function of the exercise "The largest item", as the lesson shows it: no contract and no invariant yet.

Result: **pass**. It is about loop-practice-1 (proved).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample loop-practice-1, whole and unchanged

| Step                    | Command                         | Should | Did  | It said |
| ----------------------- | ------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //largest:largest` | pass   | pass |         |

### least-by-hand

The same crate `least`, with the proof by hand of the lesson "Prove min" as the whole proof file.

Result: **pass**. It is about prove-min-1 (built), first-spec-3 (proved), first-spec-2 (proved), prove-min-3 (proved).

- `BUILD.bazel`: the sample prove-min-1, whole and unchanged
- `proofs/Lib.antt`: the sample prove-min-3, whole and unchanged
- `specs/Lib.antt`: the sample first-spec-2, whole and unchanged
- `src/lib.rt`: the sample first-spec-3, whole and unchanged

| Step                    | Command                             | Should | Did  | It said |
| ----------------------- | ----------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //least-by-hand:least` | pass   | pass |         |

### least-default-tactic

The crate `least` of the lessons "Write your first spec" and "Prove min": the code, the spec and the Bazel file as the lessons show them, and the one line that asks for the default tactic as the whole proof file.

Result: **pass**. It is about prove-min-1 (built), first-spec-3 (proved), first-spec-2 (proved), prove-min-2 (proved).

- `BUILD.bazel`: the sample prove-min-1, whole and unchanged
- `proofs/Lib.antt`: the sample prove-min-2, whole and unchanged
- `specs/Lib.antt`: the sample first-spec-2, whole and unchanged
- `src/lib.rt`: the sample first-spec-3, whole and unchanged

| Step                    | Command                                    | Should | Did  | It said |
| ----------------------- | ------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //least-default-tactic:least` | pass   | pass |         |

### least-swapped

What the lesson "Prove min" tells the reader to try: the crate `least` with the two branches of min swapped, so that it gives the larger number. The build has to fail, with the goal `returns` open. The files are written out here, because the body is not the lesson's.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                             | Should | Did  | It said                                                                                                                                                                                |
| ----------------------- | ----------------------------------- | ------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //least-swapped:least` | fail   | fail | `error: 'min' has goals that its tactic doesn't prove`<br>`goal returns, line 5 : ⟦result ≡ specs.smaller x y⟧ where x = args.x, y = args.y, result = if-x-y.value`<br>`found 1 error` |

### pattern-any-some

The trap of the lessons "Propositions" and "Contracts that mislead": a plain name in a pattern. Both functions return Some(3), LIMIT is 10, and the lessons say that Rattle accepts it without a warning.

Result: **pass**. It is about misleading-1 (proved in context), propositions-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around misleading-1 and propositions-2

| Step                    | Command                               | Should | Did  | It said |
| ----------------------- | ------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //pattern-any-some:pick` | pass   | pass |         |

### pattern-equation

The clause that the lesson "Propositions" gives in its place, on a function that does return the constant.

Result: **pass**. It is about propositions-3 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around propositions-3

| Step                    | Command                               | Should | Did  | It said |
| ----------------------- | ------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //pattern-equation:pick` | pass   | pass |         |

### pattern-equation-other

The same clause on a function that returns Some(3). The build has to fail, which is what tells the equation from the pattern. The file is written out here.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                     | Should | Did  | It said                                                                                                                                                                       |
| ----------------------- | ------------------------------------------- | ------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //pattern-equation-other:pick` | fail   | fail | `error: 'pick' has goals that its tactic doesn't prove`<br>`goal returns, line 6 : ⟦result ≡ Some types.LIMIT⟧ where result = option-Option-make-Some ℕ 3`<br>`found 1 error` |

### rattle-bank

The program tests/first_programs/bank of Rattle's own, as it stands in Rattle's repository. The course shows three excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about bank-program-1 (proved and run in its own program), bank-program-2 (proved and run in its own program), bank-program-3 (printed by its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/first_programs/bank/`. No file of this repository is part of it.

| Step                    | Command                                            | Should | Did  | It said |
| ----------------------- | -------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/first_programs/bank:bank`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/first_programs/bank:bank_test` | pass   | pass |         |

### rattle-cancel

The program tests/programs/cancel of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about async-cancel-1 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/cancel/`. No file of this repository is part of it.

| Step                    | Command                                          | Should | Did  | It said |
| ----------------------- | ------------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/cancel:cancel`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/cancel:cancel_test` | pass   | pass |         |

### rattle-cards

The crate tests/programs/impl_trait/cards of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about ghost-traits-1 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/impl_trait/cards/`. No file of this repository is part of it.

| Step                    | Command                                               | Should | Did  | It said |
| ----------------------- | ----------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/impl_trait/cards:cards` | pass   | pass |         |

### rattle-cat

The program tests/programs/cat of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about io-contracts-1 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/cat/`. No file of this repository is part of it.

| Step                    | Command                                    | Should | Did  | It said |
| ----------------------- | ------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/cat:cat`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/cat:cat_test` | pass   | pass |         |

### rattle-claims

The crate compiler/proving/proof-terms/tests/examples/claims of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about prove-macro-1 (proved in its own crate), prove-macro-2 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/compiler/proving/proof-terms/tests/examples/claims/`. No file of this repository is part of it.

| Step                    | Command                                                                   | Should | Did  | It said |
| ----------------------- | ------------------------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //compiler/proving/proof-terms/tests/examples/claims:claims` | pass   | pass |         |

### rattle-clauses

The crate tests/programs/by_hand/clauses of Rattle's own, as it stands in Rattle's repository. The course shows four excerpts of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about more-clauses-1 (proved in its own crate), more-clauses-2 (proved in its own crate), more-clauses-3 (proved in its own crate), generics-closures-1 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/by_hand/clauses/`. No file of this repository is part of it.

| Step                    | Command                                                | Should | Did  | It said |
| ----------------------- | ------------------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/by_hand/clauses:clauses` | pass   | pass |         |

### rattle-counter

The program tests/programs/counter of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about threads-locks-1 (proved and run in its own program), threads-locks-2 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/counter/`. No file of this repository is part of it.

| Step                    | Command                                            | Should | Did  | It said |
| ----------------------- | -------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/counter:counter`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/counter:counter_test` | pass   | pass |         |

### rattle-counters

The crate compiler/proving/proof-terms/tests/examples/scalars/counters of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about every-plus-1 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/compiler/proving/proof-terms/tests/examples/scalars/counters/`. No file of this repository is part of it.

| Step                    | Command                                                                               | Should | Did  | It said |
| ----------------------- | ------------------------------------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //compiler/proving/proof-terms/tests/examples/scalars/counters:counters` | pass   | pass |         |

### rattle-elements

The crate compiler/proving/proof-terms/tests/examples/elements of Rattle's own, as it stands in Rattle's repository. The course shows two excerpts of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about requires-1 (proved in its own crate), old-new-now-1 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/compiler/proving/proof-terms/tests/examples/elements/`. No file of this repository is part of it.

| Step                    | Command                                                                       | Should | Did  | It said |
| ----------------------- | ----------------------------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //compiler/proving/proof-terms/tests/examples/elements:elements` | pass   | pass |         |

### rattle-errors-bodies

Rattle's own test of the errors in tests/errors/bodies.rt, as it stands in Rattle's repository. The test passes only if the compiler refuses that file and prints exactly the text of tests/errors/bodies.stderr. The course shows three excerpts of that text.

Result: **pass**. It is about linear-types-1 (printed by the compiler in its own test), read-errors-1 (printed by the compiler in its own test), read-errors-3 (printed by the compiler in its own test).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/errors/bodies.rt` and `rattle/tests/errors/bodies.stderr`. No file of this repository is part of it.

| Step                 | Command                                 | Should | Did  | It said |
| -------------------- | --------------------------------------- | ------ | ---- | ------- |
| Test of Rattle’s own | `bazel test //tests/errors:bodies_test` | pass   | pass |         |

### rattle-errors-rs-contracts

Rattle's own test of the errors in tests/errors/dialect/rs_contracts.rs, as it stands in Rattle's repository. The test passes only if the compiler refuses that file and prints exactly the text of tests/errors/dialect/rs_contracts.stderr. The course shows one excerpt of that text.

Result: **pass**. It is about read-errors-2 (printed by the compiler in its own test).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/errors/dialect/rs_contracts.rs` and `rattle/tests/errors/dialect/rs_contracts.stderr`. No file of this repository is part of it.

| Step                 | Command                                               | Should | Did  | It said |
| -------------------- | ----------------------------------------------------- | ------ | ---- | ------- |
| Test of Rattle’s own | `bazel test //tests/errors:dialect/rs_contracts_test` | pass   | pass |         |

### rattle-hello

The program tests/programs/hello of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about new-project-4 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/hello/`. No file of this repository is part of it.

| Step                    | Command                                        | Should | Did  | It said |
| ----------------------- | ---------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/hello:hello`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/hello:hello_test` | pass   | pass |         |

### rattle-invariants

The crate compiler/proving/proof-terms/tests/examples/invariants of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about invariants-models-2 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/compiler/proving/proof-terms/tests/examples/invariants/`. No file of this repository is part of it.

| Step                    | Command                                                                           | Should | Did  | It said |
| ----------------------- | --------------------------------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //compiler/proving/proof-terms/tests/examples/invariants:invariants` | pass   | pass |         |

### rattle-linear

The program tests/programs/linear of Rattle's own, as it stands in Rattle's repository. The course shows three excerpts of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about consuming-1 (proved and run in its own program), consuming-2 (proved and run in its own program), consuming-3 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/linear/`. No file of this repository is part of it.

| Step                    | Command                                          | Should | Did  | It said |
| ----------------------- | ------------------------------------------------ | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/linear:linear`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/linear:linear_test` | pass   | pass |         |

### rattle-operations

The program tests/programs/operations of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about unsafe-code-1 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/operations/`. No file of this repository is part of it.

| Step                    | Command                                                  | Should | Did  | It said |
| ----------------------- | -------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/operations:operations`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/programs/operations:operations_test` | pass   | pass |         |

### rattle-separate-a

The crate tests/programs/separate/a of Rattle's own, as it stands in Rattle's repository. The course shows four excerpts of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about first-contract-1 (proved in its own crate), first-contract-2 (proved in its own crate), first-spec-1 (proved in its own crate), cheat-sheet-2 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/separate/a/`. No file of this repository is part of it.

| Step                    | Command                                     | Should | Did  | It said |
| ----------------------- | ------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/separate/a:a` | pass   | pass |         |

### rattle-slots

The crate tests/programs/by_hand/slots of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about mut-contracts-2 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/programs/by_hand/slots/`. No file of this repository is part of it.

| Step                    | Command                                            | Should | Did  | It said |
| ----------------------- | -------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/programs/by_hand/slots:slots` | pass   | pass |         |

### rattle-stack

The crate tests/runner/stack of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The build checks the crate's contracts, its proofs and its typing.

Result: **pass**. It is about generics-closures-2 (proved in its own crate).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/runner/stack/`. No file of this repository is part of it.

| Step                    | Command                                  | Should | Did  | It said |
| ----------------------- | ---------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/runner/stack:stack` | pass   | pass |         |

### rattle-word-frequency

The program tests/first_programs/word_frequency of Rattle's own, as it stands in Rattle's repository. The course shows one excerpt of its files. The first step builds the program with its proofs. The second is Rattle's own test of it, which runs the program and compares its status and its output with what the repository expects.

Result: **pass**. It is about rust-dialect-1 (proved and run in its own program).

It runs in Rattle’s repository as it stands at that commit, on `rattle/tests/first_programs/word_frequency/`. No file of this repository is part of it.

| Step                    | Command                                                                | Should | Did  | It said |
| ----------------------- | ---------------------------------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //tests/first_programs/word_frequency:word_frequency`     | pass   | pass |         |
| Test of Rattle’s own    | `bazel test //tests/first_programs/word_frequency:word_frequency_test` | pass   | pass |         |

### rust-borrowing

The program that lends the string with & and &mut. Its output has to be the panel below it.

Result: **pass**. It is about ownership-2 (runs as Rust), ownership-3 (printed by the program).

- `main.rs`: the sample ownership-2, whole and unchanged

| Step               | Command                                   | Should | Did  | It said |
| ------------------ | ----------------------------------------- | ------ | ---- | ------- |
| Compilation        | `rustc --edition 2021 -o program main.rs` | pass   | pass |         |
| Run of the program | `./program`                               | pass   | pass |         |

### rust-grade

The first program of the lesson on Rust, as rustc compiles it. Its output has to be the panel below it, to the letter.

Result: **pass**. It is about rust-basics-1 (runs as Rust), rust-basics-2 (printed by the program).

- `main.rs`: the sample rust-basics-1, whole and unchanged

| Step               | Command                                   | Should | Did  | It said |
| ------------------ | ----------------------------------------- | ------ | ---- | ------- |
| Compilation        | `rustc --edition 2021 -o program main.rs` | pass   | pass |         |
| Run of the program | `./program`                               | pass   | pass |         |

### rust-moved-value

The program that uses a string after giving it away. rustc has to refuse it for that reason: error E0382, a borrow of the moved value `name`.

Result: **pass**. It is about ownership-1 (refused by Rust).

- `main.rs`: the sample ownership-1, whole and unchanged

| Step                    | Command                                   | Should | Did  | It said                                                                                    |
| ----------------------- | ----------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------ |
| Refusal that was wanted | `rustc --edition 2021 -o program main.rs` | fail   | fail | `error[E0382]: borrow of moved value: 'name'`<br>`error: aborting due to 1 previous error` |

### rust-shapes

The program with a struct, an enum and Option from the lesson on Rust. Its output has to be the panel below it.

Result: **pass**. It is about rust-basics-3 (runs as Rust), rust-basics-4 (printed by the program).

- `main.rs`: the sample rust-basics-3, whole and unchanged

| Step               | Command                                   | Should | Did  | It said |
| ------------------ | ----------------------------------------- | ------ | ---- | ------- |
| Compilation        | `rustc --edition 2021 -o program main.rs` | pass   | pass |         |
| Run of the program | `./program`                               | pass   | pass |         |

### rust-total

The exercise's starting program, which adds up three amounts. The lesson shows no output for it, so this case only says what it has to print: 250 + 1,000 + 5.

Result: **pass**. It is about rust-practice-1 (runs as Rust).

- `main.rs`: the sample rust-practice-1, whole and unchanged

| Step               | Command                                   | Should | Did  | It said |
| ------------------ | ----------------------------------------- | ------ | ---- | ------- |
| Compilation        | `rustc --edition 2021 -o program main.rs` | pass   | pass |         |
| Run of the program | `./program`                               | pass   | pass |         |

### rust-total-checked

The exercise's solution with checked_add, checked apart from the exercise. Its output has to be the panel below it: a total that fits, and None for one that doesn't.

Result: **pass**. It is about rust-practice-2 (runs as Rust), rust-practice-3 (printed by the program).

- `main.rs`: the sample rust-practice-2, whole and unchanged

| Step               | Command                                   | Should | Did  | It said |
| ------------------ | ----------------------------------------- | ------ | ---- | ------- |
| Compilation        | `rustc --edition 2021 -o program main.rs` | pass   | pass |         |
| Run of the program | `./program`                               | pass   | pass |         |

### share-two-goals

The function of the exercise "Count the goals". The lesson says that two goals stay open: the division needs people to be other than 0, and the sum has to fit in a u32.

Result: **pass**. It is about every-plus-2 (refused).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: the sample every-plus-2, whole and unchanged

| Step                    | Command                               | Should | Did  | It said                                                                                                                                                                                                                         |
| ----------------------- | ------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //share-two-goals:share` | fail   | fail | `error: 'share' has goals that its tactic doesn't prove`<br>`goal nonzero_div-result, line 2 : 0 < args.people`<br>`goal overflow_add-result, line 2 : ((args.total / args.people) + args.bonus) < (2 ^ 32)`<br>`found 1 error` |

### share-with-nobody

The contract of the exercise "Spot the problem", on a body that gives 0 when there is nobody to share with. The lesson says that the contract asks for exactly that.

Result: **pass**. It is about misleading-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around misleading-2

| Step                    | Command                                 | Should | Did  | It said |
| ----------------------- | --------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //share-with-nobody:share` | pass   | pass |         |

### sift

The whole crate of Rattle's skills/rattle/SKILL.md, which the final project of the course is built on. The proof file is the one that the lesson shows, with the block of imports that SKILL.md says to paste where the comment stands.

Result: **pass**. It is about capstone-proof-1 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: text of this repository around capstone-proof-1
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                   | Should | Did  | It said |
| ----------------------- | ------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //sift:sift` | pass   | pass |         |

### sift-below-append

The same crate with the lemma of the lesson "Lemmas by induction" above the default tactic, and the line of the lesson that adds it to the set.

Result: **pass**. It is about induction-1 (proved in context), induction-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: text of this repository around induction-1 and induction-2
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                | Should | Did  | It said |
| ----------------------- | -------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //sift-below-append:sift` | pass   | pass |         |

### sift-count-small

The same crate with the third function of the exercise "Extend the crate", and an invariant for its loop as the lesson describes it: the count so far plus the length of below for what is left is the final answer, and the count plus the number of items left is at most the length of the list.

Result: **pass**. It is about capstone-proof-2 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around capstone-proof-2

| Step                    | Command                               | Should | Did  | It said |
| ----------------------- | ------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //sift-count-small:sift` | pass   | pass |         |

### sift-keeps-equal

The first change of "Now break it" in the lesson "The proofs": x < limit becomes x <= limit. The lesson says that small then has an open goal.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                               | Should | Did  | It said                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Refusal that was wanted | `bazel build //sift-keeps-equal:sift` | fail   | fail | `error: 'small' has goals that its tactic doesn't prove`<br>`goal loop-x-preserved, line 10 : small.loop-x { this-call = this-call; args = args; items = args.items; limit = args.limit; kept = if-x-limit.kept; x-iterator = borrow-next.new; kept-initial = new-kept.result; x-iterator-initial = into_iter.result; target = target; }`<br>`found 1 error` |

### sift-one-goal-left

The crate of the final project without the answer for the clause `miss`. The lesson "The proofs" says that the default tactic does everything but that one goal.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                 | Should | Did  | It said                                                                                                                                                                                                                                                     |
| ----------------------- | --------------------------------------- | ------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Refusal that was wanted | `bazel build //sift-one-goal-left:sift` | fail   | fail | `error: 'find' has goals that its tactic doesn't prove`<br>`goal returns-clause-miss, line 30 : ⟦result ≡ None → (i : ℕ) → item_at items.now i ≢ Some key⟧ where items = args.items, key = args.key, result = option-Option-make-None ℕ`<br>`found 1 error` |

### sift-skips-positions

The second change of "Now break it": i += 1 becomes i += 2. The lesson says that find then has an open goal, the one about the invariant.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                   | Should | Did  | It said                                                                                                                                                                                                                                                |
| ----------------------- | ----------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Refusal that was wanted | `bazel build //sift-skips-positions:sift` | fail   | fail | `error: 'find' has goals that its tactic doesn't prove`<br>`goal loop-i-preserved, line 24 : find.loop-i { this-call = this-call; args = args; items = args.items; key = args.key; i = i.result; i-initial = 0; target = target; }`<br>`found 1 error` |

### sift-without-miss

The third change of "Now break it": find loses its clause `miss` and returns None at once, and the proofs lose what they say about find. The lesson says that it passes.

Result: **pass**. It is about no sample: it checks something that the site says in words.

- `BUILD.bazel`: written for this case
- `proofs/Invariants.antt`: written for this case
- `proofs/Lib.antt`: written for this case
- `specs/Lib.antt`: written for this case
- `src/lib.rt`: written for this case

| Step                    | Command                                | Should | Did  | It said |
| ----------------------- | -------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //sift-without-miss:sift` | pass   | pass |         |

### take-first

The contract of the exercise "Take from the front", on a body that removes the first item with Vec::remove.

Result: **pass**. It is about mut-contracts-3 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around mut-contracts-3

| Step                    | Command                               | Should | Did  | It said |
| ----------------------- | ------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //take-first:take_first` | pass   | pass |         |

### three-propositions

The three answers of the exercise "Translate to AnTT", each as the requires of a function that has what it names. It shows that Rattle reads each as a statement.

Result: **pass**. It is about propositions-4 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around propositions-4

| Step                    | Command                                       | Should | Did  | It said |
| ----------------------- | --------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //three-propositions:statements` | pass   | pass |         |

### withdraw-below-zero

The contract of the lesson "How Rattle values look in a contract" that subtracts, with a body that gives 0 when the amount is larger than the balance. The lesson says that the contract promises 0 then.

Result: **pass**. It is about values-in-clauses-1 (proved in context).

- `BUILD.bazel`: written for this case
- `proofs/Lib.antt`: written for this case
- `src/lib.rt`: text of this repository around values-in-clauses-1

| Step                    | Command                                      | Should | Did  | It said |
| ----------------------- | -------------------------------------------- | ------ | ---- | ------- |
| Compilation with proofs | `bazel build //withdraw-below-zero:withdraw` | pass   | pass |         |

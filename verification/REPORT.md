# What the tools said about the course’s code

This file is written by `npm run verify:samples`. Don’t edit it by hand: run the command again. [README.md](README.md) explains the words and how to repeat the run.

- Rattle: https://github.com/anthropics/rattle at commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`

| Tool  | Which one                             |
| ----- | ------------------------------------- |
| rustc | `rustc 1.85.1 (4eb161250 2025-03-15)` |

## In short

6 cases ran, and 6 passed.

| What the steps were     | Steps that passed |
| ----------------------- | ----------------- |
| Compilation             | 5                 |
| Run of the program      | 5                 |
| Refusal that was wanted | 1                 |

The course has 120 code panels. 68 are excerpts of Rattle’s repository, which [provenance.json](provenance.json) compares with the files they name. 41 were written for the course and carry a label. The other 11 are terminal commands, output and pictures in text. This is what the runs showed:

| What a run showed                                   | Samples |
| --------------------------------------------------- | ------- |
| runs as Rust                                        | 5       |
| printed by the program                              | 4       |
| refused by Rust                                     | 1       |
| nothing: a sample of the course that no run checked | 35      |

## Sample by sample

Every sample that was written for the course, and every other panel that a run looked at.

| Sample              | Kind   | Label in the lesson | What a run showed      | Case                                      |
| ------------------- | ------ | ------------------- | ---------------------- | ----------------------------------------- |
| new-project-2       | bazel  | not compiled        | nothing                |                                           |
| new-project-3       | bazel  | not compiled        | nothing                |                                           |
| rust-basics-1       | rust   | runs as Rust        | runs as Rust           | [rust-grade](#rust-grade)                 |
| rust-basics-2       | output |                     | printed by the program | [rust-grade](#rust-grade)                 |
| rust-basics-3       | rust   | runs as Rust        | runs as Rust           | [rust-shapes](#rust-shapes)               |
| rust-basics-4       | output |                     | printed by the program | [rust-shapes](#rust-shapes)               |
| ownership-1         | rust   | Rust refuses it     | refused by Rust        | [rust-moved-value](#rust-moved-value)     |
| ownership-2         | rust   | runs as Rust        | runs as Rust           | [rust-borrowing](#rust-borrowing)         |
| ownership-3         | output |                     | printed by the program | [rust-borrowing](#rust-borrowing)         |
| rust-practice-1     | rust   | runs as Rust        | runs as Rust           | [rust-total](#rust-total)                 |
| rust-practice-2     | rust   | runs as Rust        | runs as Rust           | [rust-total-checked](#rust-total-checked) |
| rust-practice-3     | output |                     | printed by the program | [rust-total-checked](#rust-total-checked) |
| ensures-1           | rattle | not compiled        | nothing                |                                           |
| old-new-now-2       | rattle | not compiled        | nothing                |                                           |
| old-new-now-3       | rattle | not compiled        | nothing                |                                           |
| marks-1             | rattle | not compiled        | nothing                |                                           |
| weak-contracts-1    | rattle | not compiled        | nothing                |                                           |
| weak-contracts-2    | rattle | not compiled        | nothing                |                                           |
| weak-contracts-4    | rattle | not compiled        | nothing                |                                           |
| antt-basics-1       | antt   | not compiled        | nothing                |                                           |
| values-in-clauses-1 | rattle | not compiled        | nothing                |                                           |
| values-in-clauses-2 | rattle | not compiled        | nothing                |                                           |
| first-spec-2        | antt   | not compiled        | nothing                |                                           |
| first-spec-3        | rattle | not compiled        | nothing                |                                           |
| lists-recursion-3   | antt   | not compiled        | nothing                |                                           |
| propositions-2      | antt   | not compiled        | nothing                |                                           |
| propositions-3      | rattle | not compiled        | nothing                |                                           |
| propositions-4      | antt   | not compiled        | nothing                |                                           |
| prove-min-1         | bazel  | not compiled        | nothing                |                                           |
| prove-min-2         | antt   | not compiled        | nothing                |                                           |
| prove-min-3         | antt   | not compiled        | nothing                |                                           |
| every-plus-2        | rattle | not compiled        | nothing                |                                           |
| three-answers-1     | rattle | not compiled        | nothing                |                                           |
| three-answers-2     | rattle | not compiled        | nothing                |                                           |
| three-answers-3     | rattle | not compiled        | nothing                |                                           |
| three-answers-4     | rattle | not compiled        | nothing                |                                           |
| average-practice-1  | rattle | not compiled        | nothing                |                                           |
| induction-2         | antt   | not compiled        | nothing                |                                           |
| induction-5         | antt   | not compiled        | nothing                |                                           |
| loop-practice-1     | rattle | not compiled        | nothing                |                                           |
| loop-practice-2     | rattle | not compiled        | nothing                |                                           |
| mut-contracts-3     | rattle | not compiled        | nothing                |                                           |
| misleading-1        | rattle | not compiled        | nothing                |                                           |
| misleading-2        | rattle | not compiled        | nothing                |                                           |
| capstone-proof-2    | rattle | not compiled        | nothing                |                                           |

## Case by case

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

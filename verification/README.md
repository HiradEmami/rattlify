# Is the code in the course right?

The course shows 120 pieces of code. This folder holds what was checked about them, how, and with which tools, so
that anybody can repeat it.

- **[REPORT.md](REPORT.md)** is the result, sample by sample. A program writes it; nobody edits it by hand.
- **[results.json](results.json)** is the same result for programs.
- **[provenance.json](provenance.json)** says where every sample "From the repository" stands in Rattle's repository.
- **[cases/](cases)** has the small projects that put the course's own samples in front of the real tools, and the
  crates of Rattle's own that the course shows excerpts of.
- **[compiler/RECORD.txt](compiler/RECORD.txt)** says how the compiler of those results was built from Rattle's source.

Rattle is pinned to one commit of <https://github.com/anthropics/rattle>. `src/learn/build.mjs` names it, the course
links to it, and every record here is about that commit and no other.

## Where things stand

|                                                       | Samples | Checked how                                                                                                                                                               |
| ----------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Excerpts of Rattle's repository                       | 68      | Compared with the file they name at the pinned commit: 66 word for word, 2 with lines left out. 37 also went through Rattle's compiler or AnTT: see the second list below |
| Rust programs of the first lessons                    | 6       | Compiled and run by `rustc`; one has to be refused, with the error that the lesson describes                                                                              |
| Output panels below those programs                    | 4       | Has to be exactly what the program prints                                                                                                                                 |
| Rattle, AnTT and Bazel samples written for the course | 35      | Checked with the tools built from Rattle's source, 32 with its compiler and 3 with AnTT alone: see the list below                                                         |
| Terminal commands, a folder tree, signs               | 7       | Nothing to compile                                                                                                                                                        |

The 35 samples, by what a run showed:

| Label on the page                              | Samples | What a run showed                                                        |
| ---------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| "Checked with the Rattle compiler"             | 13      | The sample is a whole file of a crate that built with its proofs checked |
| "Checked with the Rattle compiler, in context" | 13      | The same, inside a file that this repository wrote around the fragment   |
| "Rattle refuses this one"                      | 3       | The build fails with the goals that the lesson names, and no other       |
| "Checked with AnTT, in context"                | 3       | `antt check` accepts it without holes, under the imports that it needs   |
| "Built with Bazel and the Rattle compiler"     | 3       | It is a `MODULE.bazel` or `BUILD.bazel` of a project that Bazel built    |

The 68 excerpts, by what a run showed:

| What a run showed                                 | Excerpts | What that means                                                                                    |
| ------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------- |
| "proved in its own crate"                         | 17       | Rattle built, with its proofs, the crate of Rattle's repository that the excerpt is cut from       |
| "proved and run in its own program"               | 12       | The same for a program. Rattle's own test then ran it and compared its status and its output       |
| "printed by its own program"                      | 1        | The excerpt is cut from the output that this test compares                                         |
| "printed by the compiler in its own test"         | 4        | Rattle's own test passes only if the compiler refuses a file and prints exactly this text          |
| "proved in context", "checked by AnTT in context" | 3        | A case of the course has the excerpt inside one of its files                                       |
| Nothing                                           | 31       | Cut from Rattle's guide, reference, skills and READMEs. Compared as text, and no compiler saw them |

The first four rows are 34 excerpts, from 19 crates and tests of Rattle's own. Those ran where they stand in Rattle's
repository at the pinned commit, with no file of this repository added. Two of those excerpts also went through a
case of the course.

There are 73 cases, and all pass: 6 for Rust, 2 for AnTT alone, 32 that build with proofs, 14 that Rattle has to
refuse, and 19 that build or test a crate of Rattle's own. Eighteen of them carry no sample. Six check what the page
"The bridge" says about Rattle: that it refuses a list item that may be missing, a full counter and two swapped
answers, and builds each program once the mistake is put right. Twelve check what a lesson says in words: that the
natural body of the average overflows, that the lazy `find` is stopped by its second clause, that the three changes of
"Now break it" in the final project do what the lesson predicts (two fail with the goal that it names, the third still
passes), and that the exercise "Halving" has an answer that builds.

The compiler corrected the course twice. The lesson "Practice: the average" said that its proof had not been checked,
and Rattle's default tactic proves it. The function of the exercise "Halving" is refused as the lesson shows it,
because nothing says that `count + 1` fits in a `u32`. The lesson now says so.

## The compiler

Anthropic offers no compiler to download, so the compiler was built from Rattle's source, on GitHub's runners, by the
workflow [`compiler.yml`](../.github/workflows/compiler.yml). [RECORD.txt](compiler/RECORD.txt) is the record of that
build, as the build itself wrote it.

|                |                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Source         | <https://github.com/anthropics/rattle> at `3237c1496bb7566637d2bacf51c67d8c984d4e56`                                                         |
| Build          | [Run 52426530934](https://github.com/HiradEmami/rattlify/actions/runs/52426530934), 29 December 2026, 6 hours and 25 minutes, in three parts |
| Steps          | The functions of Rattle's `bootstrap/steps.sh`, in the order and with the arguments of `bootstrap.sh`                                        |
| Machines       | GitHub's `ubuntu-24.04` runners: 4 threads, 15.6 GiB of memory and 27 GiB of swap                                                            |
| Tools          | The toolchain that Rattle's source names: rustc 1.99.0-nightly (d453bdd8f 2026-08-14), and gcc 13.3.0                                        |
| Compiler steps | 3,141 in stages 2 to 5, and none failed                                                                                                      |
| The last check | Stages 4 and 5 are equal, byte for byte, as Rattle's bootstrap demands                                                                       |
| `rattle`       | sha256 `f33002fbf311d44a0c1d4df229dbcbed5bdb06e401a992fb12f615fdc35747e0`                                                                    |
| `antt`         | sha256 `55f2587edfe34a4f843495b76ab23f3bd9d75234a68aae300c6ef269ade8918a`                                                                    |

Rattle's README asks for 12 cores, 32 GiB and four to six hours in one go. A runner has less of everything and stops
a job after six hours, so the build ran in three jobs, each going on where the one before stopped.
[.github/compiler-bootstrap/README.md](../.github/compiler-bootstrap/README.md) says exactly what differs from
`./bootstrap.sh`, and why none of it changes what a compiler is given or what it writes.

The compiler is there to download, as [a release of this repository](https://github.com/HiradEmami/rattlify/releases/tag/rattle-compiler-3237c14):
one file with `rattle`, `antt`, `RECORD.txt`, and the licence and notice of every part of Rattle's source. The workflow
[`package-compiler.yml`](../.github/workflows/package-compiler.yml) made that file from the build and tried it as a
reader would, in an empty folder with a fresh copy of Rattle's source.

Every run of the samples first does the first command of Rattle's README with this compiler,
`echo hello | bazel run //tests/programs/cat`. It has to prove that program, run it and print `hello`.

Rattle's Bazel rules take the compiler from that build. They build AnTT themselves, from the same source, and check
Rattle's logic and standard library before the first crate. The two cases for AnTT alone use the `antt` of the build.
The other tools of the records are Bazel 9.3.1, which Rattle's `.bazelversion` names, and rustc 1.85.1 for the Rust
samples.

`npm run check:samples` holds the records to this: `results.json` has to name the checksums of `RECORD.txt`, and
`RECORD.txt` the commit of the course.

## The words

A lesson's sample carries one line that says where it comes from. Each such label is a claim, and each claim needs
its own kind of evidence:

| Label in the lesson                            | It claims                                                    | Evidence                                               |
| ---------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------ |
| "From the repository"                          | This text stands in the named file of Rattle's repository    | `provenance.json`, made by `npm run verify:provenance` |
| "Run as Rust for this course"                  | `rustc` compiles it, and it runs                             | A case with the result "runs as Rust"                  |
| "Rust refuses this one"                        | `rustc` refuses it, for the reason that the lesson gives     | A case with the result "refused by Rust"               |
| "Checked with the Rattle compiler"             | Rattle builds this file as it stands, with its proofs        | A case with the result "proved"                        |
| "Checked with the Rattle compiler, in context" | Rattle builds a crate that has this text in one of its files | A case with the result "proved in context"             |
| "Rattle refuses this one"                      | Rattle refuses it, for the reason that the lesson gives      | A case with the result "refused"                       |
| "Checked with AnTT"                            | AnTT accepts this file as it stands                          | A case with the result "checked by AnTT"               |
| "Checked with AnTT, in context"                | AnTT accepts a file that has this text in it                 | A case with the result "checked by AnTT in context"    |
| "Built with Bazel and the Rattle compiler"     | Bazel builds the project that this file is part of           | A case with the result "built"                         |
| "Course example, not compiled"                 | Nothing. No compiler has seen it.                            | None                                                   |

No sample says "not compiled", and `npm run check:samples` keeps it so: it fails while a lesson carries that label.
The label is for a draft, until its code has been through a case.

"From the repository" is a claim about text and not about a compiler, so that label needs no run. Half of the
excerpts have one all the same: the table under "Where things stand" says which.

A case says one of these things about a sample, and the checks keep the words apart:

| A case says            | It means                                                                                                    |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| runs as Rust           | `rustc` compiled the sample as a whole file, and the program ran                                            |
| refused by Rust        | `rustc` refused the whole file with the error that the case names                                           |
| printed by the program | The panel is, to the letter, what that program printed                                                      |
| proved                 | The sample is a whole file of a crate that Rattle built **with proofs on**: compiled, and every goal proved |
| proved in context      | The same, but the sample stands inside a file that this repository wrote around it                          |
| refused                | Rattle refused the whole file, with the error or the open goal that the case names                          |
| checked by AnTT        | AnTT accepted the sample as a whole file, with no hole                                                      |
| built                  | Bazel built the project that has the sample as one of its files                                             |

A case about a crate of Rattle's own says one of these about an excerpt:

| A case says                             | It means                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| proved in its own crate                 | Rattle built, with proofs on, the crate of its repository that the excerpt is cut from, as that crate stands |
| proved and run in its own program       | The same for a program, and Rattle's own test ran it and compared its status and output with what it expects |
| printed by its own program              | The excerpt is cut from the file that this test compares the program's output with                           |
| printed by the compiler in its own test | Rattle's own test passed: the compiler refuses the file of the test and prints exactly this text             |

Three rules keep this honest:

- **A proof is a proving build.** `rattle build --unproved`, `proved = False`, `--allow-holes` and `.dev` targets
  skip proofs or give no verdict, so no case uses them as evidence. A compilation alone is never called a proof.
- **A wanted error has to be that error.** A step that should fail names what the tool has to say. Any other failure
  fails the case.
- **A fragment stays a fragment.** A case may only say "proved" or "checked by AnTT" about a sample that is a file of
  its own, unchanged. If this repository adds lines around it, the case has to say "in context", and the report shows
  every file of the case and what it is made of.

## The commands

| Command                     | Needs                    | What it does                                                                             |
| --------------------------- | ------------------------ | ---------------------------------------------------------------------------------------- |
| `npm run check:samples`     | Nothing                  | Checks that the lessons still show the code that was checked. It runs with every change. |
| `npm test -- samples`       | Nothing                  | Tests those checks, and compares the built pages with the lessons                        |
| `npm run verify:provenance` | The internet, or a clone | Compares every excerpt with Rattle's repository again and writes `provenance.json`       |
| `npm run verify:samples`    | The real tools, on Linux | Runs every case and writes `results.json` and `REPORT.md`                                |

`npm run check:samples` takes a second. It fails when

- the code of a sample differs between two of the course's languages;
- an excerpt was edited after it was compared with the repository;
- a label claims more than a recorded run showed about exactly this text;
- a case, or the code that it used, changed after it ran;
- the records are about another commit of Rattle than the one the course names.

So an edit to a checked sample turns the check red until somebody runs the case again. It can't be forgotten.

## Repeating the full run

### On GitHub

This needs no Linux machine and costs nothing for a public repository.

1. The workflow [Check the samples](../.github/workflows/samples.yml) fetches the compiler from the release,
   compares it with `RECORD.txt`, runs Rattle's own example and then every case. It ends with the two checks that
   need no compiler. It takes about six minutes, and about half an hour when Bazel's cache is empty, as in the first
   run on a branch.
2. It fails unless the run gives `results.json` and `REPORT.md` again exactly as they are committed. So a green run
   is a repetition of the whole record.
3. After a change to a sample or a case, start it by hand on your branch. It then fails at "The records stay as they
   are", and its artifact `samples-results` holds the new records and the tools' output for every case. Commit the
   two records with the change.

The release has no end date. GitHub keeps the logs of the build, and the artifact that the release was packed from,
for 90 days: until 29 March 2027. After that, the page of the run still shows its jobs and their times, and
`RECORD.txt` and the release stay. For another commit of Rattle, the workflow
[Build the compiler](../.github/workflows/compiler.yml) has to build a compiler again, which takes six and a half
hours: [.github/compiler-bootstrap/README.md](../.github/compiler-bootstrap/README.md).

### On your own machine

You need x86-64 Linux, where Rattle runs, and a compiler. Take the one of [the release](https://github.com/HiradEmami/rattlify/releases/tag/rattle-compiler-3237c14),
whose page says where to put it, or build it yourself:

```sh
git clone https://github.com/anthropics/rattle
cd rattle
git checkout 3237c1496bb7566637d2bacf51c67d8c984d4e56
(cd antt && rustup target add x86_64-unknown-linux-musl)
(cd rattle && ./bootstrap.sh)
```

That is Rattle's own way to build, from [its README](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/README.md#building-from-source).
It takes four to six hours on 12 cores with 32 GiB of memory, and ends by checking that two builds of the compiler
match byte for byte. Then, in this repository:

```sh
RATTLE_HOME=/path/to/that/clone npm run verify:samples
```

- `RATTLE_HOME` has to be at the pinned commit with no edited files, or the run stops.
- Bazelisk has to be installed as `bazel`, as Rattle's README asks, and `rustc` is ordinary Rust.
- `RUSTC`, `BAZEL` and `ANTT` name another program than the one on your path.
- The projects are written to `RATTLIFY_VERIFY_WORK`, by default a folder for temporary files, with a `steps.log`
  for every case. Each project is a Bazel module of its own that points at your clone, as the lesson "A new project"
  teaches.
- `npm run verify:samples -- rust-grade rust-shapes` runs only those cases. The Rust cases need no Rattle.

A tool that is missing stops the run and nothing is written. A case never passes because it could not run. Your own
compiler may have another checksum than the one of `RECORD.txt`. Then `npm run check:samples` says so, and the
records that you made are yours and not the ones of this repository.

## What a case looks like

```
cases/rust-grade/
  case.json        what the case is about, what it shows, and the steps
  files/main.rs    one line: @@SAMPLE rust-basics-1@@
```

The files of a case don't repeat the course's code. They name it, and the text comes out of the lessons when the case
runs: `@@SAMPLE first-spec-3@@` is the third sample of the lesson `first-spec`, and `@@SAMPLE propositions-4 line 3@@`
is one line of a sample. So what is checked is the text on the page and never a copy of it.

In `case.json`:

- `about` says in a sentence what the case shows.
- `establishes` gives, for each sample, one of the words of the table above.
- `steps` are the commands. Each has a `check` (`compile`, `check`, `proof`, `build`, `run`, `refusal` or `test`), a
  `tool` (`rustc`, `antt`, `bazel`, `rattle`, or a program that the case built, as `./program`), its `args`, and
  `expect`, which is `pass` or `fail`. `stdout` is what it has to print, to the letter. `says` lists patterns that a
  line of its output has to match, and `never` patterns that no line may match.
- `replace` changes a text inside a sample that every reader has to change too, such as the path to their own copy of
  Rattle. The report shows each such change.
- `copy` takes a file from Rattle's repository into the project, such as its `.bazelversion`.
- `source` makes it a case about a crate or a test of Rattle's own. It lists the files or folders of Rattle's
  repository that the excerpts are cut from. Such a case has no `files`, its steps run in Rattle's repository as it
  stands, and it may only speak about excerpts of those very files. `verify:provenance` is what ties each excerpt to
  its file, and `RATTLE_HOME` has to be at the pinned commit with no edited file.

A case for Rattle is a crate: `BUILD.bazel`, `src/lib.rt`, and where they are needed `specs/Lib.antt`,
`proofs/Lib.antt` and `proofs/Invariants.antt`. Its step is `bazel build //the-case:the-crate`, which is a proving
build. A case that has to fail gives the first line of the error, each goal that has to be open, and a pattern that
no other goal may match.

## What this does not show

- That the course's explanations are right. A compiler checks code, and people check prose. Twelve cases check
  sentences of the lessons, and the audit that came with this work compared the lessons with Rattle's documentation
  at the pinned commit. Many sentences have neither behind them, mostly in the later lessons on async code, floats,
  threads and the dialect.
- That the 31 excerpts of Rattle's documentation compile. They are compared with Rattle's guide, reference, skills
  and READMEs as text. The other 37 excerpts went through the tools: 36 through Rattle's compiler, and 1 through
  AnTT alone. 34 of them ran in the crate or the test of Rattle's own that they are cut from. That shows the crate as
  a whole, and the excerpt as a part of it.
- That a fragment is right by itself. "In context" means that the crate around it built. The report shows each such
  crate, so that a reader can judge whether the context is a fair one.
- Anything about the translations beyond their code, which is the same in all eleven languages.
- Anything about the game, the puzzles and the other activities. They are small simulations in the browser, and none
  of them runs Rattle. Only the page "The bridge" has cases behind what it says about Rattle, and its drawings are
  a simulation too.
- Anything about another commit of Rattle, another target than x86-64 Linux, or a compiler that was built another way.
  The build ran once. It shows that its own stages 4 and 5 are equal, and not that a second build gives the same
  bytes.
- That Rattle itself is right. No theorem covers the compiler, as its own bootstrap says when it ends, and Rattle's
  [threat model](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)
  lists what a verdict trusts.

# Rattlify

[![Start learning Rattle in your browser. Open Rattlify, with 65 lessons in 11 languages.](docs/start-learning.svg)](https://hirademami.github.io/rattlify/)

**[Open Rattlify](https://hirademami.github.io/rattlify/)** · [Try a puzzle](https://hirademami.github.io/rattlify/puzzles/#biggest) · [Start the course](https://hirademami.github.io/rattlify/learn/) · [Download for offline use](https://github.com/HiradEmami/rattlify/releases/latest)

**A friendly, unofficial guide to [Rattle](https://github.com/anthropics/rattle), Anthropic's new programming
language.** Rattle looks like Rust, but a function can also _promise_ what it does, and the compiler checks a proof that
it keeps its promise.

[![Open Rattlify. The canyon leads to the bridge, the game, the course and the cheat sheet.](docs/start.webp)](https://hirademami.github.io/rattlify/)

- **The course**: 65 short lessons with exercises and quizzes, from your first contract to proofs about loops. It also
  teaches the bit of Rust that you need.
- **Stampede!**: numbers storm towards a bridge, and you stop the ones that break the rule. Until 256 come at once, and
  only a proof can help.
- **Puzzles**: the lazy helper keeps every promise you ask for, with as little work as possible. Can you ask for the
  right ones?
- **The cheat sheet**: the language on one page, with a search that understands questions. Also as a PDF.
- **Posters, desk mats and mouse pads**: the cheat sheet for your wall and your desk, bright and dark, ready to print.
- **The bridge**: five programming languages cross a bridge with a missing plank. Watch what each one does.

The course comes in two looks, the canyon and a plain one, each of them bright and dark. All pages are made for phones
and big screens. It is a static website without a server, a framework, cookies or tracking. What you have done in the
course stays in your browser. Only the fonts come from elsewhere, from Google Fonts.

> [!NOTE]
> Rattlify is not made, checked or supported by Anthropic. It was written from Rattle's public
> documentation and source code in December 2026. Its code was checked with a compiler built from that source, as the
> next section says, but Rattle's syntax is still changing. If you find a mistake, please
> [open an issue](../../issues/new/choose).

## Is the code in the course right?

Every piece of code in the course says where it comes from, and a check that runs with every change keeps those
labels true. The course is about one commit of Rattle,
[`3237c14`](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56), and so is every
check.

**The compiler.** Anthropic offers no compiler to download, so one was built for this course from Anthropic's source
at that commit, with the steps of Rattle's own `bootstrap.sh`, on GitHub's runners: [the
build](https://github.com/HiradEmami/rattlify/actions/runs/52426530934) took 6 hours and 25 minutes. It ended as
Rattle's bootstrap has to end, with stages 4 and 5 of the compiler equal byte for byte.
[verification/compiler/RECORD.txt](verification/compiler/RECORD.txt) has the checksums, the tools and the machines. No
fork and no compiler that somebody else built was used. You can [download that
compiler](#get-the-compiler-without-the-build).

**What it checked.** 73 cases put the code of the course in front of the real tools, and all 73 give the result that
the course says they give.

| Code in the course                           | Samples | What was checked                                                                                                                                                                          |
| -------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Excerpts of Rattle's repository              | 68      | Each is compared with the file it names at that commit: 66 word for word, 2 with lines left out and marked. 37 also went through Rattle's compiler or AnTT, as the second list below says |
| Rust programs of the first lessons           | 6       | `rustc` compiles and runs them, their output is the panel on the page, and the one that should fail does                                                                                  |
| Rattle, AnTT and Bazel samples of the course | 35      | All of them went through the tools that were built from Rattle's source: 32 through the compiler, and 3 through AnTT alone. The list below says how                                       |

Of those 35 samples:

- **26 build with their proofs checked.** 13 are whole files that Rattle builds as they stand on the page. 13 are
  fragments, checked inside a small crate that adds what they leave out, such as a body or an import. The page says
  "in context" above those.
- **3 are refused, as their lessons say.** Each lesson names the goals that stay open, and the compiler names exactly
  those goals and no other.
- **3 are accepted by AnTT**, without holes, under the imports that they need. AnTT is the language of Rattle's
  specs and proofs. Its own tool, `antt check`, ran alone here, and the compiler did not see these three.
- **3 are files of projects that Bazel builds**, such as the two-line `MODULE.bazel` of the lesson "A new project",
  which builds and runs outside Rattle's own folder.

Of the 68 excerpts:

- **34 are cut from crates and tests of Rattle's own**, and the compiler went through each of those where it stands in
  Rattle's repository, with nothing added. 9 crates build with their proofs checked. 8 programs build with their
  proofs and pass Rattle's own test, which runs the program and compares its status and its output. 2 more of Rattle's
  tests pass only if the compiler prints, word for word, the errors that the lessons quote.
- **3 more, cut from Rattle's two skills, went through a case of the course**, like the fragments above. Two stand
  inside a small crate that Rattle builds with its proofs, and one inside a file that AnTT accepts.
- **The other 31 are cut from Rattle's documentation**: its guide, its reference, its two skills and its READMEs.
  They are compared as text, and no compiler saw them here.

Twelve more cases check what lessons say in words. The three changes of "Now break it" in the final project do what
the lesson predicts, for example: two fail with the goal that it names, and the third still passes. Six cases do the
same for the page "The bridge", which is no part of the course. Rattle refuses a list item that may be missing, a
full counter and two swapped answers, and it builds each program once the mistake is put right.

The words are kept apart on purpose:

- **A proof is a proving build**: `bazel build` with Rattle's rules, which checks the contracts, the theorem and the
  typing of a crate. No case uses `--unproved`, `--allow-holes` or a `.dev` target as evidence, and a compilation
  alone is never called a proof.
- **A refusal has to be the right refusal.** A case that should fail names the function and the goals. Any other
  error fails the case.
- **A fragment stays a fragment.** The report shows every file of every case and which lines this repository added.

The compiler also corrected the course twice. The lesson on the average said that its proof had not been checked:
Rattle's default tactic proves it. And the function of the exercise "Halving" is refused as it stands, because
nothing says that its counter fits in a `u32`. The lesson now says so, and a full answer is one of the cases.

What no compiler checked: the explanations in prose beyond those cases, the 31 excerpts of Rattle's documentation,
and the game, the puzzles and the other activities. Those are small simulations in the browser, and of them only the
bridge has cases behind what it says about Rattle.

[A workflow](.github/workflows/samples.yml) runs all 73 cases again with that compiler, in minutes, and fails unless
it gives the committed records again, to the letter.
[verification/README.md](verification/README.md) explains what each label claims, which evidence it needs and how to
repeat every check. [verification/REPORT.md](verification/REPORT.md) has the results, sample by sample, with the
tools' own words.

## Get the compiler without the build

Rattle's compiler takes four to six hours to build, on a machine with 32 GiB of memory. The compiler that checked
this course is there to download:
[Rattle's compiler for x86-64 Linux](https://github.com/HiradEmami/rattlify/releases/tag/rattle-compiler-3237c14).

- It is Anthropic's source at the commit of the course, with nothing changed, built by
  [a workflow of this repository](.github/workflows/compiler.yml). It is not a release by Anthropic.
- The pack has the compiler, AnTT, [the record of their build](verification/compiler/RECORD.txt) with their
  checksums, and the licence and notice of every part of Rattle's source.
- [Another workflow](.github/workflows/package-compiler.yml) made the pack and tried it as a reader would: in an
  empty folder, with a fresh copy of Rattle's source, it ran the first command of Rattle's README.
- You still need what Rattle asks for to use it: x86-64 Linux with AVX2, 16 GiB of memory, gcc and Bazelisk. The page
  of the download has the commands, and the lesson "Build the compiler" points to it.

## Try a contract challenge

- [Daily Rattle](https://hirademami.github.io/rattlify/daily/) gives everyone the same puzzle each day at midnight UTC. Find the wrong answer that still keeps every promise.
- [Break My Contract](https://hirademami.github.io/rattlify/break/#max) lets you build a counterexample. Then [Fix My Contract](https://hirademami.github.io/rattlify/fix/#max) lets you tighten the promises until only the correct results remain.
- [Rattle Detective](https://hirademami.github.io/rattlify/detective/#bell) gives you three theories and a failing example. Choose tests that rule out two of the theories.
- [Rattlify Passport](https://hirademami.github.io/rattlify/passport/) collects 12 stamps from the course, puzzles and games. Pick a stamp to open the next unfinished activity.

Share a challenge or copy your result. Result links include a score or a snapshot of earned stamps. Opening one leaves your own progress alone. The challenges use small examples with bounded inputs and run entirely in your browser.

## Learn in your language

[English](https://hirademami.github.io/rattlify/) · [Nederlands](https://hirademami.github.io/rattlify/nl/) · [Français](https://hirademami.github.io/rattlify/fr/) · [Español](https://hirademami.github.io/rattlify/es/) · [Português](https://hirademami.github.io/rattlify/pt/) · [Русский](https://hirademami.github.io/rattlify/ru/) · [العربية](https://hirademami.github.io/rattlify/ar/) · [فارسی](https://hirademami.github.io/rattlify/fa/) · [한국어](https://hirademami.github.io/rattlify/ko/) · [日本語](https://hirademami.github.io/rattlify/ja/) · [简体中文](https://hirademami.github.io/rattlify/zh/)

The full course is available in 11 languages. All five activities above are available in 30. For the 19 additional languages below, open Passport and choose a challenge stamp. Course lessons, Stampede! and the quiet puzzles open in English for these languages.

[Deutsch](https://hirademami.github.io/rattlify/de/passport/) · [Italiano](https://hirademami.github.io/rattlify/it/passport/) · [Bahasa Indonesia](https://hirademami.github.io/rattlify/id/passport/) · [Türkçe](https://hirademami.github.io/rattlify/tr/passport/) · [Polski](https://hirademami.github.io/rattlify/pl/passport/) · [Tiếng Việt](https://hirademami.github.io/rattlify/vi/passport/) · [اردو](https://hirademami.github.io/rattlify/ur/passport/) · [हिन्दी](https://hirademami.github.io/rattlify/hi/passport/) · [বাংলা](https://hirademami.github.io/rattlify/bn/passport/) · [ไทย](https://hirademami.github.io/rattlify/th/passport/)

[Українська](https://hirademami.github.io/rattlify/uk/passport/) · [Ελληνικά](https://hirademami.github.io/rattlify/el/passport/) · [עברית](https://hirademami.github.io/rattlify/he/passport/) · [Bahasa Melayu](https://hirademami.github.io/rattlify/ms/passport/) · [Filipino](https://hirademami.github.io/rattlify/fil/passport/) · [Kiswahili](https://hirademami.github.io/rattlify/sw/passport/) · [मराठी](https://hirademami.github.io/rattlify/mr/passport/) · [தமிழ்](https://hirademami.github.io/rattlify/ta/passport/) · [తెలుగు](https://hirademami.github.io/rattlify/te/passport/)

To use Rattlify offline, extract the download and open [`site/index.html`](site/index.html) in a browser.
Browsers can keep local files in separate storage. For Passport to see progress across activities, use the same site address and browser profile, or run `npm start` locally.

## Help others find Rattlify

If a lesson or puzzle helped you, [star Rattlify on GitHub](https://github.com/HiradEmami/rattlify) so other learners can find it.
[Follow HiradEmami](https://github.com/HiradEmami) for new projects or [see the latest releases](https://github.com/HiradEmami/rattlify/releases).

For more ways to explore the language, [Awesome Rattle](https://github.com/rattlelang/awesome-rattle) collects hands-on exercises, tools and worked examples.

## Change it

You need [Node.js](https://nodejs.org) 22 or newer. Tests also use Chrome, Chromium or Edge and the Poppler PDF tools.

```sh
npm ci           # only Prettier, which formats the code
npm start        # shows the site on http://localhost:4173
npm run build    # builds site/ again after a change in src/
npm test         # needs Chrome, Chromium or Edge
npm run check:samples   # is the code in the lessons still the code that was checked?
```

Never change the pages in `site/` by hand, because the next build replaces them.

```text
site/           the finished website, this folder goes online
src/<page>/     the sources of one page: build.mjs, styles, scripts, and all its words in text/
src/shared/     what the pages share: links, languages, fonts, the canyon and its figures
scripts/        the build, a small web server, the checks for translations and code samples
tests/          real clicks, taps and keys in a real browser
verification/   what was checked about the course's code, and how to repeat it
```

[CONTRIBUTING.md](CONTRIBUTING.md) says more about each page. [TRANSLATING.md](TRANSLATING.md) explains, step by step,
how to bring the site into your language.

## Put it online

On GitHub it costs nothing: open **Settings → Pages** in your copy of the repository and choose **GitHub Actions** as
the source. A push to `main` that changes `site/` or the Pages workflow publishes the site with its licences and
notices. You can also run the Publish workflow manually. Put the address of your copy, with a slash at the end, into
`ADDRESS` in `src/shared/site.mjs` and build again, so that shared links lead to your site. On another host, upload the
contents of `site/` and place `LICENSE`, `LICENSE-CONTENT.md`, `NOTICE` and the `LICENSES/` folder next to `index.html`.

## Cite Rattlify

When sharing the course text or illustrations under [CC BY 4.0](LICENSE-CONTENT.md), include the original source,
copyright credit and licence. Mark changes and retain earlier change notices. For example,

> [Rattlify](https://hirademami.github.io/rattlify/) © 2026 HiradEmami · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Each lesson has a **Copy citation** button with its direct link. By default, copying at least 120 characters of
lesson prose includes the credit. Readers can switch this off for the current visit. The code copy buttons
always copy just the code. See [NOTICE](NOTICE) for code excerpts and third-party credits.

## Licence

- The code is under the [MIT licence](LICENSE).
- The words, drawings and print files are under [CC BY 4.0](LICENSE-CONTENT.md): use them for anything, and say where
  they come from.
- The code samples from Rattle are copyright 2026 Anthropic PBC, under the Apache License 2.0. See [NOTICE](NOTICE).

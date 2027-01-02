# Rattlify guide

[Back to the illustrated overview](README.md) · [Run locally](#change-it) · [Compiler checks](#is-the-code-in-the-course-right) · [Credits and licences](#licence)

[![Start learning Rattle in your browser. Open Rattlify for 65 lessons in 30 languages.](docs/start-learning.svg)](https://hirademami.github.io/rattlify/)

**[Open Rattlify](https://hirademami.github.io/rattlify/)** · [Start the course](https://hirademami.github.io/rattlify/learn/) · [Play today’s puzzle](https://hirademami.github.io/rattlify/daily/) · [Find the Easter Eggs](https://hirademami.github.io/rattlify/eggs/) · [Choose a language](#learn-in-your-language)

Rattlify is a free, unofficial guide to [Rattle](https://github.com/anthropics/rattle), Anthropic’s experimental
programming language. You write a promise about what a function does. Rattle checks a proof that the promise holds
for every input the function accepts. **How do you know you wrote the right promise?**

Try it in your browser. You can read, play and save progress without an account or a compiler.
**[Download the free book in 30 languages](https://github.com/HiradEmami/rattlify/releases/tag/rattlify-books-1)** · [English PDF](https://github.com/HiradEmami/rattlify/releases/download/rattlify-books-1/Rattlify-en.pdf) · [English EPUB](https://github.com/HiradEmami/rattlify/releases/download/rattlify-books-1/Rattlify-en.epub)

[See the canyon](docs/start.webp) or [save the site for offline use](#take-rattlify-offline).

## Try a contract challenge

You ask for the larger of **3** and **7**. The answer comes back **42**.
The only promise was “the answer is at least as large as both inputs.” Which rule would you add to get just **7**?

[Break My Contract](https://hirademami.github.io/rattlify/break/#max) → [Fix My Contract](https://hirademami.github.io/rattlify/fix/#max) → [Read the real Rattle function](https://hirademami.github.io/rattlify/learn/#first-contract)

<details>
<summary>Show the missing rule and see what the compiler checked</summary>

Require the result to be **one of the inputs** too. The first rule excludes 3. The second rules out 42.
Only 7 satisfies both.

The [bridge example](https://hirademami.github.io/rattlify/explorer/#bridge-max) uses `ensures { result ≡ specs.larger x y }`.
It promises the result equals the larger input. [Swap the answers in the demo](https://hirademami.github.io/rattlify/#how)
and inspect [the compiler’s response](https://hirademami.github.io/rattlify/explorer/#bridge-max-swapped).

</details>

## Pick a starting point

| If you want to…                 | Try this                                                                                                                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| See what makes Rattle different | Choose plank 6 on [the bridge](https://hirademami.github.io/rattlify/bridge/). Watch TypeScript, Python, Rust, C and Rattle deal with a missing item.                                                                     |
| Learn by reading                | Read [your first contract](https://hirademami.github.io/rattlify/learn/#first-contract) in four minutes, then try the exercise about adding an item to a list.                                                            |
| Work through the course         | Open [Learning World](https://hirademami.github.io/rattlify/world/), pick one of five islands and close a lesson goal to mark it on the map.                                                                              |
| Trace a bug                     | Step through [`average(1, 1)` in Proof X-Ray](https://hirademami.github.io/rattlify/xray/#v1/halves/1/1/0). Why does it return zero? [Try a repair](https://hirademami.github.io/rattlify/learn/#average-practice).       |
| Teach a class                   | Open [Rattlify Academy](https://hirademami.github.io/rattlify/academy/), or go straight to [the first assignment](https://hirademami.github.io/rattlify/academy/#a1/first-contract,requires,weak-contracts) as a student. |
| Check a claim                   | Search [Proof Explorer](https://hirademami.github.io/rattlify/explorer/) for a function or compiler message.                                                                                                              |

**Looking for something else?** Press <kbd>Ctrl</kbd> + <kbd>K</kbd> or <kbd>⌘</kbd> + <kbd>K</kbd> on the site to open
[Universal Search](https://hirademami.github.io/rattlify/search/). Try `ensures`, `≤` or `overflow`. Use the arrow keys to pick a result and Enter to open it.

[Games and experiments](#games-and-experiments) · [Course](#inside-the-course) · [Teaching and print](#teach-and-print) · [Offline](#take-rattlify-offline) · [Evidence](#is-the-code-in-the-course-right) · [Compiler](#get-the-compiler-without-the-build) · [Contributing](#change-it)

## Games and experiments

### Play on your own or with a friend

| Activity                                                                                                                                    | Your move                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| [Stampede!](https://hirademami.github.io/rattlify/game/)                                                                                    | Stop the numbers that break the rule before they reach the bridge. Try slower runners, then take on all 256 at once. |
| [Outsmart the lazy helper](https://hirademami.github.io/rattlify/puzzles/#biggest)                                                          | Pick promises carefully in eight quiet puzzles. The helper does as little work as it can get away with.              |
| [Daily Rattle](https://hirademami.github.io/rattlify/daily/)                                                                                | Crack the vault by finding a wrong result that still passes. Everyone gets the same puzzle at midnight UTC.          |
| [Break My Contract](https://hirademami.github.io/rattlify/break/#max) and [Fix My Contract](https://hirademami.github.io/rattlify/fix/#max) | Find a loophole in each of six jobs, then close it while keeping every correct answer.                               |
| [Rattle Detective](https://hirademami.github.io/rattlify/detective/#bell)                                                                   | The train bell stayed silent. Three theories explain it. Choose tests to rule out two.                               |
| [Contract Mutations](https://hirademami.github.io/rattlify/mutations/)                                                                      | Spot the one symbol that changed. Practise at your pace or race the tests in Survival mode.                          |
| [Rattle Duels](https://hirademami.github.io/rattlify/duels/)                                                                                | Predict five calls. Pass the device or send a friend the same five by link. Accuracy wins and speed breaks ties.     |

### Watch, change and test

[![Watch The outlaw 42 in Rattle Cinema, a 41-second film about the opening puzzle.](docs/outlaw-42.svg)](https://hirademami.github.io/rattlify/cinema/#outlaw)

- **[Rattle Cinema](https://hirademami.github.io/rattlify/cinema/)** has four short films with transcripts, still frames and an ending you can try.
  Watch [The outlaw 42](https://hirademami.github.io/rattlify/cinema/#outlaw), [The 256th firefly](https://hirademami.github.io/rattlify/cinema/#firefly),
  [The last plank](https://hirademami.github.io/rattlify/cinema/#bridge) or [One ticket west](https://hirademami.github.io/rattlify/cinema/#ticket).
- **[Proof X-Ray](https://hirademami.github.io/rattlify/xray/)** lets you move the inputs and follow a calculation line by line. Select the compiler
  badge to compare one call with the recorded result for that program.
- **[Rattle Playground](https://hirademami.github.io/rattlify/playground/)** lets you edit a function, test calls and download `lib.rt`.
  Its simulator covers a subset of Rattle and tries inputs from 0 to 255, even for `u64`.
- **[The Museum of Software Bugs](https://hirademami.github.io/rattlify/museum/)** shows four real incidents, including Ariane 5 and Mars Climate Orbiter.
  Break and repair a simplified model of each one to stamp your museum ticket.
- **[The Rattle compiler](https://hirademami.github.io/rattlify/compiler/)** shows how a language can compile itself. Try `2 + 3 * 4` in the
  [tiny compiler](https://hirademami.github.io/rattlify/compiler/#tiny) and follow it from digits to stack instructions.

The browser activities use simulations and recorded examples. To check a proof for code you wrote, use
[the Linux compiler](#get-the-compiler-without-the-build).

### Collect and create

[![Join the egg hunt. Six hidden eggs, seven collectible stickers.](docs/egg-hunt.svg)](https://hirademami.github.io/rattlify/eggs/)

- Open your **[Rattlify Passport](https://hirademami.github.io/rattlify/passport/)** for 12 stamps. Choose a missing stamp to see what to try next.
- Give Ra a new outfit in **[Mascot Studio](https://hirademami.github.io/rattlify/studio/)**. Put the design on your Passport, share a link or save a PNG or SVG sticker.
- Hunt for **[Easter Eggs](https://hirademami.github.io/rattlify/eggs/)** across the site. Follow an optional clue whenever you get stuck. Each discovery
  unlocks an SVG sticker in this browser. Find all six for a golden bonus sticker. Share your score without giving away the hiding places.

## Inside the course

[Learn Rattle](https://hirademami.github.io/rattlify/learn/) has **65 lessons in 15 sections**, with 23 exercises, hints, worked solutions and quizzes.
Allow about three hours for the reading, plus practice time. A little programming in any language is enough.
The course teaches the Rust you need and introduces AnTT, the language of Rattle’s specifications and proofs.

| Sections | Where to jump in                                                                                                                                                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1–3      | [What Rattle is](https://hirademami.github.io/rattlify/learn/#what-is-rattle) · [Optional Linux setup](https://hirademami.github.io/rattlify/learn/#what-you-need) · [Rust basics](https://hirademami.github.io/rattlify/learn/#rust-basics)               |
| 4–6      | [Write a contract](https://hirademami.github.io/rattlify/learn/#ensures) · [Learn AnTT](https://hirademami.github.io/rattlify/learn/#antt-basics) · [Read a proof goal](https://hirademami.github.io/rattlify/learn/#goals-and-answers)                    |
| 7–9      | [Prevent overflow](https://hirademami.github.io/rattlify/learn/#every-plus) · [Find a loop invariant](https://hirademami.github.io/rattlify/learn/#why-invariants) · [Track ownership](https://hirademami.github.io/rattlify/learn/#linear-types)          |
| 10–12    | [Put a rule in a type](https://hirademami.github.io/rattlify/learn/#invariants-models) · [Describe I/O](https://hirademami.github.io/rattlify/learn/#io-contracts) · [Read compiler errors](https://hirademami.github.io/rattlify/learn/#read-errors)      |
| 13–15    | [Know what to trust](https://hirademami.github.io/rattlify/learn/#trusted-base) · [Build the `sift` project](https://hirademami.github.io/rattlify/learn/#capstone-brief) · [Take the final quiz](https://hirademami.github.io/rattlify/learn/#final-quiz) |

Switch between the illustrated canyon and a plain reading view, each with light and dark modes.
Close the goal at the end of each lesson when you can do what it asks. After all 65, add your name and download a
**[graduation certificate](https://hirademami.github.io/rattlify/graduate/)** as PDF or PNG. It records self-reported progress. Rattlify never saves your name.

### Build Something Real

Try the [tea timer puzzle](https://hirademami.github.io/rattlify/graduate/#build) in any of the 30 languages, even offline. You can try it at any point in the course. It has no effect on your certificate.

The optional [English tutorial](https://rattleview.com/rattle-mac-app/) uses [RattleView](https://github.com/lhassa8/rattleview), a community beta tested on macOS 27. Building the app takes a Mac with Apple silicon, Rust and the Xcode command line tools. The proof step also needs Docker Desktop. Rattle checks the countdown logic. Test the Rust window separately.

## Teach and print

In [Academy](https://hirademami.github.io/rattlify/academy/), pick a playlist, reorder lessons and share one assignment link. Print a worksheet and
a separate answer key. Students can save or print a report to hand in themselves. The answer key is public, so
these exercises work best for practice.

Keep the [cheat sheet](https://hirademami.github.io/rattlify/cheatsheet/) open for [tactics](https://hirademami.github.io/rattlify/cheatsheet/#tactics),
[common errors](https://hirademami.github.io/rattlify/cheatsheet/#when-it-doesnt-work) and [symbols to copy](https://hirademami.github.io/rattlify/cheatsheet/#signs-to-copy).
[Download the A4 PDF](https://hirademami.github.io/rattlify/cheatsheet/rattle-cheat-sheet.pdf) or choose a
[poster](https://hirademami.github.io/rattlify/prints/#poster), [desk mat](https://hirademami.github.io/rattlify/prints/#desk-mat) or [mouse pad](https://hirademami.github.io/rattlify/prints/#mouse-pad)
from the [print collection](https://hirademami.github.io/rattlify/prints/).

<p align="center">
  <a href="https://hirademami.github.io/rattlify/prints/rattle-poster-bright.pdf"><img src="site/prints/poster-bright.webp" width="31%" alt="Bright English poster, PDF"></a>
  <a href="https://hirademami.github.io/rattlify/prints/rattle-poster-dark-fa.pdf"><img src="site/prints/poster-dark-fa.webp" width="31%" alt="Dark Persian poster, PDF"></a>
  <a href="https://hirademami.github.io/rattlify/prints/rattle-poster-plain-ja.pdf"><img src="site/prints/poster-plain-ja.webp" width="31%" alt="Plain Japanese poster, PDF"></a>
</p>

## Learn in your language

All **27 pages** are available in **30 languages**. Pick a language to start the 65-lesson course, explore
the compiler, try a proof in Playground or build an assignment in Academy. Search and the home page tour
take you to pages in the language you chose.

[English](https://hirademami.github.io/rattlify/) · [Nederlands](https://hirademami.github.io/rattlify/nl/) · [Français](https://hirademami.github.io/rattlify/fr/) · [Español](https://hirademami.github.io/rattlify/es/) · [Português](https://hirademami.github.io/rattlify/pt/) · [Русский](https://hirademami.github.io/rattlify/ru/) · [العربية](https://hirademami.github.io/rattlify/ar/) · [فارسی](https://hirademami.github.io/rattlify/fa/) · [한국어](https://hirademami.github.io/rattlify/ko/) · [日本語](https://hirademami.github.io/rattlify/ja/)

[Deutsch](https://hirademami.github.io/rattlify/de/) · [Italiano](https://hirademami.github.io/rattlify/it/) · [Bahasa Indonesia](https://hirademami.github.io/rattlify/id/) · [Türkçe](https://hirademami.github.io/rattlify/tr/) · [Polski](https://hirademami.github.io/rattlify/pl/) · [Tiếng Việt](https://hirademami.github.io/rattlify/vi/) · [اردو](https://hirademami.github.io/rattlify/ur/) · [हिन्दी](https://hirademami.github.io/rattlify/hi/) · [বাংলা](https://hirademami.github.io/rattlify/bn/) · [ไทย](https://hirademami.github.io/rattlify/th/)

[Українська](https://hirademami.github.io/rattlify/uk/) · [Ελληνικά](https://hirademami.github.io/rattlify/el/) · [עברית](https://hirademami.github.io/rattlify/he/) · [Bahasa Melayu](https://hirademami.github.io/rattlify/ms/) · [Filipino](https://hirademami.github.io/rattlify/fil/) · [Kiswahili](https://hirademami.github.io/rattlify/sw/) · [मराठी](https://hirademami.github.io/rattlify/mr/) · [தமிழ்](https://hirademami.github.io/rattlify/ta/) · [తెలుగు](https://hirademami.github.io/rattlify/te/) · [简体中文](https://hirademami.github.io/rattlify/zh/)

You can change languages on the Learning World map and save more than one language for offline use.
Proof Explorer translates the case summaries and keeps the original code and compiler output.
[See what the language checks cover](docs/language-coverage.md).

## Free books

[Choose your language and download the complete book](https://github.com/HiradEmami/rattlify/releases/tag/rattlify-books-1). All 30 editions
include the 65 lessons, exercises, quizzes and answer explanations. Choose **PDF** to keep the printed layout
or **EPUB** to adjust the text on your phone or e-reader. No account or payment is required.

For Kindle, open [Rattlify’s bookshelf](https://hirademami.github.io/rattlify/#books) in your language and choose
**Read on Kindle — Free**. The four steps show you how to send the EPUB to your own Kindle device or app
using your Amazon account.

The [source and build instructions](src/books/README.md) are public. You can share and adapt the text and
illustrations with [attribution](LICENSE-CONTENT.md). The books include the licences and notices for code excerpts.

## Take Rattlify offline

**On a phone or laptop**, open [Rattlify Offline](https://hirademami.github.io/rattlify/offline/) while connected. The English course and activities
come first. Choose extra languages and print files, select **Save for offline use** and wait for **Ready offline**.
If your browser offers installation, add Rattlify to your home screen. Open the installed app and check that
your copy is ready there too. Browsers can reclaim space, so check before travelling.
You can [update, repair or remove a copy](src/offline/README.md) separately from your progress.

**For a portable folder**, [download the repository ZIP](https://github.com/HiradEmami/rattlify/archive/refs/heads/main.zip),
extract it and open `site/index.html` in your browser. Keep the folder together.
Some browsers give each local file separate storage. For shared progress across activities, use the same site address
and browser profile, or [run a local server](#change-it).

### Privacy and sharing

Rattlify is a static site with no accounts, tracking or cookies of its own. Pages request fonts from Google Fonts
when online. External sites and downloads need a connection.

Progress, stickers and settings stay in your browser. Clearing site data can erase them. A shared Passport opens a
snapshot of stamps and leaves the reader’s own collection alone. A duel link can include scores and times.
Anyone with a Playground link can read the shared code, comments and inputs. Save your draft before reloading the tab.

## Is the code in the course right?

Rattlify uses Anthropic’s public documentation and source from December 2026, pinned to
[`3237c14`](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56).
Later revisions may use different syntax. Anthropic did not make, check or support Rattlify.

**All 73 recorded cases produced the expected result.** Some cases pass because the compiler rejects a program.
Compare [an overflowing average](https://hirademami.github.io/rattlify/explorer/#average-plain-body) with
[the repaired version](https://hirademami.github.io/rattlify/explorer/#average) in Proof Explorer. Each record includes the source, the commands
and the actual outcome.

<details>
<summary>How the 73 cases relate to the 120 code panels</summary>

| Panels                                                    | What the records establish                                                                                                                                                                         |
| --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 68 excerpts from Rattle                                   | 66 match the source exactly and 2 mark omitted lines. 34 come from upstream crates and tests that ran in place. Three more were checked in context. The other 31 are text comparisons only.        |
| 35 Rattle, AnTT and Bazel examples written for the course | 13 whole files and 13 fragments built with proofs checked. Three programs failed with the expected goals. AnTT checked three examples on its own. Three files belong to projects built with Bazel. |
| 6 Rust programs                                           | `rustc` compiled and ran five. It rejected the sixth for the reason the lesson describes.                                                                                                          |
| 11 other panels                                           | Four show the output of Rust programs. Seven show commands, a folder tree or symbols.                                                                                                              |

A case can cover several panels. Twelve cases check claims in the lessons, including three changes to the final project.
Six more check the Rattle examples on the bridge. The compiler checks do not cover the rest of the prose or the games.

A proof label requires a proving build with Rattle’s Bazel rules. A plain compilation, `--unproved`, `--allow-holes`
or a `.dev` target cannot earn it. For an expected refusal the function and open goals must match.
“In context” means the runner supplied missing pieces, such as a function body or an import.
The [report](verification/REPORT.md) shows those additions.

</details>

Follow [the verification guide](verification/README.md) to repeat the checks. Inspect
[the source comparisons](verification/provenance.json), [test projects](verification/cases/),
[case-by-case report](verification/REPORT.md) or [machine-readable results](verification/results.json).
The [sample workflow](.github/workflows/samples.yml) reruns the cases and compares the results with the committed records.

## Get the compiler without the build

[Download Rattlify’s x86-64 Linux build](https://github.com/HiradEmami/rattlify/releases/tag/rattle-compiler-3237c14)
to [run your first verified program](https://hirademami.github.io/rattlify/learn/#first-run). The package includes Rattle, AnTT, the build record,
licences and notices. This unofficial build belongs to the pinned source revision above.

- **To use the package**, you need x86-64 Linux with AVX2, 16 GiB of RAM, about 10 GB of disk, network access,
  GCC and Bazelisk installed as `bazel`. Follow the [setup and checksum instructions](.github/compiler-release/NOTES.md).
- **To build from source**, follow the [compiler guide](https://hirademami.github.io/rattlify/compiler/#build).
  Plan for 32 GiB of RAM and four to six hours on 12 cores.
- **For experiments**, work with trusted examples in a sandbox. Rattle is a research preview.
  Read [the limits of verification](https://hirademami.github.io/rattlify/learn/#honest-limits) and keep it out of production.

<details>
<summary>How this compiler was built and checked</summary>

The [build workflow](.github/workflows/compiler.yml) used Anthropic’s unchanged source and the steps in Rattle’s
`bootstrap.sh`. The [GitHub Actions run](https://github.com/HiradEmami/rattlify/actions/runs/52426530934)
took 6 hours and 25 minutes across three jobs. Stages 4 and 5 produced identical bytes in that run.
This comparison alone cannot establish compiler correctness or reproducibility on another machine.

The [bootstrap notes](.github/compiler-bootstrap/README.md) explain the runner adjustments. The
[build record](verification/compiler/RECORD.txt) lists checksums, tools and machines.
The [packaging workflow](.github/workflows/package-compiler.yml) unpacked the archive and ran Rattle’s first
example against a fresh checkout on Ubuntu 24.04.

</details>

## Change it

The [finished site](site/) is included. To serve it locally, use [Node.js](https://nodejs.org/) 22 or newer and
run these commands in a terminal.

```sh
git clone https://github.com/HiradEmami/rattlify.git
cd rattlify
npm ci
npm start
```

Open <http://localhost:4173/>. Edit [`src/`](src/), since rebuilding replaces the HTML in `site/`.
For example, change [the English home page](src/start/text/en.mjs), run `npm run build -- start` in another terminal
and refresh. For a full check, use Chrome, Chromium or Edge and the Poppler tools `pdftotext`, `pdftoppm` and `pdfinfo`.

```sh
npm run build
npm run format:check
npm run check:translations
npm run check:samples
npm test
```

`npm run check:samples` compares the lessons with existing evidence. The [verification guide](verification/README.md)
explains how to run the compilers again. To build a portable ZIP from a clean, committed site and licences, run
`npm run pack:offline`.

| To work on…                   | Start here                                                                                                                                         |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pages, interactions and tests | [Contributor guide](CONTRIBUTING.md) · [Shared page builder](src/shared/site.mjs) · [Scripts](scripts/) · [Tests](tests/)                          |
| Course content                | [Lesson order](src/learn/sections.mjs) · [English lessons](src/learn/lessons/en/) · [Verification](verification/README.md)                         |
| Activities                    | [Learning World](src/world/README.md) · [Cinema](src/cinema/README.md) · [Certificates](src/graduate/README.md) · [Offline](src/offline/README.md) |
| Translation                   | [Translation guide](TRANSLATING.md) · [Language coverage](docs/language-coverage.md) · [Language registry](src/shared/languages.mjs)               |
| PDF and EPUB course editions  | [Download the free books](https://github.com/HiradEmami/rattlify/releases/tag/rattlify-books-1) or [build them locally](src/books/README.md).      |

### Put it online

For a mirror, set `ADDRESS` in [`src/shared/site.mjs`](src/shared/site.mjs) to your site URL with a trailing slash,
then rebuild. Shared links will use your address. Credits still point to the original.

In a GitHub fork, choose **Settings → Pages → GitHub Actions**. The [Publish workflow](.github/workflows/pages.yml)
runs manually or on pushes to `main` that change `site/` or that workflow. Other hosts can serve the contents of
`site/` with `LICENSE`, `LICENSE-CONTENT.md`, `NOTICE` and `LICENSES/` beside `index.html`.

## Help others find Rattlify

[Report a mistake or translation issue](https://github.com/HiradEmami/rattlify/issues/new/choose) with a link to the
page and what you expected. If a lesson helped, [star Rattlify](https://github.com/HiradEmami/rattlify),
[follow HiradEmami](https://github.com/HiradEmami) or [browse releases](https://github.com/HiradEmami/rattlify/releases).

Find community compilers, packages, editor tools and exercises in
[open-source Rattle projects](https://hirademami.github.io/rattlify/#projects) and [Awesome Rattle](https://github.com/rattlelang/awesome-rattle).

## Cite Rattlify

Use a lesson’s **Copy citation** button for the title and original URL, or see [CITATION.cff](CITATION.cff).
By default, copying at least 120 characters of lesson prose includes the credit. Switch it off for the current
visit if needed. Code copy buttons always copy only the code.

> [Rattlify](https://hirademami.github.io/rattlify/) © 2026 HiradEmami · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Licence

- Rattlify’s code uses the [MIT licence](LICENSE).
- Words, illustrations and print files use [CC BY 4.0](LICENSE-CONTENT.md). Credit HiradEmami, link to the original
  and the licence, describe your changes and retain earlier change notices.
- Rattle excerpts are © 2026 Anthropic PBC under the [Apache License 2.0](LICENSES/Apache-2.0.txt).
  See [NOTICE](NOTICE) for third-party credits, changes to excerpts and font licences.

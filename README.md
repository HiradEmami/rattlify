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
> documentation and source code in December 2026. Samples marked "not compiled" have never met the compiler, and
> Rattle's syntax is still changing. If you find a mistake, please [open an issue](../../issues/new/choose).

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
```

Never change the pages in `site/` by hand, because the next build replaces them.

```text
site/           the finished website, this folder goes online
src/<page>/     the sources of one page: build.mjs, styles, scripts, and all its words in text/
src/shared/     what the pages share: links, languages, fonts, the canyon and its figures
scripts/        the build, a small web server, the check for translations
tests/          real clicks, taps and keys in a real browser
```

[CONTRIBUTING.md](CONTRIBUTING.md) says more about each page. [TRANSLATING.md](TRANSLATING.md) explains, step by step,
how to bring the site into your language.

## Put it online

On GitHub it costs nothing: open **Settings → Pages** in your copy of the repository and choose **GitHub Actions** as
the source. A push to `main` that changes `site/` or the Pages workflow publishes the site with its licences and
notices. You can also run the Publish workflow manually. Put the address of your copy, with a slash at the end, into
`ADDRESS` in `src/shared/site.mjs` and build again, so that shared links lead to your site. On another host, upload the
contents of `site/` and place `LICENSE`, `LICENSE-CONTENT.md`, `NOTICE` and the `LICENSES/` folder next to `index.html`.

## Licence

- The code is under the [MIT licence](LICENSE).
- The words, drawings and print files are under [CC BY 4.0](LICENSE-CONTENT.md): use them for anything, and say where
  they come from.
- The code samples from Rattle are copyright 2026 Anthropic PBC, under the Apache License 2.0. See [NOTICE](NOTICE).

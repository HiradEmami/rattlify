# Language coverage

**All 30 languages have the 65-lesson course and 16 pages including Easter Eggs.** English has 27 pages.
The other 29 languages each lack the same 11 pages and one home page component. Closing those gaps takes
**348 translation modules** — 319 page translations and 29 Spotlight translations.

## What readers can open

| Surface                                                                                                               | Local coverage | Evidence                               |
| --------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------- |
| `start`, `learn`, `cheatsheet`, `prints`, `bridge`, `game`, `puzzles`                                                 | 30/30 each     | 210 pages                              |
| `break`, `daily`, `fix`, `detective`, `passport`                                                                      | 30/30 each     | 150 pages                              |
| `graduate`, `studio`, `search`, `eggs`                                                                                | 30/30 each     | 120 pages                              |
| `explorer`, `compiler`, `xray`, `playground`, `mutations`, `museum`, `duels`, `academy`, `cinema`, `offline`, `world` | English only   | 11 pages                               |
| `start/spotlight`                                                                                                     | English only   | Nested news, tour and controls         |
| `learn/lessons`                                                                                                       | 30/30          | 1,950 lesson files                     |
| Downloads and previews                                                                                                | 30/30          | 300 PDFs, 210 print PNGs and 390 WebPs |

The [language registry](../src/shared/languages.mjs) and [page registry](../src/shared/site.mjs) give
491 of 810 possible HTML pages. The [course outline](../src/learn/sections.mjs) supplies the lesson IDs.
English lives at the site root. The `zh` folder uses `zh-Hans` in HTML. Arabic, Persian, Urdu and Hebrew
use right-to-left layout. Test languages `xx` and `xr` are excluded.

## Where English still appears

- [Search](../src/search/catalog.mjs) has 219 destinations per language. Each non-English edition sends
  97 of them to English — 74 Explorer results, 6 World, 5 Cinema, 5 Museum and 7 other pages.
  English aliases help readers find localized results and do not count as fallback.
- The [home page](../src/start/build.mjs) omits cards without local text. The tour and compiler guides also
  require Spotlight and all 13 core destinations. [World](../src/world/build.mjs) and
  [Offline](../src/offline/build.mjs) offer 30 editions inside English controls. Selecting an edition
  can still open an English activity.
- [Explorer](../src/explorer/library.mjs) takes 73 case descriptions directly from the verification record.
  Add localized summaries keyed by case ID for Explorer and Search. Preserve the original findings, file names,
  code, commands and diagnostics. Do not edit verification records to translate prose.
- The shared social image, its alt text and the [app manifest](../src/offline/manifest.mjs) are English.
  The separate [book pipeline](../src/books/README.md) has English legal and credit pages. Website coverage
  does not verify PDF or EPUB book editions.

## Handoff for Neon

Copy this brief for a translation batch. The 12 English templates contain 1,226 strings and 69 formatter
functions per language. These totals exclude the proposed Explorer summaries.

```text
Translate src/<name>/text/en.mjs into sibling <code>.mjs files for each missing language.
Codes
nl fr es pt ru ar fa ko ja de it id tr pl vi ur hi bn th uk el he ms fil sw mr ta te zh

Work in this order
1. explorer and compiler. Review all 73 case names and keep the build instructions precise.
2. mutations, museum and duels, then playground and xray. Verify the cross-links and shared challenges.
3. academy, then start/spotlight. Keep answer order and check all four tour boards.
4. cinema, world and offline. Check caption timing, activity links and saved-language controls.

Preserve IDs, placeholders, HTML, code and function arguments. Localize plurals and accessible labels.
Reuse course terminology. Flag uncertain terms for a fluent reviewer. Report languages, files and checks.

Run npm run check:translations -- <code> after each language. Rebuild all pages with npm run build.
Run node scripts/language-coverage.mjs --site and npm test. Follow docs/language-coverage.md for release.
```

Follow [TRANSLATING.md](../TRANSLATING.md). As each batch reaches all 30 languages, remove its names
from the audit's `backlog`. When Arabic X-Ray lands, update the fixed English fallback expectation in
[tests/world.mjs](../tests/world.mjs) to follow `speaks('xray', 'ar')`. Retain a test for unavailable routes.

## Release checks

Run from the repository root with Node 22 or newer and the [test prerequisites](../CONTRIBUTING.md).
Use a full build with `BUILD_LANGS` unset.

```sh
node scripts/language-coverage.mjs
npm run check:translations
npm run build
node scripts/language-coverage.mjs --site
npm run format:check
npm test
```

The read-only audit checks every registered language even without a build. It reports the known gaps and
fails for new gaps, blank files or whole-file English copies. The translation checker compares keys, tags
and code in existing translations but permits absent files. The build skips missing pages, and
`linksFrom` sends their links to English.

With `--site`, the audit checks each generated page’s language and direction, Search fallback flags and
offline membership. Each language pack should carry its bright cheat-sheet PDF and 13 WebP previews.
The other 480 print originals are optional and total about 625 MiB. Check downloads with the network disconnected.

Before calling the whole site available in 30 languages, require
`node scripts/language-coverage.mjs --strict --site` to pass. It currently fails on the 348 missing modules.
Have fluent reviewers check short labels, screen-reader text and translated downloads. Inspect narrow and
desktop layouts, especially right-to-left text beside left-to-right code.

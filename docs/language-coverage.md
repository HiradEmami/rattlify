# Language coverage

All 30 languages include all 27 pages, the home page Spotlight and the 65-lesson course.
[Choose a language](../README.md#learn-in-your-language) or [help with a translation](../TRANSLATING.md).

## What the site includes

| Content                                                     | Per language | Total |
| ----------------------------------------------------------- | -----------: | ----: |
| [Pages](../src/shared/site.mjs)                             |           27 |   810 |
| [Spotlight](../src/start/spotlight) news, tour and controls |            1 |    30 |
| [Lessons](../src/learn/sections.mjs)                        |           65 | 1,950 |
| Print PDFs                                                  |           10 |   300 |
| Full-size print PNGs                                        |            7 |   210 |
| WebP previews                                               |           13 |   390 |

The [language registry](../src/shared/languages.mjs) defines each edition. English lives at the site root.
The `zh` folder uses `zh-Hans` in HTML. Arabic, Persian, Urdu and Hebrew use right-to-left layouts.
The test locales `xx` and `xr` are excluded.

[Search](../src/search/catalog.mjs) has 219 destinations per edition. All open in the selected language.
English search aliases can still help you find a result. The offline manager saves the English core and
offers the current language on a first visit. Choose other languages before saving to use them offline.
Each pack includes the bright cheat sheet and 13 WebP previews. The remaining 480 print originals
are available as an optional download.

## What stays in English

[Proof Explorer](../src/explorer/library.mjs) uses translated summaries for all 73 cases. File names,
source code, commands and compiler diagnostics stay as recorded so readers can compare them with
the evidence. Keep [verification records](../verification) unchanged when editing translations.

The shared social image, its alt text and the [app manifest](../src/offline/manifest.mjs) use English.
The [book pipeline](../src/books/README.md) has its own checks and English legal and credit pages.
The page count covers the website and excludes PDF and EPUB book editions.

## How to verify a change

Run from the repository root with `BUILD_LANGS` and `BUILD_TO` unset.

```sh
npm run check:translations
npm run build
node scripts/language-coverage.mjs --site
npm run check:samples
npm run format:check
npm test
```

The translation checker compares keys, tags and code. The coverage check reads every registered
language and fails on missing or empty files and whole-file copies of English. Run it without `--site`
to check sources alone. The older `--strict` flag is accepted and the same rules apply by default.

With `--site`, the check compares source files with generated HTML, language tags, writing direction,
search destinations, print files and offline packs. Look for zero missing modules and zero English fallback
destinations. Browser tests cover language links and navigation from disk and from a web server.

Automated checks cannot judge fluency. Have a fluent reader check short labels, spoken descriptions,
technical terms, quiz answers and print output. Try narrow screens and check that code stays legible
beside right-to-left text. Save a language, disconnect and open a lesson from the offline manager.

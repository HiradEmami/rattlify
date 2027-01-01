# Rattlify Books

Each complete translation produces two editions. Chapter 1 is a free preview. The full course is a paid PDF and EPUB bundle. The online course stays free. No store, upload, checkout, tracking, price or DRM is part of this build.

## Make the books

Run these commands from the repository root with Node 22 or newer and Chrome, Chromium or Edge installed. Set `CHROME` to the browser executable if discovery fails.

```sh
npm run setup:books
npm run build:books
npm run test:books
```

The optional tools and local fonts have a separate lockfile. The website build and GitHub Pages never invoke them. Use `npm run build:books -- en ar` for selected editions. The full test command expects all completed languages to have been built at least once.

The private review page at `output/books/index.html` lists previously generated editions, including any kept from earlier runs. A filtered build preserves the other editions. The manifest contains the course fingerprint for each language and SHA-256 checksums for every PDF, EPUB and ZIP. Run the tests after a course change. A missing or stale current edition fails the checks.

| Folder                          | Intended use                                         |
| ------------------------------- | ---------------------------------------------------- |
| `output/books/free/<language>/` | Share Chapter 1 as a PDF, EPUB or ZIP                |
| `output/books/paid/<language>/` | Deliver only the full ZIP for the purchased language |
| `output/books/covers/`          | Original 1440 × 1920 PNGs for listings               |
| `output/books/records/`         | Private production records                           |

Keep the index, records and full editions outside public hosting. Never upload the entire output tree. Git ignores it. The ZIP for each tier contains both formats, licence and attribution files, and a description of the adaptation.

## Follow a translator without changing their checkout

Use a **trusted local branch**. The language files are executable JavaScript. The following example reads one committed snapshot and produces any missing or changed editions.

```sh
npm run sync:books -- feature/neon-full-30
```

Add `--watch` after the branch name to check for new commits every minute until every registered language has a complete course, the process is stopped with Ctrl+C, or a check fails. The command reads the local Git objects and makes a temporary copy of known course files. It never switches branches, fetches, stages, merges, edits the translator's files or reads unfinished working copies. A translation-only change rebuilds its own edition. After changes to the layout, dependencies, legal text or shared helpers, run the full build against the intended source again. `BOOKS_COURSE` can point at a trusted, isolated `src/learn` directory with its sibling `src/shared`.

## What gets checked

- A language needs its own course text and a nonempty file for every lesson in the course outline. There is no English lesson fallback. A missing translation is skipped. A completed set that fails validation reports an error.
- The builder compares the text structure, links, code, provenance labels and compiler records with the verified course. It does not rerun the compiler.
- Chapter 1 is the first section in the course outline. Links to later lessons open the free site. Both editions preserve the compiler labels, code, exercises, quizzes and answer explanations from the included lessons.
- PDF typesetting measures the actual local fonts, checks page bounds, repeats captions on long listings and keeps code left to right. EPUB 3 uses reflowable chapters, an embedded cover, illustrations and reader fonts.
- The tests check archive membership, hashes, source freshness, language and direction, lesson boundaries, internal links, code samples, notices and page counts. Before a release, also run EPUBCheck on the files, inspect rendered PDF pages and test the QR destinations against the live translations. Structural checks cannot certify translation quality.

## Selling the bundle

Run `npm run check:book-links` to check the public course pages against every lesson ID. This optional online report marks both editions on hold if a course is missing or unreachable. It updates the private shelf and `link-report.json`. Check again after deployment. A successful response only confirms the links, not the translation of the live page or the availability of third-party resources.

Describe the purchase as an offline reading edition of the free course. The text and drawings remain under [CC BY 4.0](../../LICENSE-CONTENT.md). Buyers may redistribute and resell with attribution, a licence link and change notices. Avoid DRM and contractual bans on sharing. Keep the [Apache licence](../../LICENSES/Apache-2.0.txt) and [notices](../../NOTICE) with the Rattle excerpts. The credit and legal pages are in English. A new locale's QR codes may lead to fallback pages until that translation is live.

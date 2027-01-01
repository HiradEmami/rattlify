# Rattlify Books

**[Download the full books in 30 languages](https://github.com/HiradEmami/rattlify/releases/tag/rattlify-books-1).** Each PDF and EPUB contains the complete 65-lesson course, including exercises, quizzes and answer explanations. The books are free to read, download and share. Each build also makes a short first-chapter edition.

## Make the books

Run these commands from the repository root with Node 22 or newer and Chrome, Chromium or Edge installed. Set `CHROME` to the browser executable if discovery fails.

```sh
npm ci
npm run setup:books
npm run build:books
npm run test:books
```

The optional tools and local fonts have a separate lockfile. The website build and GitHub Pages never invoke them. Use `npm run build:books -- en ar` for selected editions. The full test command expects all completed languages to have been built at least once.

Open `output/books/index.html` to review the books. A filtered build preserves other current editions. On the first build after the folder names changed, regenerate all languages once. The manifest contains the course fingerprint for each language and SHA-256 checksums for every PDF, EPUB and ZIP. A missing or stale current edition fails the tests.

| Folder                             | Contents                          |
| ---------------------------------- | --------------------------------- |
| `output/books/full/<language>/`    | Complete PDF, EPUB and ZIP        |
| `output/books/preview/<language>/` | First chapter in the same formats |
| `output/books/covers/`             | Original 1440 × 1920 cover images |
| `output/books/records/`            | Local build records               |

Each ZIP includes the PDF, EPUB, attribution, licences and a description of the adaptation. Git ignores the generated books. The website uses small images of their covers and direct links to the full books on GitHub Releases.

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

## Publish a new edition

1. Set a new release tag in [release.mjs](release.mjs) and update the links in the documentation. Existing downloads should keep their original URLs.
2. Build all languages from the current course. Run `npm run check:book-links` to verify every published lesson ID. Inspect the local link report and resolve any missing destinations.
3. With Poppler installed, run `npm run prepare:books`. This runs the book tests, checks the active course fingerprints and stages the full PDFs, EPUBs and `SHA256SUMS.txt` under `output/books/release/<tag>/`. The table of download links is in `output/books/release-notes.md`.
4. Run EPUBCheck on the staged EPUBs and inspect the PDFs. Run `npm run build` and `npm test` to verify the site. Commit the generated cover thumbnails, `editions.json` and rebuilt website alongside the source.
5. Upload only the staged release files. Use the generated notes for a separate GitHub release. Keep the application release marked as latest. Verify the public downloads against the checksums before publishing the site links.

The text and drawings use [CC BY 4.0](../../LICENSE-CONTENT.md). You may redistribute and adapt them with attribution, a licence link and an indication of changes. Keep the [Apache licence](../../LICENSES/Apache-2.0.txt) and [notices](../../NOTICE) with Rattle excerpts. The credit and legal pages are in English.

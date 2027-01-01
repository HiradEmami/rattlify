# Translating Rattlify

You can start with one page. This example uses `fr`. Replace it with your code everywhere, including file names,
commands and the browser address. Use the folder name `zh` for Simplified Chinese and `fil` for Filipino. The build supplies `zh-Hans`
in the HTML and sets the direction for Arabic, Persian, Urdu and Hebrew.

All 65 lessons, 27 pages and the home page Spotlight are available in English (`en`) and the 29
languages below. See the [coverage report and translation checklist](docs/language-coverage.md).

| Language   | Code | Language           | Code | Language   | Code  |
| ---------- | ---- | ------------------ | ---- | ---------- | ----- |
| Dutch      | `nl` | French             | `fr` | Spanish    | `es`  |
| Portuguese | `pt` | Russian            | `ru` | Arabic     | `ar`  |
| Persian    | `fa` | Korean             | `ko` | Japanese   | `ja`  |
| German     | `de` | Italian            | `it` | Indonesian | `id`  |
| Turkish    | `tr` | Polish             | `pl` | Vietnamese | `vi`  |
| Urdu       | `ur` | Hindi              | `hi` | Bengali    | `bn`  |
| Thai       | `th` | Ukrainian          | `uk` | Greek      | `el`  |
| Hebrew     | `he` | Malay              | `ms` | Filipino   | `fil` |
| Swahili    | `sw` | Marathi            | `mr` | Tamil      | `ta`  |
| Telugu     | `te` | Simplified Chinese | `zh` |            |       |

To add a new language, register it in `src/shared/languages.mjs` first, then translate the files below. Pages without a translation open in English.

## Translate the start page

1. Open a terminal in the folder with `package.json`. Use Node.js 22 or newer and run `npm ci` once.
2. Open `src/start/text/`. If `fr.mjs` exists, continue there. Otherwise duplicate `en.mjs` in the same folder
   and name the copy `fr.mjs`. Leave `en.mjs` alone.
3. In the copy, find `title`, `description` and `language`. Change only the text inside the quotes. The
   `language` label is the name of the language menu for someone using a screen reader. Continue down the file,
   including `script` at the end. Save as UTF-8.
4. Keep each key, comma, quote and pair of braces. Inside single quotes write an apostrophe as `\'` or use
   a typographic apostrophe. Leave tags, addresses, identifiers and expressions such as `${numberOfLessons}`
   intact. You can move a placeholder within its sentence. Never translate Rattle, Ra, Stampede!, AnTT,
   filenames, operators or program code.
5. Check the copy and rebuild. Run these commands again after each change.

   ```sh
   node --check src/start/text/fr.mjs
   npm run check:translations -- fr
   npm run build
   ```

   An error like `text/fr.mjs, script.repairIt is missing` means to find `repairIt` in the English
   `script` block and restore the key in the same place. A page marked “not translated yet” has no file.
   The checker cannot judge meaning or catch every short English label.

6. Run `npm start` and open <http://localhost:4173/fr/index.html>. Try the example twice to break and repair it.
   Use the language menu to switch back. Pages without a translation open in English. Leave the server running
   and use a second terminal for commands. Stop the server with Ctrl+C.

## Do one more page at a time

1. Repeat the copy and edit steps with these files. Each destination is next to its English original.

   | Copy from                    | Save as                      | Check by eye                                             |
   | ---------------------------- | ---------------------------- | -------------------------------------------------------- |
   | `src/learn/text/en.mjs`      | `src/learn/text/fr.mjs`      | Overview, titles, progress, quiz feedback                |
   | `src/cheatsheet/text/en.mjs` | `src/cheatsheet/text/fr.mjs` | Search terms a beginner would type, labels, copy buttons |
   | `src/game/text/en.mjs`       | `src/game/text/fr.mjs`       | Short signs, runner labels, speech bubbles and cards     |
   | `src/puzzles/text/en.mjs`    | `src/puzzles/text/fr.mjs`    | Promises, answers, passwords and the recap               |
   | `src/break/text/en.mjs`      | `src/break/text/fr.mjs`      | Promises, hints and example results                      |
   | `src/daily/text/en.mjs`      | `src/daily/text/fr.mjs`      | UTC dates, streaks and sharing controls                  |
   | `src/fix/text/en.mjs`        | `src/fix/text/fr.mjs`        | Too weak, too strict and successful repairs              |
   | `src/detective/text/en.mjs`  | `src/detective/text/fr.mjs`  | Keep each case’s three theories in the original order    |
   | `src/passport/text/en.mjs`   | `src/passport/text/fr.mjs`   | Stamp names, progress and the shared view                |
   | `src/graduate/text/en.mjs`   | `src/graduate/text/fr.mjs`   | Certificate and lesson count placeholders                |
   | `src/studio/text/en.mjs`     | `src/studio/text/fr.mjs`     | Preserve the order of all design choices                 |
   | `src/search/text/en.mjs`     | `src/search/text/fr.mjs`     | Search filters, shortcuts and result counts              |
   | `src/eggs/text/en.mjs`       | `src/eggs/text/fr.mjs`       | Keep the seven names and six clues in order              |
   | `src/prints/text/en.mjs`     | `src/prints/text/fr.mjs`     | Captions, file sizes and image descriptions              |
   | `src/bridge/text/en.mjs`     | `src/bridge/text/fr.mjs`     | Controls, results and spoken descriptions                |

   The same file pattern applies to `explorer`, `compiler`, `xray`, `playground`, `mutations`, `museum`, `duels`,
   `academy`, `cinema`, `offline` and `world`. The home page also needs `src/start/spotlight/text/fr.mjs`.
   Keep Explorer case IDs, source code and compiler diagnostics intact. In Academy, keep the questions
   and answer choices in order so the answer key still works.

   Start with Break My Contract and Daily Rattle. Fix My Contract and Rattle Detective reuse text from both. Passport uses Daily Rattle’s sharing controls. Keep the same activity names across all five pages and preserve every `{n}` placeholder. Test a shared link after switching languages.

2. Follow the comments beside each value. Keep function arguments, return types and array order. In
   `plural('en', n, …)` and `toLocaleString('en')`, replace `en` with your code. Keep `other` and add the forms
   your language uses. To see the names of the forms, run

   ```sh
   node -p "new Intl.PluralRules('fr').resolvedOptions().pluralCategories"
   ```

   Check 0, 1, 2, 3, 5, 11, 21 and 100. A function may use its arguments, standard JavaScript and the imported
   `plural` helper. It gets copied into the browser without the other variables in the file.

3. When you reach the course, create `src/learn/lessons/fr/`. Copy
   `src/learn/lessons/en/what-is-rattle.html` there and translate that copy. Keep the file name, the first
   `<p class="goal">` on one line, line breaks around tags, and one table row per line.
   Keep the order and meaning of `<right>`, `<wrong>` and `<why>`. Preserve the contents of `<code>`
   and `<pre>`, paths beginning with `repo:` or `page:`, and attributes such as `note` and `from`.
   Translate spoken labels and image descriptions.
4. Rebuild, then open <http://localhost:4173/fr/learn/index.html#what-is-rattle>. Check a hint, a solution
   and a quiz where available. Continue one file at a time in the order in `src/learn/sections.mjs`.
   Each missing lesson uses the English version with a notice. A complete course has 65 translated lesson files.
5. Rebuild after each page. Inspect generated messages with `node tests/game-rules.mjs show fr` and
   `node tests/puzzles-rules.mjs show fr` once those pages are ready.

## Before handing it over

1. Check each page at 390 × 844 and 1366 × 768. Watch for cut-off words and labels covering drawings.
   In Arabic, Persian, Urdu and Hebrew, check that navigation reads from right to left while code, formulas and line numbers
   read from left to right. Check search, keyboard navigation and links to other lessons.
2. Format only the copies you edited. For example, run
   `node node_modules/prettier/bin/prettier.cjs --write src/start/text/fr.mjs`.
   Leave lesson HTML line breaks alone.
3. Run the following in the project folder. [Contributing](CONTRIBUTING.md) lists the tools for tests.

   ```sh
   npm run check:translations -- fr
   npm run build
   node scripts/language-coverage.mjs --site
   npm run format:check
   npm test
   ```

4. Report any missing pages, lessons, uncertain terms and failed checks. Give the page, screen size
   and exact message. Keep the existing PDFs and images. English downloads remain available until translated
   print files are prepared separately.

# Contributing to Rattlify

## Try a change

1. Open a terminal in the folder containing `package.json`. Check the tools.

   ```sh
   node --version
   npm --version
   pdftotext -v
   pdftoppm -v
   pdfinfo -v
   ```

   Use Node.js 22 or newer. The browser tests use Chrome, Chromium or Edge. If automatic detection fails,
   set `CHROME` to the browser executable. The last three programs come with Poppler and are used for print tests.

2. Install the locked development dependency and build the site.

   ```sh
   npm ci
   npm run build
   ```

3. Run `npm start`. Open <http://localhost:4173/> and keep this terminal running. Use another terminal
   in the same folder for the next steps. Press Ctrl+C to stop the server when you finish.

4. Pick one page. For example, edit a label in `src/start/text/en.mjs`, save, run
   `node scripts/build.mjs start` and refresh the browser. The start page is `site/index.html`.
   Every other page goes in its own folder, such as `site/game/index.html`.

5. Run a focused check before moving on. For that example, use `node tests/start.mjs first`.
   A failure names the check and usually prints what the browser saw.
   The first lines of each test file list the parts you can run separately.

## Find the right file

Each row names a folder under `src/`. Begin with its `build.mjs` to see how its pieces fit together.

| Folder       | What to look for                                                                | One quick check                     |
| ------------ | ------------------------------------------------------------------------------- | ----------------------------------- |
| `start`      | `scenes.mjs` draws the tiles. `fit.mjs` estimates the room words need.          | `node tests/start.mjs introduction` |
| `learn`      | `sections.mjs` sets lesson order. `lesson.mjs` reads `lessons/en/*.html`.       | `node tests/learn.mjs files`        |
| `game`       | `script/rules.js` defines the signs. `script/difficulty.js` controls the waves. | `node tests/game-rules.mjs`         |
| `puzzles`    | `rounds.js` lists the promises. `helper.js` chooses an answer.                  | `node tests/puzzles-rules.mjs`      |
| `daily`      | `rounds.js` generates UTC puzzles and validates saved wins.                     | `node tests/daily-rules.mjs`        |
| `break`      | `rounds.js` defines the six contracts and evaluates expressions.                | `node tests/contracts-rules.mjs`    |
| `fix`        | `repairs.js` checks proposed promises against the bounded input domain.         | `node tests/repair-rules.mjs`       |
| `detective`  | `cases.js` models the evidence for each theory.                                 | `node tests/detective-rules.mjs`    |
| `passport`   | `progress.js` reads seven existing saves. Preserve stamp order in shared links. | `node tests/passport-rules.mjs`     |
| `cheatsheet` | `data/parts.mjs` holds code. `search.js` handles queries.                       | `node tests/cheatsheet.mjs search`  |
| `prints`     | `files.mjs` names the assets. `designs.mjs` lays out the artwork.               | `node tests/prints.mjs languages`   |
| `bridge`     | `samples.mjs` holds the code examples. `script/` runs the scenes.               | `node tests/bridge.mjs keyboard`    |

## Keep the site portable

1. Put visible and spoken words in the page's `text/en.mjs`, including button labels, errors and image descriptions.
   See [Translating](TRANSLATING.md) for lessons, numbers and other languages.
2. Keep CSS in `.css` files and browser code in `.js` files. Use logical CSS properties for layout and keep code
   left to right. Give functions descriptive names and explain unusual decisions with a short comment.
3. Use `linksFrom` in `src/shared/site.mjs` for relative links and assets. Check both the local server and
   the file in `site/` with the network disconnected. Keep links usable from a subfolder.
4. Add a regression check to the relevant file in `tests/`. For a new browser test, use `test` from
   `tests/lib/browser.mjs`. Its server and browser close automatically. Put scratch files in `.work/`.
5. Rebuild HTML from source. Keep the existing PDFs and pictures in `site/`. The separate
   `build:pdf` and `build:prints` commands replace artwork and are only for intentional print releases.
   `npm run build:share` draws `site/share.png`, the picture that chats and social networks show with a link.

## Change code in a lesson

Every `<pre>` in `src/learn/lessons/` says where its code comes from, and `npm run check:samples` holds it to that.
[verification/README.md](verification/README.md) has the details.

1. `from="rattle/docs/GUIDE.md"` marks an excerpt of Rattle's repository. Copy it exactly. To shorten it, replace the
   lines you leave out by one line with `…`, such as `// …`. Then run `npm run verify:provenance`, which compares it
   with that file at the pinned commit and updates `verification/provenance.json`.
2. `note="not compiled"` marks code that you wrote and that no compiler has seen. It is for a draft only:
   `npm run check:samples` fails while a lesson has it, so that the course never shows such code. Any other note is a
   claim, such as `note="checked by Rattle"`. It needs a case in `verification/cases/` that passed for exactly this text. So after a
   change to a sample, the records have to be made again, with `npm run verify:samples` on Linux or with the workflow
   "Check the samples" on GitHub. [verification/README.md](verification/README.md) says how.
3. Keep the code the same in every language, comments included. Explain it in the text around it.

## Check the result

1. Run these commands from the project root.

   ```sh
   npm run format
   npm run build
   npm run format:check
   npm run check:translations
   npm run check:samples
   npm test
   ```

2. Check any affected page on a phone and a laptop, in light and dark mode. Try the keyboard and a touch screen.
   For an interaction change, describe how to reproduce it and which tests cover it.
3. Include the rebuilt HTML with its source. Leave out `.work/`, `node_modules/`, personal paths and contact details.
   Before your first public commit, check that your Git author email is safe to share.

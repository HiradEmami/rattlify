# Rattlify Offline

Open the Offline card on the English homepage, or visit `offline/`. Saving is optional. The English course, games, activities, Cinema and the cheat sheet are included. Add any available languages and, optionally, the full-size print files. The size estimate is for the uncompressed files. Browser storage overhead and space for an update are additional.

**Save for offline use** makes a local copy. Wait for **Ready offline** and open the saved lessons before disconnecting. Use the language selector under **Start learning**. A small English label marks destinations whose translations are still missing. A language with only challenges has no translated lessons.

**Add to your home screen** explains installation. Browser support varies. After installing, open the app and confirm that the copy is saved there too. The home-screen app may have its own storage. See [MDN’s installation guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).

Choose **Check for updates** with a connection, then **Update saved copy**. Removing a copy leaves lesson progress, game records, settings and the installed shortcut alone. The browser may evict local files. Keep a portable ZIP when guaranteed access matters.

## Run locally

- Run `npm run build` and `npm start` from the repository root. Open the local server’s `/offline/` page. The hosted version uses HTTPS.
- To make a portable archive from a verified commit, run `npm run pack:offline`. Extract the ZIP and open `site/index.html`. The built-in links still work without a server. Service workers are disabled for file URLs.
- Run `npm test -- offline offline-rules spotlight site`. The browser test uses a temporary copy, interrupts a download, changes one lesson, stops its own test server, restarts the worker and opens saved links. It also checks that removing a copy preserves unrelated storage.
- After changing the app illustration, run `node src/offline/icons.mjs` to refresh both PNGs, then rebuild the site.

## What stays on the device

The builder creates `site/offline/catalog.json` from registered pages, shared thumbnails, the cheat sheet, print files and installation resources. Each entry has a size and SHA-256 digest. The [free PDF and EPUB books](https://github.com/HiradEmami/rattlify/releases/tag/rattlify-books-1) download separately, so saving a language pack does not fetch the books. Changes to static assets require a fresh site build. Keep the two icons, app manifest, service worker, catalog and updated site pages together when deploying.

The page registers a service worker only when a reader saves a copy. Both its scope and its cache names are specific to the project’s address. A Web Lock prevents two tabs writing the same copy at once. The installer verifies bytes, stages the selected resources and updates a single cache entry only after all files succeed. The next save reclaims interrupted downloads. Enough free space for both copies is needed during updates.

Normal navigation tries the live site first. With the server unavailable, the worker serves saved pages, including directory URLs, and offers the Offline page for missing destinations. It does not collect browsing history, cache other origins or store personal answers. External destinations and optional web fonts require a connection. Local fonts take over when offline.

## Translation

Copy [text/en.mjs](text/en.mjs) to another registered language code and translate the sentences and labels. Keep the destination keys, file names and formatting functions intact. The builder derives the language choices and available lessons from the site sources. No separate list of translated pages needs maintenance.

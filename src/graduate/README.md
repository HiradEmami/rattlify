# Rattlify graduation certificates

Open the certificate from the homepage, Passport, or the Offline shelf. Learning World also links to the certificate for the selected course language when all the islands are complete. The certificate page has its own language menu.

## Build Something Real

The [optional project](https://hirademami.github.io/rattlify/graduate/#build) appears below the certificate, independently of the learner’s progress. The last lesson links here. The timer question works offline. The English tutorial and the project repository open on RattleView’s site and GitHub. Neither receives the name on the certificate or a progress report.

## How completion works

Each unique goal from `src/learn/sections.mjs` must appear in this browser’s `learn-rattle.closed` list. Completion is self-reported. There is no identity check, issuer signature, public registry or independent assessment. Shared Passport stamps, URL parameters, side trips and game scores do not count. Reopening a lesson puts the certificate back in preview mode. Use the same browser and site address as the course. Some browsers isolate storage for individual files opened from a folder.

A learner can preview a name at any time. Once the course is complete, entering a name enables PDF and PNG downloads. Each certificate shows the date of issue on the device. Rattlify keeps the name in the page while it is open. It does not send the name to a server, put it in a link, write it to browser storage or use it in a file name. The downloaded files do show the name. The standard site fonts can load online, with local fonts as a fallback.

## Files and checks

The builder makes one page per language in `text/`. Keep the `#` placeholder in the description and statement. The builder replaces it with the current lesson count. The language picker and navigation use the existing labels from Daily Rattle and Passport.

The illustration and all certificate data are local. The page renders a single 3000 × 2120 canvas. The PNG is lossless. The A4 landscape PDF embeds a high-resolution image to preserve the appearance of names and scripts across devices. Its lettering is not selectable. A text equivalent is available on the page. Browser printing also uses the canvas.

Run `npm run build`, `npm run check:translations` and `npm test -- graduate graduate-rules world passport offline site`. The browser test uses a temporary Chrome profile and download folder. It checks all certificate languages with web fonts blocked and removes the sample files when done.

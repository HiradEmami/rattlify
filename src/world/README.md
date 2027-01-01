# Rattlify Learning World

Open the illustrated map from the English homepage, the Offline shelf or `world/index.html`. Choose an island or focus one and use the arrow keys. Home and End take you to the first and last islands. Open a chapter for individual lesson links. With JavaScript disabled, the page lists every lesson.

## Course and progress

The map follows the five groups of three sections in `src/learn/sections.mjs`. Its course selector uses the actual lesson titles and links in each complete course. Side trips fall back to English with a visible label. No course requires side trips or an earlier island to be complete.

The course owns `learn-rattle.closed` and `learn-rattle.last`. The map only reads them. It follows the last unfinished lesson when possible and otherwise points to the first open goal. Reopening goals also lowers the map totals. Use the same browser and site address to share progress. An extracted folder works offline, but some browsers isolate storage for each file.

Copying an island link shares a stable fragment such as `#lagoon`. Lesson history and settings stay in the browser. The only map preference stored separately is `rattlify.world.language`.

## Build and translation

Run `npm run build` and `npm test -- world world-rules spotlight offline offline-rules site`. The normal build refreshes the map, the homepage and the offline catalog. The SVG scenery and route data are embedded in the page.

To translate the map, copy [text/en.mjs](text/en.mjs) to another registered language code. Keep the keys, parameter order and five island IDs. Names work best in one or two short words. Lesson titles and side trip titles come from the corresponding pages and need no extra translation here.

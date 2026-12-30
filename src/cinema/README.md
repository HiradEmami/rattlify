# Rattle Cinema

The four silent shorts use Rattlify’s original SVG characters. The player runs from a local file or a web server. The published share link always uses the canonical Rattlify address. No video host or account is required.

## Try a film

Run `npm run build -- cinema start` from the repository root and open `site/cinema/index.html`. Run `npm test -- cinema cinema-rules spotlight` to check the films and the homepage links.

- Play or pause with the picture or the play button. The arrows beside Play jump to the previous or next scene. The range control seeks within the film.
- Select a transcript line to pause at that scene. **Still frames** shows a single illustration per caption and follows the operating system’s reduced motion preference by default.
- **Share** pauses playback and copies a link when you press **Copy link**. For example, `#bridge/23` opens at the 23rd second. The film and whole second are the only information in that link.
- The player remembers completed film IDs on this device under `rattlify.cinema.watched`. Questions and answers are never saved. Blocking storage leaves playback available.

## Translate one language

Copy [text/en.mjs](text/en.mjs) to `text/<language>.mjs` using the language code from [the registry](../shared/languages.mjs). Translate the string values, including the homepage headline and card text. Keep the keys, film order, all six captions per film, the numbers, type names and the three choices in their original order. Keep the captions short enough to read in six or seven seconds.

The drawings and playback times are shared. The language menu and homepage card appear automatically after rebuilding Cinema and the homepage. No edits to the course, other translation files or generated HTML are needed. Check `npm run check:translations` and preview at phone size with the transcript open.

## Add a film

[reel.js](reel.js) defines the stable URL name, lesson, zero-based correct choice and cue boundaries in seconds. [art.mjs](art.mjs) draws the scene and poster. [motion.js](motion.js) computes poses from the current cue and fraction so that seeking restores the same drawing. Keep the captions self-contained for readers using the transcript. Update the localized film count and tests when extending the lineup.

// The generated pages must keep the original credit, even when a copy has a different hosting address.
import fs from 'node:fs';
import path from 'node:path';
import { SITE, languages, speaks, PAGES } from '../src/shared/site.mjs';
import { test } from './lib/browser.mjs';

const original = 'https://hirademami.github.io/rattlify/';
const license = 'https://creativecommons.org/licenses/by/4.0/';

await test('attribution', async ({ is, go, size, run, until }) => {
  for (const lang of Object.keys(languages())) {
    const prefix = lang === 'en' ? '' : lang + '/';
    for (const [page, folder] of Object.entries(PAGES)) {
      if (!speaks(page, lang)) continue;
      const file = prefix + folder + 'index.html';
      const source = original + prefix + folder;
      const html = fs.readFileSync(path.join(SITE, file), 'utf8');
      is(
        file + ' names the creator and original',
        html.includes('<meta name="author" content="HiradEmami">') &&
          html.includes(`<meta name="dcterms.source" content="${source}">`),
      );
      is(
        file + ' links the credit and content terms',
        html.includes(`class="original" href="${source}"`) &&
          html.includes('LICENSE-CONTENT.md">© 2026 HiradEmami</a>') &&
          html.includes(`href="${license}" rel="license">CC BY 4.0</a>`),
      );
      if (page === 'learn') {
        const lessons = [...html.matchAll(/<article id="([^"]+)" class="lesson"[^>]*>([\s\S]*?)<\/article>/g)];
        is(file + ' has lesson articles', lessons.length > 0);
        for (const [, id, body] of lessons)
          is(
            lang + ' ' + id + ' has its own credit',
            body.includes(`class="original" href="${source}#${id}"`) &&
              body.includes('© 2026 HiradEmami') &&
              body.includes(license) &&
              body.includes('class="cite"'),
          );
      }
    }
    if (!speaks('learn', lang)) continue;
    await size(320, 700);
    await go(prefix + 'learn/index.html?private=omit#first-contract', 150);
    await run(
      'navigator.clipboard.writeText = async text => {window.citationTest=text}; document.querySelector("#first-contract .cite").click()',
    );
    await until('!!window.citationTest');
    const correct = await run(`window.citationTest===document.querySelector('#first-contract').dataset.title+
      ' — Rattlify · © 2026 HiradEmami\\n${original}${prefix}learn/#first-contract\\nCC BY 4.0 ${license}'`);
    is(lang + ' copies the public permalink and no private parameters', correct);
  }
  if (!speaks('learn', 'en')) return;
  await go('learn/index.html#first-contract', 200);
  const result = await run(`(${selections.toString()})()`);
  is('long quotes carry a lesson citation on plain and rich paste', result.long);
  is('short excerpts are untouched', result.short);
  is('code, mixed selections and the credit itself are untouched', result.skipped);
  is('opting out applies to all lessons this visit', result.optedOut);
  is('denied clipboard permission leaves a selectable citation', result.fallback);
});

// Simulate copying in the page without reading or writing the computer's clipboard.
function selections() {
  const lesson = document.querySelector('#first-contract');
  const field = lesson.querySelector('.citation input');
  const paragraph = [...lesson.querySelectorAll(':scope > p')].find((p) => p.textContent.length >= 120);
  const code = lesson.querySelector('pre');
  const copy = (from, to = from) => {
    const range = document.createRange();
    range.setStartBefore(from);
    range.setEndAfter(to);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    const clipboardData = new DataTransfer();
    const event = new ClipboardEvent('copy', { cancelable: true, bubbles: true, clipboardData });
    from.dispatchEvent(event);
    return {
      text: clipboardData.getData('text/plain'),
      html: clipboardData.getData('text/html'),
      changed: event.defaultPrevented,
    };
  };
  const full = copy(paragraph);
  const url = 'https://hirademami.github.io/rattlify/learn/#first-contract';
  const long =
    full.changed &&
    full.text.includes(paragraph.textContent.trim()) &&
    full.text.includes(url) &&
    full.html.includes(url) &&
    full.html.includes('CC BY 4.0');
  const short = !copy(lesson.querySelector('h1')).changed;
  const skipped =
    !copy(code).changed &&
    !copy(lesson.querySelector(':scope > p'), code).changed &&
    !copy(lesson.querySelector('.citation')).changed;
  field.click();
  const optedOut =
    !copy(paragraph).changed && ![...document.querySelectorAll('.citation input')].some((option) => option.checked);
  Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
  lesson.querySelector('.cite').click();
  const manual = lesson.querySelector('.citation textarea');
  return {
    long,
    short,
    skipped,
    optedOut,
    fallback: !!manual && manual.value.includes(url) && manual.selectionEnd === manual.value.length,
  };
}

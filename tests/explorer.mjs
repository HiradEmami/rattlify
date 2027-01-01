import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, ROOT } from '../src/shared/site.mjs';
import { library } from '../src/explorer/library.mjs';
import build from '../src/explorer/build.mjs';

await test('explorer', async ({ go, site, size, run, until, tap, key, click, cdp, audit, is }) => {
  const { cases, revision, tools } = library();
  const text = (selector) => run('document.querySelector(' + JSON.stringify(selector) + ').textContent');
  const current = () => text('#case-id');
  const filter = (id, value) =>
    run(`(() => {
    const field = document.getElementById("${id}");
    field.value = ${JSON.stringify(value)};
    field.dispatchEvent(new Event(field.type === 'search' ? 'input' : 'change'));
  })()`);
  const select = (name) => '[data-case="' + name + '"]';
  await size(1366, 850);
  await go('explorer/index.html');
  is(
    'starts at a passing refusal',
    (await current()) === 'add-bonus-plain' && (await text('#verdict')) === 'Case passed',
  );
  is(
    'failed command is separate from case result',
    (await text('.outcome')).includes('Actual Fail') && (await text('#steps')).includes('overflow_add-result'),
  );
  is(
    'compiler guide linked from a Pages subfolder',
    (await run('document.querySelector(".guide").href')) === site + 'compiler/index.html',
  );
  await click('.step summary');
  await click('#provenance summary');
  is(
    'full revision and tool identity',
    (await text('#hashes')).includes(revision) && (await text('#hashes')).includes(tools.rattle),
  );
  is(
    'sample links to the lesson',
    (await run('document.querySelector(".claim a").href')) === site + 'learn/index.html#three-answers',
  );
  await audit('open evidence and diagnostic patterns');
  await click(select('add-bonus-requires'));
  is(
    'source and link change',
    (await text('#source')).includes('requires') && (await run('location.hash')) === '#add-bonus-requires',
  );
  await run('history.back()');
  await until('document.querySelector("#case-id").textContent === "add-bonus-plain"');
  is('browser back restores the previous case', (await current()) === 'add-bonus-plain');
  await click('#next');
  is('next case', (await current()) === 'add-bonus-requires');
  await click('#previous');
  is('previous case', (await current()) === 'add-bonus-plain');

  await click('#query');
  await cdp('Input.insertText', { text: 'E0382' });
  is(
    'search detects rustc diagnostics',
    (await current()) === 'rust-moved-value' && (await text('#count')) === '1 case',
  );
  is(
    'Rust does not require the Rattle clone',
    (await text('#replay')) === 'npm run verify:samples -- rust-moved-value' &&
      (await text('#identity')).startsWith('rustc'),
  );
  await filter('tool', 'antt');
  is(
    'zero results hide unrelated evidence and sharing',
    await run(
      'document.querySelector("article").hidden && !document.querySelector("#empty").hidden && document.querySelector("#share").hidden',
    ),
  );
  await click('#clear');
  is(
    'reset returns to the search box',
    (await text('#count')) === '73 cases' && (await run('document.activeElement.id')) === 'query',
  );
  await filter('tool', 'rust');
  await filter('kind', 'run');
  is('filters work together', (await text('#count')) === '5 cases');
  await run('document.querySelector("#query").focus()');
  await key('ArrowDown');
  await key('ArrowDown');
  await key('Enter');
  is(
    'keyboard navigation selects a case',
    (await current()) === 'rust-grade' && (await run('document.activeElement.id')) === 'name',
  );
  is(
    'separate compilation and output check',
    (await run('document.querySelectorAll(".step").length')) === 2 &&
      (await text('.step > pre')).includes('total: 252'),
  );
  await run('navigator.clipboard.writeText = async s => { window.saved = s }');
  await click('#copy-file');
  is(
    'lossless copy including final newline',
    (await run('window.saved')) === (await text('#source')) && (await text('#source')).endsWith('\n'),
  );
  await click('#copy-command');
  is('copies the exact rerun command', (await run('window.saved')) === 'npm run verify:samples -- rust-grade');
  await click('#share');
  await click('#copy');
  is('shares the case without filter text', (await run('window.saved')) === site + 'explorer/index.html#rust-grade');
  await key('Escape');
  await click('#reset');

  // Inspect the actual rendered text of every file. Includes copied configuration, upstream excerpts and mixed files.
  const rendered = await run(`[...document.querySelectorAll('[data-case]')].map(a => {
    a.click();
    const file = document.querySelector('#file');
    const files = [...file.options].map((option,i) => {
      file.selectedIndex = i;
      file.dispatchEvent(new Event('change'));
      return document.querySelector('#copy-file').hidden ? null : document.querySelector('#source').textContent;
    });
    return { id: document.querySelector('#case-id').textContent, files, steps: [...document.querySelectorAll('.step > code')].map(e => e.textContent) };
  })`);
  is('every entry opens', rendered.length === cases.length);
  for (const [i, run] of cases.entries()) {
    const item = rendered[i];
    is(
      run.id + ' source and commands exactly rendered',
      item.id === run.id &&
        JSON.stringify(item.files) === JSON.stringify(run.files.map((file) => file.code)) &&
        JSON.stringify(item.steps) === JSON.stringify(run.steps.map((step) => step.command)),
    );
  }

  await go('explorer/index.html#hello-project');
  await filter('file', '3');
  is(
    'copied file has a pinned source, never invented contents',
    await run(
      `document.querySelector('#copy-file').hidden && document.querySelector('#full').href.endsWith('/${revision}/rattle/.bazelversion')`,
    ),
  );
  await go('explorer/index.html#rattle-errors-bodies');
  is(
    'the upstream refusal test itself passed',
    (await text('#explain')).includes('compiler refused') && (await text('.outcome')).includes('Actual Pass'),
  );
  await go('explorer/index.html#rattle-cards');
  is(
    'excerpt line numbers follow the pinned source across a gap',
    (await run('[...document.querySelectorAll("#source .line")].map(e=>e.dataset.line).join()')) ===
      '6,7,8,9,10,11,12,…,18,19,20,21,22,23,24',
  );
  is(
    'omitted lines stay visible in the provenance',
    (await text('#origin')).includes('6-12, 18-24') &&
      (await run('document.querySelector("#full").href')).endsWith('#L6-L12'),
  );
  await go('explorer/index.html#unknown');
  is(
    'malformed link has a visible fallback',
    (await current()) === 'add-bonus-plain' && !(await run('document.querySelector("#bad").hidden')),
  );
  await size(390, 844, 'dark');
  await tap('#browse');
  await tap(select('antt-functions'));
  is(
    'mobile selection closes the list',
    (await current()) === 'antt-functions' && !(await run('document.querySelector("#cases").offsetHeight')),
  );
  await tap('#theme');
  is('theme follows the control', (await run('document.documentElement.dataset.theme')) === 'light');
  await run('localStorage.removeItem("learn-rattle.theme"); delete document.documentElement.dataset.theme');
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [800, 900],
    [801, 780],
    [1050, 890],
    [1366, 850],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      for (const id of ['sift-one-goal-left', 'rattle-clauses', 'rust-moved-value']) {
        await run(
          `document.querySelector('[data-case="${id}"]').click(); document.querySelector('#provenance').open = true`,
        );
        await audit(id + ' ' + w + ' ' + scheme);
      }
    }
  }

  const preview = join(ROOT, '.work', 'explorer-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xr']) {
    const dir = join(preview, lang === 'en' ? '' : lang, 'explorer');
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), await build(lang));
  }
  await cdp('Network.setBlockedURLs', { urls: ['https://*', 'http://*'] });
  await size(320, 680);
  await go(pathToFileURL(join(preview, 'xr', 'explorer', 'index.html')).href + '#rattle-bank');
  await audit('offline RTL');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash === "#rattle-bank"');
  await tap('.languages a[hreflang="en"]');
  await until(
    'document.documentElement.lang === "en" && document.querySelector("#case-id")?.textContent === "rattle-bank"',
  );
  is('changing language keeps the selected case', (await current()) === 'rattle-bank');
  await filter('query', 'three-answers-1');
  is('search from disk updates the local hash', (await run('location.hash')) === '#add-bonus-plain');
  await run('navigator.clipboard.writeText = async () => { throw Error("blocked") }');
  await tap('#share');
  await tap('#copy');
  is(
    'clipboard fallback selects public link without local paths',
    (await run('document.querySelector("#link").value')) === ADDRESS + 'explorer/#add-bonus-plain' &&
      (await run('document.querySelector("#link").selectionEnd === document.querySelector("#link").value.length')),
  );
  await audit('offline share dialog');
});

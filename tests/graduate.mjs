import fs from 'node:fs';
import path from 'node:path';
import { readDownload, test } from './lib/browser.mjs';
import { languages, ROOT } from '../src/shared/site.mjs';
import { ids } from '../src/graduate/course.mjs';

await test('graduate', async ({ go, size, run, click, key, until, is, cdp, audit, site }) => {
  const folder = fs.mkdtempSync(path.join(ROOT, '.work', 'graduate-check-'));
  try {
    await cdp('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: folder });
    await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
    const open = async (url) => {
      await go(url, 160);
      await until("document.querySelector('#caption')?.textContent.length>0");
    };
    const type = async (name) => run(`field.value=${JSON.stringify(name)};field.dispatchEvent(new Event('input'))`);
    const goals = async (keys) =>
      run(
        `localStorage.setItem('learn-rattle.closed',${JSON.stringify(JSON.stringify(keys))});window.dispatchEvent(new StorageEvent('storage',{key:'learn-rattle.closed'}))`,
      );
    const locked = () => run("document.querySelector('#pdf').disabled&&document.querySelector('#png').disabled");
    const link = site + 'graduate/index.html';
    await size(1366, 920);
    await open(link + '?name=Fake&goals=65#v1-fff');
    is(
      'link cannot grant credit or fill in a name',
      (await locked()) && (await run("!field.value&&document.querySelector('#progress').value===0")),
    );
    await open(link + '#build');
    await run("document.querySelector('#build summary').focus()");
    await key('Enter');
    is(
      'project can be tried without a certificate',
      (await locked()) && (await run("document.querySelector('#build details').open")),
    );
    await cdp('Emulation.setEmulatedMedia', { media: 'print' });
    is(
      'only the certificate prints',
      await run(
        "getComputedStyle(document.querySelector('#build')).display==='none' && getComputedStyle(document.querySelector('canvas')).display!=='none'",
      ),
    );
    await cdp('Emulation.setEmulatedMedia', { media: 'screen' });
    await run("document.querySelector('#build summary').focus()");
    await key('Enter');
    is('answer closes', await run("!document.querySelector('#build details').open"));
    const odd = '<img src=x> Rania فاطمة';
    await type(odd);
    is(
      'plain text in preview',
      (await locked()) &&
        (await run(
          "!document.querySelector('#caption img')&&document.querySelector('#caption').textContent.includes('<img src=x>')",
        )),
    );
    await goals([...ids.slice(0, -1), ids[0], 'other']);
    is('one lesson left', (await locked()) && (await run("document.querySelector('#resume').hash==='#next-steps'")));
    await click('#enlarge');
    is('enlarged preview', await run("document.querySelector('dialog').open"));
    await key('Escape');
    await goals(ids);
    await type('  ');
    is('blank name', await locked());
    await type('Ra Rattlify');
    is('downloadable after all lessons', !(await locked()));
    await goals(ids.slice(1));
    is(
      'reopening a lesson relocks exports',
      (await locked()) && (await run("document.querySelector('#caption').textContent.includes(T.sample)")),
    );
    await goals(ids);
    await click('.picker summary');
    is(
      'language menu',
      (await run("document.querySelectorAll('.languages a').length")) === Object.keys(languages()).length - 1,
    );
    await key('Escape');
    is('escape returns focus', await run("document.activeElement.matches('.picker summary')"));
    await run("localStorage.setItem('learn-rattle.closed','{')");
    await open(link);
    is('broken storage does not count', await locked());
    await goals(ids);
    const before = await run('JSON.stringify(localStorage)');
    const download = async (id, file) => {
      await run(`document.getElementById('${id}').click()`);
      const bytes = await readDownload(file);
      await until("!document.querySelector('#pdf').disabled");
      return bytes;
    };
    for (const [lang, { tag = lang, dir }] of Object.entries(languages())) {
      const url = site + (lang === 'en' ? '' : lang + '/') + 'graduate/index.html';
      await open(url);
      is(lang + ' no restored name', await run('!field.value'));
      await type(dir === 'rtl' ? 'رنا أحمد' : lang === 'ja' ? '佐藤 光' : 'Ra Rattlify');
      is(
        lang + ' ready',
        await run("document.querySelector('#desk').dataset.earned==='true'&&!document.querySelector('#pdf').disabled"),
      );
      await size(320, 840, 'dark');
      await audit(lang + ' phone');
      await size(1290, 900);
      await audit(lang + ' desktop');
      const pdf = await download('pdf', path.join(folder, 'Rattlify-' + tag + '.pdf'));
      is(
        lang + ' printable PDF',
        pdf.toString('ascii', 0, 8) === '%PDF-1.4' &&
          pdf.includes('/Count 1 ') &&
          pdf.includes('/Width 3000 /Height 2120') &&
          pdf.includes('%%EOF'),
      );
      const png = await download('png', path.join(folder, 'Rattlify-' + tag + '.png'));
      is(lang + ' high resolution PNG', png.readUInt32BE(16) === 3000 && png.readUInt32BE(20) === 2120);
      is(
        lang + ' no storage or URL changes',
        before === (await run('JSON.stringify(localStorage)')) && url === (await run('location.href')),
      );
    }
  } finally {
    await cdp('Browser.setDownloadBehavior', { behavior: 'default' }).catch(() => {});
    fs.rmSync(folder, { recursive: true, force: true, maxRetries: 4 });
  }
});

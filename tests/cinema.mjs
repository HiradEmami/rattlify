import { test } from './lib/browser.mjs';
import { films, order } from '../src/cinema/reel.js';
import words from '../src/cinema/text/en.mjs';

await test('cinema', async ({ go, size, run, click, key, tap, is, until, audit, wait, cdp }) => {
  const page = 'cinema/index.html';
  const seek = (sec) =>
    run(`(()=>{const e=document.querySelector('#seek');e.value=${sec};e.dispatchEvent(new Event('input'))})()`);
  const moving = "document.querySelector('#player').classList.contains('playing')";
  const time = "Number(document.querySelector('#seek').value)";
  const frame = "document.querySelector('#stage svg').outerHTML";
  await size(1366, 820);
  await go(page);
  is('four choices, no autoplay', await run("document.querySelectorAll('[data-film]').length===4 && !" + moving));
  await audit('initial layout');
  await click('#screen');
  await until(time + '>0.1');
  is('clock runs', await run(moving + '&&' + time + '>0.1'));
  await click('#play');
  const frozen = await run(frame);
  await wait(180);
  is('paused scene is still', (await run(frame)) === frozen);
  await click('#next');
  is('next jumps to cue', (await run(time)) === 6);
  await key('ArrowLeft');
  is('keyboard back to start', (await run(time)) === 0);
  await click('#full');
  await until("document.querySelector('#player').classList.contains('expanded')");
  is('player expands', await run("document.querySelector('#stage svg').getBoundingClientRect().width>800"));
  await click('#full');
  await until("!document.querySelector('#player').classList.contains('expanded')");
  for (const id of order) {
    const f = films[id];
    await click('[data-film="' + id + '"]');
    is(id + ' selected', (await run("document.querySelector('#name').textContent")) === words.films[id].title);
    is(id + ' lesson', (await run("document.querySelector('#lesson').hash")) === '#' + f.lesson);
    const frames = new Set();
    for (const [i, t] of f.cues.slice(0, -1).entries()) {
      await seek(t + 0.75);
      const picture = await run(frame);
      frames.add(picture);
      is(
        id + ' caption ' + i,
        (await run("document.querySelector('#caption').textContent")) === words.films[id].captions[i],
      );
      is(id + ' valid drawing ' + i, !/undefined|NaN|Infinity/.test(picture));
    }
    is(id + ' animated frames', frames.size === 6);
    await seek(14.5);
    const before = await run(frame);
    await seek(35);
    await seek(14.5);
    is(id + ' exact seek', (await run(frame)) === before);
    await click('#share');
    is(
      id + ' share selected second',
      (await run("document.querySelector('#link').value")) ===
        'https://hirademami.github.io/rattlify/cinema/#' + id + '/14',
    );
    await key('Escape');
    await seek(f.cues.at(-1) - 0.2);
    await click('#play');
    await until('!' + moving);
    is(
      id + ' finished',
      (await run(time)) === f.cues.at(-1) && (await run("!!document.querySelector('[aria-current=true].seen')")),
    );
    await click('#take');
    await click('#options button:nth-child(' + (((f.right + 1) % 3) + 1) + ')');
    is(
      id + ' gives a hint',
      await run("document.querySelector('#feedback').textContent").then((s) => s.includes(words.films[id].hint)),
    );
    await click('#options button:nth-child(' + (f.right + 1) + ')');
    is(
      id + ' explains answer',
      await run("document.querySelector('#feedback').textContent").then((s) => s.includes(words.films[id].why)),
    );
  }
  await go(page + '#bridge/23');
  is(
    'shared scene and local progress survive',
    (await run(time)) === 23 &&
      (await run(
        "document.querySelector('#stage .dial').textContent==='i = 3' && document.querySelectorAll('.seen').length===4",
      )),
  );
  await click('.transcript summary');
  is(
    'timestamps stay on one line',
    await run("Array.from(document.querySelectorAll('#lines time')).every(e=>e.offsetHeight<30)"),
  );
  await click('#lines button:nth-child(3)');
  is('transcript seeks', (await run(time)) === 13);
  await go(page + '#bad');
  is(
    'malformed hash falls back visibly',
    await run("!document.querySelector('#notice').hidden && document.querySelector('#stage svg.outlaw')!==null"),
  );
  const reduced = [{ name: 'prefers-reduced-motion', value: 'reduce' }];
  for (const w of [320, 375, 430, 768, 820, 1024, 1440]) {
    await size(w, 820, w % 3 ? 'dark' : 'light', reduced);
    await go(page + '#firefly/15');
    is('still frames by preference ' + w, await run("document.querySelector('#still').checked"));
    await audit('responsive ' + w);
  }
  await size(390, 844, 'dark', reduced);
  await seek(11);
  const still = await run(frame);
  await seek(7);
  is('same shot stays completely still', (await run(frame)) === still);
  await tap('#still');
  is('motion can be enabled', (await run(frame)) !== still);
  await tap('[data-film="ticket"]');
  is('touch opens a film', await run("!!document.querySelector('#stage .pass')"));
  const address = await run("location.href.split('#')[0]");
  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  try {
    await cdp('Page.navigate', { url: address });
    await wait(550);
  } finally {
    await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  }
  is(
    'without script all four stories can be read',
    await run("document.querySelectorAll('.stories article').length===4"),
  );
});

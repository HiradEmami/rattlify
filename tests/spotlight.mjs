import { test } from './lib/browser.mjs';

await test('spotlight', async ({ go, is, cdp, size, run, click, key, tap, audit, until }) => {
  // Use a fixed summer day. The start suite separately exercises the winter theme.
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: "Date=class extends Date{constructor(...a){super(...(a.length?a:['2026-07-01T12:00']))}}",
  });
  const still = [{ name: 'prefers-reduced-motion', value: 'reduce' }];
  await size(1366, 820, 'light', still);
  await go('index.html');
  const paused = "document.querySelector('.motion').classList.contains('still')";
  const anim = "document.querySelector('.track').getAnimations()[0].playState";
  is('reduced motion starts with both features paused', await run(paused + ' && ' + anim + "==='paused'"));
  const links = await run(`(()=>{
 const list = (selector)=>[...document.querySelectorAll(selector)].map(a=>[a.href,a.textContent]);
 return [list('.headlines a'),list('.roll:first-child a')];
 })()`);
  is(
    'the project headline opens the timer question',
    links[0].some(
      ([href, text]) => href.endsWith('/graduate/index.html#build') && text.includes('Build Something Real'),
    ),
  );
  is(
    'Mascot Studio has a headline and an illustrated card',
    links[0].some(([href]) => href.endsWith('/studio/index.html')) &&
      (await run("!!document.querySelector('.activities .studio-game .sticker')")),
  );
  is(
    'Easter Eggs has an illustrated card and headline',
    links[0].some(([href]) => href.endsWith('/eggs/index.html')) &&
      (await run("!!document.querySelector('.activities .eggs-game .sticker')")),
  );
  is(
    'Graduation appears on the homepage and in the news',
    links[0].some(([href]) => href.endsWith('/graduate/index.html')) &&
      (await run("!!document.querySelector('.activities .graduate-game .sticker')")),
  );
  is(
    'Learning World has a headline and an illustrated card',
    links[0].some(([href]) => href.endsWith('/world/index.html')) &&
      (await run('!!document.querySelector(\'.activities .world-game[href="world/index.html"] .sticker\')')),
  );
  is(
    'Offline has a headline and a backpack card',
    links[0].some(([href]) => href.endsWith('/offline/index.html')) &&
      (await run('!!document.querySelector(\'.activities .offline-game[href="offline/index.html"] .sticker\')')),
  );
  is(
    'each moving link has an equivalent in the stationary keyboard menu',
    links[0].length >= 8 && JSON.stringify(links[0]) === JSON.stringify(links[1]),
  );
  is(
    'Cinema has a headline and an illustrated activity card',
    links[0].some(([href]) => href.endsWith('/cinema/index.html')) &&
      (await run('!!document.querySelector(\'.activities .cinema-game[href="cinema/index.html"] .sticker\')')),
  );
  is(
    'the moving copies add no tab stops',
    await run("Array.from(document.querySelectorAll('.wire a')).every(a=>a.tabIndex===-1)"),
  );
  await click('.headlines summary');
  await key('Tab');
  is('keyboard enters static list', await run("document.activeElement.matches('.headlines a')"));
  await audit('stationary list is legible');
  await key('Escape');
  is(
    'escape returns focus',
    await run("!document.querySelector('.headlines').open&&document.activeElement.matches('.headlines summary')"),
  );
  await click('.next');
  await key('ArrowLeft');
  is('keyboard back to first', await run("!!document.querySelector('.night')"));
  const ids = new Set();
  for (let i = 0; i < 4; i++) {
    const where = await run("Array.from(document.querySelectorAll('.ways a')).map(a=>a.getAttribute('href'))");
    is(
      'four live targets on board ' + i,
      where.length === 4 && where.every((s) => s === '#projects' || s.endsWith('/index.html')),
      where,
    );
    where.forEach((id) => ids.add(id));
    for (const [w, h] of [
      [320, 568],
      [360, 640],
      [390, 844],
      [412, 915],
      [560, 360],
      [640, 560],
      [760, 621],
      [768, 1024],
      [820, 740],
      [960, 561],
      [1024, 768],
      [1140, 730],
      [1366, 820],
      [1600, 900],
    ]) {
      await size(w, h, i % 2 ? 'dark' : 'light', still);
      const check = await run(`[...document.querySelectorAll('.way')].map(e=>{
     const r=s=>e.querySelector(s).getBoundingClientRect();
     const rect=e.getBoundingClientRect();
     return {height:r('.scene').height,button:r('.button').bottom,row:rect.top,fits:['h2','.button','p:not(.s)','p.s'].every(s=>r(s).right<=rect.right+1&&r(s).bottom<=rect.bottom)};
    })`);
      is(
        [i, w, h].join(' ') + ' artwork, alignment and words fit',
        check.length === 4 &&
          check.every(
            (v) =>
              v.fits &&
              v.height >= 37 &&
              v.button <= h &&
              check.every((b) => v.row !== b.row || Math.abs(b.button - v.button) < 2),
          ),
        check,
      );
      if ([320, 390, 1366].includes(w)) await audit('board ' + [i, w]);
    }
    await run("document.querySelector('.next').click()");
  }
  is(
    '16 destinations include compiler, projects and both final phases',
    ids.size === 16 &&
      ['compiler/index.html', '#projects', 'academy/index.html', 'explorer/index.html'].every((k) => ids.has(k)),
    [...ids],
  );
  await size(390, 844, 'light', still);
  await tap('.prev');
  is(
    'back wraps to the last board',
    await run("document.querySelector('.ways a').getAttribute('href')==='daily/index.html'"),
  );
  await tap('.next');
  await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 320, y: 440 }] });
  for (const x of [290, 240, 180, 120, 75])
    await cdp('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: 440 }] });
  await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  is(
    'a swipe changes boards without following a tile',
    await run("document.querySelector('.ways a')?.getAttribute('href')==='compiler/index.html'"),
  );
  await run('new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))');
  await tap('.ways a[href="#projects"]');
  await until("location.hash==='#projects'");
  is(
    'projects sign lands on the open-source list',
    await run(
      "location.hash==='#projects' && document.querySelector('.projects h2').getBoundingClientRect().top<innerHeight",
    ),
    await run("[location.hash,scrollY,document.querySelector('.projects h2').getBoundingClientRect().top]"),
  );
  await go('index.html');
  await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 140, y: 660 }] });
  for (const y of [630, 570, 500, 450, 400])
    await cdp('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 145, y }] });
  await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await until('scrollY > 50');
  is(
    'vertical scrolling over tiles leaves the board alone',
    await run("scrollY>50 && !!document.querySelector('.night')"),
  );
  await size(1366, 820);
  await go('index.html');
  await until(anim + "==='running'");
  is('news moves by default', await run(anim + "==='running'"));
  is(
    'only the headlines move, never the mask or controls',
    await run(`(()=>{
    const box=s=>document.querySelector(s).getBoundingClientRect();
    const animation=document.querySelector('.track').getAnimations()[0];
    animation.currentTime=animation.effect.getTiming().duration * .5;
    const label=box('.headlines summary'), wire=box('.wire'), controls=box('.switches');
    const clear=wire.left>=label.right-1 && wire.right<=controls.left+1 &&
      !!document.elementFromPoint(label.right-36,label.y+18)?.closest('summary') &&
      !!document.elementFromPoint(wire.x+wire.width/2,wire.y+18)?.closest('.roll a');
    animation.currentTime=0;
    return clear;
  })()`),
  );
  await click('.motion');
  is('pause works', await run(paused + ' && ' + anim + "==='paused'"));
  await click('.motion');
  await until(anim + "==='running'");
  is('reader can resume', await run(anim + "==='running'"));
  await click('.roll:first-child a:first-child');
  await until("location.pathname.includes('/duels/')");
  is('tap a moving headline to visit it', await run("location.pathname.includes('/duels/')"));
});

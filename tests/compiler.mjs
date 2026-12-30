import fs from 'node:fs';
import { test } from './lib/browser.mjs';
import { compile } from '../src/compiler/tiny.js';
import { compilerRelease } from '../src/shared/compiler.mjs';

await test('compiler', async ({ go, size, is, run, click, key, cdp, audit }) => {
  const results = JSON.parse(fs.readFileSync('verification/results.json', 'utf8'));
  const evidence = fs.readFileSync('verification/compiler/RECORD.txt', 'utf8');
  for (const s of ['', '1 2', '7+++1', '1/0', '-1', '1*', '3.4', '123', '<b>', '3*2+9+'.repeat(5) + '1']) {
    is('only the tiny grammar accepts input ' + s, compile(s) === null);
  }
  for (let a = 0; a < 10; a++)
    for (let b = 0; b < 10; b++)
      for (let c = 0; c < 10; c++) {
        is('multiplication first ' + [a, b, c], compile(a + ' + ' + b + ' * ' + c).answer === a + b * c);
      }
  const biggest = Array(12).fill(9).join('*');
  is('exact for the largest product', compile(biggest).answer === 9 ** 12);
  for (const scheme of ['light', 'dark']) {
    await size(1366, 800, scheme);
    await go('compiler/index.html');
    for (const width of [320, 375, 540, 650, 768, 820, 980, 1100, 1366]) {
      await size(width, 800, scheme);
      await audit('readable in ' + scheme + ' at ' + width);
    }
  }
  const { cmd, url, hash, stages } = await run(`({
    cmd:[...document.querySelectorAll('.terminal pre')].map(e=>e.textContent),
    url: document.querySelector('.receipt a').href,
    hash:document.querySelector('.receipt code:last-of-type').textContent,
    stages:document.querySelectorAll('.story li').length
 })`);
  is(
    'source and toolchain pinned to the checked build',
    cmd[0].includes(results.repository) &&
      cmd[0].includes(results.revision) &&
      cmd[0].endsWith('cd rattle') &&
      evidence.includes(results.revision),
  );
  is(
    'full source build and upstream smoke test',
    cmd[1] === '(cd ../antt && rustup target add x86_64-unknown-linux-musl)\n./bootstrap.sh' &&
      cmd[2] === 'echo hello | bazel run //tests/programs/cat',
  );
  is(
    'archive, stages and recorded compiler match',
    url === compilerRelease && stages === 6 && hash === results.tools.rattle && evidence.includes(hash.split(' ')[1]),
  );
  await run("Object.defineProperty(navigator,'clipboard',{value:undefined});document.querySelector('.copy').click()");
  is('command is selectable without clipboard permissions', (await run('getSelection().toString()')) === cmd[0]);
  await click('#another');
  is('alternate expression changes the result', (await run('document.querySelector("output").value')) === '10');
  await run("const entry=document.querySelector('#expression');entry.value='2 * 3 + 5 * 4';entry.focus()");
  await key('Enter');
  is(
    'the bytecode and stack agree',
    await run(
      `document.querySelector('output').value==='26' && document.querySelector('#machine li:nth-child(3) pre').textContent.endsWith('MUL\\nADD') && document.querySelector('#machine li:last-child pre').textContent.endsWith('[26]')`,
    ),
  );
  await run("entry.value='<b>9</b>';entry.form.requestSubmit()");
  is(
    'bad input cannot leave a stale result',
    await run(
      "entry.getAttribute('aria-invalid')==='true' && document.querySelector('#machine').hidden && !!document.querySelector('#error').textContent",
    ),
  );
  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('compiler/index.html');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  is(
    'offline instructions and worked example without JS',
    await run(
      "document.querySelectorAll('.terminal pre').length===3 && document.querySelector('output').textContent==='14' && !document.querySelector('form').offsetWidth",
    ),
  );
});

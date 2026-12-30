import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from '../shared/site.mjs';
import { openChrome } from '../../scripts/chrome.mjs';
import { read } from './course.mjs';

export const openPrinter = () =>
  openChrome({
    profile: 'books-' + process.pid,
    width: 720,
    height: 960,
    args: ['--disable-background-networking', '--hide-scrollbars'],
  });

export async function render(browser, edition, cache = new Map()) {
  const { run, cdp, wait, photo } = browser;
  const file = path.join(ROOT, '.work', 'print-' + process.pid + '.html');
  const url = pathToFileURL(file).href;
  fs.writeFileSync(file, edition.html);
  try {
    await cdp('Emulation.setDeviceMetricsOverride', { width: 720, height: 960, mobile: false, deviceScaleFactor: 1 });
    await cdp('Page.navigate', { url });
    for (let i = 0; ; i++) {
      if (i > 400) throw Error('Timed out loading the book');
      if (
        await run(
          `location.href===${JSON.stringify(url)} && document.readyState==='complete' && document.title===${JSON.stringify(edition.title)}`,
        )
      )
        break;
      await wait(50);
    }
    const result = await run(read(new URL('render.js', import.meta.url)));
    const images = {};
    for (const { file, clip } of result.art) {
      if (!cache.has(file)) {
        const png = await photo({ clip, captureBeyondViewport: true });
        if (png.readUInt32BE(16) !== clip.width * 2 || png.readUInt32BE(20) !== clip.height * 2)
          throw Error('Incorrect illustration dimensions ' + file);
        if (file !== 'cover.png') cache.set(file, png);
        images[file] = png;
      } else images[file] = cache.get(file);
    }
    const pdf = Buffer.from(
      (
        await cdp('Page.printToPDF', {
          preferCSSPageSize: true,
          printBackground: true,
          marginTop: 0,
          marginRight: 0,
          marginBottom: 0,
          marginLeft: 0,
          generateDocumentOutline: true,
          generateTaggedPDF: true,
        })
      ).data,
      'base64',
    );
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== result.pages) throw Error(`Expected ${result.pages} printed pages, found ${pages}`);
    if (pdf.includes('file:///') || pdf.includes('C:/Users/')) throw Error('A link points to a local file');
    return { ...result, images, pdf };
  } finally {
    fs.unlinkSync(file);
  }
}

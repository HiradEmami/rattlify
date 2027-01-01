// Private handoff. Export the exact EPUB artwork for use as store thumbnails.
import fs from 'node:fs';
import path from 'node:path';
import { unzipSync } from 'fflate';
import { xml } from './book.mjs';

export function writeShelf(output, records) {
  const file = path.join(output, 'link-report.json');
  const report = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  function status(r) {
    const check = report?.results[r.lang];
    if (check?.source !== r.source) return '<span class="hold">Check course links before release</span>';
    return check.live
      ? '<span class="ready">Course links live</span>'
      : '<span class="hold">Hold · course links unavailable</span>';
  }
  fs.mkdirSync(path.join(output, 'covers'), { recursive: true });
  function panel(r, tier) {
    const edition = r[tier];
    const files = Object.keys(edition.files);
    const ebook = files.find((f) => f.endsWith('.epub'));
    const cover = 'covers/' + ebook.replace('.epub', '.png');
    const png = unzipSync(fs.readFileSync(path.join(output, tier, r.lang, ebook)), {
      filter: (entry) => entry.name === 'EPUB/cover.png',
    });
    fs.writeFileSync(path.join(output, cover), png['EPUB/cover.png']);
    const link = (ext) => tier + '/' + r.lang + '/' + files.find((f) => f.endsWith('.' + ext));
    const sample = tier === 'free';
    const title = sample ? 'Chapter 1' : 'Full edition';
    return `<section class="${tier}"><a href="${link('pdf')}"><img loading="lazy" src="${cover}" width="132" height="176" alt="${xml(edition.title)}"></a>
 <div><small>${sample ? 'Free preview' : 'Paid bundle'}</small><h3>${title}</h3>
 <p>${edition.lessons} lessons · ${edition.pages} pages</p>
 <a class="zip" href="${link('zip')}" download>${sample ? 'Preview ZIP' : 'Full ZIP'}</a>
 <aside><a href="${link('pdf')}">PDF</a><a href="${link('epub')}">EPUB</a><a href="${cover}" download>Cover</a></aside></div></section>`;
  }
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Rattlify Books · Private proofs</title><style>
 *{box-sizing:border-box}body{max-width:980px;margin:auto;padding:2rem 1rem 5rem;background:#fff9ed;color:#301338;font:16px/1.45 system-ui}
 small{color:#982055;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;font-weight:800}
 h1,h2,h3,p{margin:0}h1{font-size:clamp(36px,6vw,65px);letter-spacing:-.055em;line-height:1;margin:16px 0}
 h2{margin-bottom:12px}h3{font-size:1.55rem;letter-spacing:-.04em}
 a{font-size:.875rem;font-weight:700;color:#732142;text-underline-offset:3px}
 header{margin-bottom:24px}nav{display:flex;gap:7px;flex-wrap:wrap;margin:25px 0}
 nav a,.zip{padding:7px 12px;border-radius:22px;text-decoration:none}
 nav a{background:#ffebc4}nav a:hover,.zip:hover{background:#301338;color:white}
 article{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .edition{padding-block:20px;border-top:1px solid #e3c9b9;scroll-margin-top:12px}
 section{display:flex;gap:clamp(13px,2vw,24px);align-items:center;padding:clamp(12px,2vw,24px);border:1px solid #ecd7d0;border-radius:22px;background:#fffcfa}
 section p{color:#644d5d;font-size:.875rem}
 img{display:block;width:clamp(94px,13vw,132px);height:auto;box-shadow:0 6px 12px #391c3630;border-radius:3px 8px 8px 3px}
 .zip{display:inline-block;background:#a60e52;color:white;margin:14px 0 10px}
 .free .zip{background:#185493}.free small,.free aside a{color:#185493}
 aside{display:flex;gap:10px;flex-wrap:wrap}
 .edition>div{display:flex;align-items:baseline;justify-content:space-between}
 .hold,.ready{display:inline-block;font-size:13px;font-weight:650;vertical-align:middle;border-radius:20px;padding:4px 10px}
 .hold{color:#7b3613;background:#ffe8b6}.ready{color:#155a46;background:#cdf2df}
 .edition>div>a{white-space:nowrap}header p+p{margin-top:8px;font-size:.88rem}
 @media(max-width:740px){article{grid-template-columns:auto}}
 </style><header id="top"><small>Private proofs · ${records.length} languages</small>
 <h1>Rattlify Books</h1><p>Blue covers are free previews. Pink covers are paid editions. Keep this page private.</p>
 <p>${report ? '<a href="link-report.json">Course links checked ' + report.checked.slice(0, 10) + '</a> · ' : ''}Hold both editions until the lesson links are live.</p></header>
 <nav>${records.map((r) => `<a href="#${r.lang}" dir="auto">${xml(r.name)}</a>`).join('')}</nav>
 ${records
   .map(
     (
       r,
     ) => `<div class="edition" id="${r.lang}"><div><h2><bdi lang="${r.lang}">${xml(r.name)}</bdi> ${status(r)}</h2><a href="#top">All languages</a></div>
 <article>${panel(r, 'free')}${panel(r, 'paid')}</article></div>`,
   )
   .join('')}
 <a href="manifest.json">Edition details and SHA-256 checksums</a></html>`;
  fs.writeFileSync(path.join(output, 'index.html'), html);
}

import { readFileSync } from 'node:fs';

const record = JSON.parse(readFileSync(new URL('../../verification/results.json', import.meta.url), 'utf8'));
const revision = record.revision.slice(0, 7);
const repository = 'https://github.com/HiradEmami/rattlify';
export const report = `${repository}/blob/main/verification/REPORT.md`;
export const compilerRelease = `${repository}/releases/tag/rattle-compiler-${revision}`;

const sheet = `<svg class="compiler-sheet" viewBox="0 0 84 86" fill="none" stroke="#2b1038" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" aria-hidden="true">
<g transform="rotate(-9 40 43)">
<rect x="11" y="12" width="54" height="65" rx="8" fill="#ff962e"/>
<rect x="11" y="7" width="54" height="65" rx="8" fill="#fffdf4"/>
<path d="M29 22l-7 6 7 6m17-12 7 6-7 6m-5-15-6 18" stroke="#b21055"/>
<path d="M23 47h22m-22 10h13"/>
</g>
<circle cx="60" cy="61" r="20" fill="#12805a"/><path d="m51 61 6 6 12-13" stroke="white" stroke-width="5"/>
</svg>`;
const download = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>`;

// Keep the scope of the checks and the source of the download together on both entry pages.
export const compilerNotice = (
  text,
  guides = '',
) => `<section class="compiler" id="compiler" aria-labelledby="compiler-title">
${sheet}
<h2 id="compiler-title">${text.title}</h2>
<p>${text.scope} <a href="${report}">${text.report}</a></p>
<div class="compiler-get">
<a href="${compilerRelease}">${download}<span>${text.download}<small dir="ltr">x86-64 Linux · ${revision}</small></span></a>
<p>${text.source}</p>
</div>${guides}
</section>`;

import { portrait } from '../studio/drawing.js';
import { badgeArt } from '../shared/stickers.mjs';

export const lens = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>`;
const ra = portrait([0, 0, 1, 0, 0, 5]).replace('width="2048" height="2048"', 'width="512" height="512"');
export const scout = `<svg class="scout" viewBox="0 0 535 424" aria-hidden="true" stroke="#31143f" stroke-linejoin="round" stroke-linecap="round">
<circle cx="280" cy="277" r="215" fill="#ffeb9f" stroke="none"/>
<g fill="#fffbed" stroke="none"><path d="M56 23Q61 63 94 68Q60 73 56 113Q51 73 18 68Q53 64 56 23M442 104Q446 129 471 134Q445 139 442 165Q438 139 414 134Q437 129 442 104"/><circle cx="473" cy="99" r="8"/><circle cx="99" cy="23" r="8"/></g>
<g transform="translate(-12 0) rotate(-5 260 290)">${ra}
<path d="M346 270L423 358" stroke="white" stroke-width="62"/>
<path d="M346 270L423 358" stroke-width="48"/>
<path d="M346 270L423 358" stroke="#47dcc1" stroke-width="30"/>
<path d="M382 306L402 329" stroke="#befff2" stroke-width="8"/>
<circle cx="306" cy="232" r="78" fill="#845cd3" stroke-width="9"/>
<circle cx="306" cy="232" r="61" fill="#a5f2fc" stroke-width="7"/>
<circle cx="306" cy="232" r="48" stroke-width="6" fill="white"/>
<circle cx="299" cy="240" r="33" fill="#31143f"/>
<circle cx="290" cy="226" r="11" fill="white" stroke="none"/>
<circle cx="311" cy="250" r="6" fill="white" stroke="none"/>
<path d="M329 185Q353 199 353 220" fill="none" stroke="#fff" stroke-width="10"/>
</g></svg>`;
export const icons = (pages) =>
  Object.fromEntries(Object.keys(pages).map((page) => [page, badgeArt(page === 'start' ? 'projects' : page)]));

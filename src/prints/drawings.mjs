// The drawings on the page with the prints. (What is drawn on the prints themselves is in landscape.mjs.)
import { butte, cloud, sun, walker } from '../shared/figures.mjs';
import { oneLine, twoDecimals } from './svg.mjs';

// The round button that leads to the start page
export const HOUSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.500 11 12 4l8.500 7M6 9.500V20h12V9.500"/></svg>`;

// The canyon at the top of the page, with Ra on the right. The ground is at y = 0.
export const canyon = () =>
  twoDecimals(
    oneLine(`<svg class="scene" viewBox="-300 -150 340 160" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
    ${sun(-128, -84, 24)}
    <g class="cloud">${cloud(-262, -112, 1)}</g>
    ${butte(-250, 170, 78, 4, 'var(--far)', 'var(--mid)')}
    ${butte(-60, 200, 104, 4, 'var(--far)', 'var(--mid)')}
    ${butte(-470, 190, 60, 4, 'var(--far)', 'var(--mid)')}
    ${butte(-150, 84, 30, 4, 'var(--mid)', 'var(--near)')}
    <path d="M-3000 0H400V40H-3000z" fill="var(--near)"/>
    <g transform="translate(-30 6) scale(1.75)">${walker('ra')}</g>
  </svg>`),
  );

// The line in the sky where the prints hang, between two posts. page.css stretches it to the width that there is.
export const ROPE = oneLine(`<svg viewBox="0 0 600 250" preserveAspectRatio="none" aria-hidden="true">
  <g class="posts" stroke-linecap="round">
    <path d="M12 246V18M588 246V18" stroke="#8a5220" stroke-width="13"/>
    <path d="M15.500 246V22M591.500 246V22" stroke="#6b3b14" stroke-width="4"/>
  </g>
  <path class="rope" d="M12 38Q300 98 588 38" fill="none" stroke="#7a4a1e" stroke-width="3" vector-effect="non-scaling-stroke"/>
  <g class="posts" stroke="#ffe9b0" stroke-width="6" stroke-linecap="round">
    <path d="M4 38h16M580 38h16"/>
  </g>
</svg>`);

// A poster hangs on this
export const CORD = `<svg class="cord" viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true"><path d="M20 36 150 4 280 36" fill="none" stroke="#9a5c25" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`;

// A keyboard and a mouse for the pictures of the desk mat. The numbers are millimetres, as on the mat itself.
const KEY = { width: 17, height: 15, next: 21, nextRow: 20 };
const FIRST_KEY = { x: 326, y: 278 };
const key = (x, y, width = KEY.width) => `<rect x="${x}" y="${y}" width="${width}" height="${KEY.height}" rx="3"/>`;
const keys = (x, y, count) => Array.from({ length: count }, (_, i) => key(x + i * KEY.next, y)).join('');

function keyboardKeys() {
  const rows = [0, 1, 2, 3].map((row) => keys(FIRST_KEY.x, FIRST_KEY.y + row * KEY.nextRow, 17));
  const lastRow = FIRST_KEY.y + 4 * KEY.nextRow;
  const spaceBar = key(389, lastRow, 143);
  return [...rows, keys(FIRST_KEY.x, lastRow, 3), spaceBar, key(536, lastRow), keys(561, lastRow, 5)].join('');
}

export const KEYBOARD = oneLine(`<svg class="things" viewBox="0 0 900 400" aria-hidden="true">
  <rect x="318" y="274" width="372" height="112" rx="10" fill="#2b1038"/>
  <rect x="318" y="270" width="372" height="110" rx="10" fill="#4a2a5c"/>
  <g fill="#f3e9f7">${keyboardKeys()}</g>
  <rect x="757" y="276" width="62" height="104" rx="30" fill="#2b1038"/>
  <rect x="757" y="272" width="62" height="104" rx="30" fill="#f3e9f7"/>
  <path d="M788 273v36M757 318q31-12 62 0" stroke="#b9a3c6" stroke-width="3" fill="none"/>
  <rect x="783" y="286" width="10" height="20" rx="5" fill="#c4145f"/>
</svg>`);

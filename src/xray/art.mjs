import { HAT, SKIN, butte, cloud } from '../shared/canyon.mjs';

const paths = {
  back: 'M20 12H4m7-7-7 7 7 7',
  next: 'M4 12h16m-7-7 7 7-7 7',
  link: 'M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7L11 5M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l2-2',
  moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  reset: 'M4 5v6h6M5 10a8 8 0 1 1 1 7',
  play: 'M6 4v16l13-8z',
  pause: 'M7 4v16M17 4v16',
  check: 'm4 12 5 5L20 6',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  sliders: 'M3 6h10m5 0h3M3 17h3m5 0h10M13 3v6h5V3zM6 14v6h5v-6z',
  code: 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18',
  map: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  down: 'm6 9 6 6 6-6',
};
export const icon = (key) =>
  `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"${key === 'play' ? ' fill="currentColor"' : ''}/></svg>`;

const tokens = {
  bonus:
    '<circle cx="15" cy="15" r="13" fill="#ffb02e"/><circle cx="15" cy="15" r="9" stroke="#fff1ab" fill="#ffd74c"/><path d="M10 15h10m-5-5v10" stroke-width="3"/>',
  order: '<path d="M4 4h22v24l-5-3-6 3-6-3-5 3z" fill="#fff5c7"/><path d="M9 10h12M9 15h6m2 5 3 2 6-7" fill="none"/>',
  average:
    '<circle cx="15" cy="15" r="12" fill="#7ee5d5"/><path d="M15 3a12 12 0 0 1 12 12H15Z" fill="#ff8daf"/><path d="M15 15v12"/>',
};
export const token = (name) =>
  `<svg viewBox="0 0 30 30" width="28" height="28" stroke="#33183e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${tokens[name]}</svg>`;

// Ra is facing left, inspecting the two input values through a magnifying glass.
export const ra = `<g transform="translate(0 0) scale(-1 1)" stroke-linecap="round">
<path d="M-12-15 Q-26-13-25-31" fill="none" stroke="#98124c" stroke-width="7"/>
<g fill="#ffd576" stroke="#99541e" stroke-width="1.25" transform="rotate(-13 -25 -30)">
<rect x="-29" y="-44" width="7" height="8" rx="4"/><rect x="-30" y="-38" width="9" height="8" rx="4"/><rect x="-31" y="-32" width="11" height="8" rx="4"/></g>
<path d="M-7-13v10h3M7-13v10h3" stroke="#9e104c" stroke-width="6" fill="none"/>
<path d="${SKIN}" fill="#d81965"/><path d="M-13-29q0-5 5-9" stroke="#ff78a2" stroke-width="3" fill="none"/>
<circle cx="3" cy="-31" r="6" fill="white"/><circle cx="14" cy="-31" r="5" fill="white"/>
<circle cx="5" cy="-31" r="2.7" fill="#281132"/><circle cx="15" cy="-31" r="2.5" fill="#281132"/>
<path d="M4-21q4 5 8 0" fill="none" stroke="#330831" stroke-width="2.5"/>
${HAT.ra}
<path d="M11-9 24-23" stroke="#301039" stroke-width="8"/><path d="M11-9 24-23" stroke="#ffa436" stroke-width="4"/>
<circle cx="30" cy="-32" r="14" fill="#713854" stroke="#32113b" stroke-width="2.5"/>
<circle cx="30" cy="-32" r="11" fill="#94efed" stroke="#ffe0a2" stroke-width="1.5"/>
<path d="M24-34q2-6 8-5m1 12 3-3" stroke="white" fill="none" stroke-width="2.5"/>
<path d="M-5-20q7 8 17 5" fill="none" stroke="#fb5891" stroke-width="6"/>
</g>`;

const cactus = (x, y, s, color) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-linecap="round"><path stroke-width="10" d="M0 0v-52"/><path stroke-width="7" d="M0-17q-16 0-16-11v-7M1-30q14 0 14-10v-6"/></g>`;
export const landscape =
  () => `<svg class="scene" viewBox="0 0 200 200" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
<circle cx="364" cy="111" r="95" fill="#ffbc46" opacity=".28"/><circle cx="364" cy="111" r="78" fill="#ffbe30"/>
<g opacity=".82">${cloud(177, 70, 0.85)}${cloud(465, 42, 0.61)}${cloud(403, 94, 0.85)}</g>
${butte(92, 146, 61, 169, '#ffb07a', '#f48768')}${butte(186, 65, 41, 169, '#ffab79', '#ed7c69')}
${butte(474, 147, 90, 174, '#ed9065', '#cc6173')}${butte(427, 85, 57, 177, '#ef9465', '#cc6173')}
<path d="M0 200Q60 139 163 156T402 150T640 131V200Z" fill="#ef855b"/>
${cactus(137, 181, 0.74, '#b84c60')}${cactus(486, 158, 0.68, '#b84c60')}
<path d="M45 200Q170 153 261 153T460 164T640 124V200Z" fill="#bd4964"/>
<path d="M91 200Q227 139 408 163T640 138 Q700 112 800 144 T1200 168 L4900 170 V200Z" fill="#81395b"/>
${cactus(555, 179, 1.3, '#81395b')}
<path d="M193 200Q214 177 233 177L259 150H413L449 185 523 200" fill="#582248"/>
<path d="M233 182L259 150H413L394 164H305L287 174H270L264 182Z" fill="#ffac59"/>
<path d="M322 178h44m-27 9h52M229 193h34" stroke="#9f465c" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="343" cy="151" rx="52" ry="5" fill="#8a3c4b"/>
<g transform="translate(345 150) scale(2.27)">${ra}</g>
<path d="m229 68-14-6m12 23-19 2m25 14-10 10" stroke="#8e304e" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="m427 50 4 11 11 4-11 4-4 11-4-11-11-4 11-4zM199 111l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff3bc"/>
</svg>`;

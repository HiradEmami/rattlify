import { SKIN, HAT, cloud, butte } from '../shared/canyon.mjs';
import { icon as basic } from '../xray/art.mjs';

const paths = {
  copy: 'M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM4 16H3V5q0-2 2-2h10v2',
  download: 'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .4-1 2m0 3v.1',
  dice: 'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM8 8v.3m4 3.5v.3m4 3.5v.3',
  alert: 'M12 8v5m0 3.5v.2M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20',
  skip: 'M5 12h14',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  close: 'm6 6 12 12M6 18 18 6',
  flask: 'M8 3h8m-7 0v7l-6 9q-.6 2 2 2h14q2.6 0 2-2l-6-9V3M7 14q3-1 5 0t5 0',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return basic(name);
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="21" height="21" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

// Ra tries a new mixture. Shoulder, glasses, fingers and glassware share the same local coordinates.
const chemist = `<g transform="translate(309 151) scale(-2.15 2.15)" stroke-linecap="round" stroke-linejoin="round">
<path d="M-14-14Q-31-9-28-28" fill="none" stroke="#ad194f" stroke-width="7"/>
<g fill="#ffca55" stroke="#985032" stroke-width="1.2" transform="rotate(-16 -28 -33)">
<rect x="-32" y="-44" width="7" height="9" rx="4"/><rect x="-33" y="-39" width="9" height="8" rx="4"/><rect x="-34" y="-33" width="11" height="8" rx="4"/></g>
<path d="M-7-13v10h3M7-13v10h3" stroke="#a1194e" stroke-width="6" fill="none"/>
<path d="${SKIN}" fill="#db135b"/>
<path d="M-15-21v-9" stroke="#ff78a2" stroke-width="3"/>
<path d="M-16-16Q1-12 16-16l3 9h-38Z" fill="#fffff8" stroke="#3b2856" stroke-width="1.1"/>
<path d="m-5-15 5 6 5-6" fill="#14a88b"/>
<path d="M2-20q4 5 8 0" fill="none" stroke="#3a113b" stroke-width="2.3"/>
<path d="M-17-31h20" stroke="#32113b" stroke-width="4"/>
<rect x="-9" y="-40" width="31" height="16" rx="7" fill="#82e6df" stroke="#33133e" stroke-width="2.4"/>
${[-1, 13].map((x) => `<circle cx="${x + 1}" cy="-32" r="6" fill="white"/><circle cx="${x + 3}" cy="-31" r="3" fill="#351432"/><path d="M${x - 4}-34l3-3" stroke="#fff" stroke-width="2"/>`).join('')}
${HAT.ra}
<path d="M-10-19Q-1-11 13-15M14-18Q22-12 26-21" fill="none" stroke="#fa4f88" stroke-width="6"/>
<g transform="translate(32 -34) rotate(10)" stroke="#32143c" stroke-width="2">
<path d="M-5 0h10v11l10 17q2 5-3 5h-24q-5 0-3-5l10-17Z" fill="#eafffb"/>
<path d="M-7 16Q-2 13 1 16T7 16L14 28Q15 31 12 31H-12Q-15 31-13 28Z" fill="#00b797" stroke="none"/>
<rect x="-7" y="-3" width="14" height="5" rx="2" fill="#abfff2"/>
<path d="M7 21l3 6M3 9V5" stroke="white" stroke-width="2.5"/>
<g fill="#caff70" stroke="none"><circle cx="-4" cy="21" r="2"/><circle cx="2" cy="26" r="1.5"/><circle cx="-7" cy="28" r="1.2"/></g>
</g>
<path d="M13-15l6-1" stroke="#fb6390" stroke-width="7"/>
</g>`;

export const scene = `<svg class="scene" viewBox="0 0 200 200" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
<circle cx="291" cy="100" r="98" fill="#ffcf4e" opacity=".27"/><circle cx="291" cy="100" r="81" fill="#ffd45c"/>
<g opacity=".85">${cloud(135, 85, 0.76)}${cloud(389, 68, 0.59)}${cloud(490, 39, 0.63)}</g>
${butte(54, 100, 44, 190, '#95dabb', '#72c9ac')}${butte(133, 75, 66, 182, '#99dcbc', '#64c7b1')}
${butte(412, 70, 80, 183, '#6ac9af', '#32b2a1')}${butte(488, 148, 112, 197, '#6ac9af', '#26a395')}
<path d="M0 200Q54 123 161 149T370 152T633 155T985 151L3000 180V200" fill="#41b49d"/>
<path d="M13 200Q93 145 171 170T378 164T575 144T865 174L3000 165V200" fill="#267f80"/>
<path d="M119 193l65-19 33-24h172l14 15 37 8 19 30Z" fill="#286369"/>
<path d="M189 171l28-21h171l-26 13H256l-15 8Z" fill="#ffac4f"/>
<ellipse cx="309" cy="152" rx="62" ry="5" fill="#9e5941"/>
${chemist}
<g stroke="#15776e" stroke-width="3" fill="#64f8b9">
<circle class="bubble" cx="239" cy="60" r="6"/><circle class="bubble" cx="223" cy="40" r="9"/><circle class="bubble" cx="245" cy="24" r="4"/></g>
<path d="m188 65 4 13 13 4-13 4-4 13-4-13-13-4 13-4zm188-22 3 10 10 3-10 3-3 10-3-10-10-3 10-3z" fill="#fffcce"/>
<g stroke="#237271" stroke-linecap="round" fill="none"><path d="M116 167v-41m389 33v-53" stroke-width="10"/><path d="M116 144q14 0 14-9v-3m-14 21q-12 0-12-9v-5m401-2q14 0 14-11v-4m-14 4q-14 0-14-10v-4" stroke-width="7"/></g>
</svg>`;
export const bulb = `<svg width="40" height="44" viewBox="0 0 40 44" aria-hidden="true" fill="none" stroke="#40203c" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4"><path d="M14 32c0-6-7-6-7-15a13 13 0 0 1 26 0c0 9-7 9-7 15z" fill="#ffd248"/><path d="M14 32h12v6l-4 3h-4l-4-3z" fill="#a59ade"/><path d="m16 20 4 4 4-4m-4 4v7M14 36h12"/><path d="M13 16q0-5 6-6" stroke="white" stroke-width="3"/></svg>`;

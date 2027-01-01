import { HAT, SKIN, cloud, butte } from '../shared/canyon.mjs';
import { icon as basic } from '../playground/art.mjs';
const paths = {
  practice: 'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 5-5m0 0V4l4-3v4h3l-4 3z',
  heart: 'M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6Z',
  star: 'm12 2 3 6.4 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1z',
  bolt: 'M14 2 3 14h7l-1 8 12-13h-8z',
  trophy: 'M6 3h12v5c0 11-12 11-12 0Zm6 13v5m-5 0h10M6 5H2q0 7 5 7m11-7h4q0 7-5 7',
  clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18m0 4v5l4 2',
  eye: 'M2 12Q12-4 22 12 12 28 2 12Zm7 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return basic(name);
  const fill = { heart: '#ff6791', star: '#ffcb43', bolt: '#ffce39' }[name] ?? 'none';
  return `<svg class="${name}" viewBox="0 0 24 24" width="22" height="22" fill="${fill}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
const twin = (
  mutant,
) => `<g transform="translate(${mutant ? 400 : 215} 151) scale(${mutant ? -2.02 : 2.02} 2.02)" stroke-linecap="round" stroke-linejoin="round">
<path d="M-13-15Q-27-10-28-29" fill="none" stroke="${mutant ? '#4c268d' : '#aa144a'}" stroke-width="7"/>
<g fill="${mutant ? '#97fa78' : '#ffce61'}" stroke="${mutant ? '#492885' : '#944729'}" stroke-width="1.3" transform="rotate(-17 -28 -32)">
<rect x="-32" y="-44" width="7" height="8" rx="4"/><rect x="-33" y="-39" width="9" height="8" rx="4"/><rect x="-34" y="-33" width="11" height="8" rx="4"/></g>
<path d="M-8-13v10h3M7-13v10h3" stroke="${mutant ? '#44218b' : '#9e1249'}" stroke-width="6" fill="none"/>
<path d="${SKIN}" fill="${mutant ? '#7b48db' : '#e02266'}"/>
<path d="M-13-30q0-5 4-9" stroke="${mutant ? '#ab90ff' : '#ff86ab'}" fill="none" stroke-width="3"/>
<path d="M-10-18Q-1-11 5-16M14-15q9 1 10-9" fill="none" stroke="${mutant ? '#ac80ff' : '#ff548e'}" stroke-width="6"/>
${
  mutant
    ? `<path d="M-10-42Q-22-58-8-55M8-41 Q16-59 21-55" stroke="#57328b" fill="none" stroke-width="3.5"/>
<circle cx="-11" cy="-55" r="4" fill="#b6ff79" stroke="#46297d" stroke-width="2"/><circle cx="20" cy="-55" r="4" fill="#b6ff79" stroke="#46297d" stroke-width="2"/>
<path d="M-6-34Q7-42 19-33C20-22-4-21-6-34" fill="#bbff8d"/>
<circle cx="9" cy="-31" r="5.4" fill="#311345"/><circle cx="11" cy="-33" r="1.8" fill="#fff"/>
<path d="M0-21q7 6 13 0" fill="#2c1440" stroke="#2c1440" stroke-width="2"/>
<path d="m8-21 1 4 3-4" fill="white"/>`
    : `<circle cx="2" cy="-32" r="6" fill="white"/><circle cx="14" cy="-32" r="5.5" fill="white"/>
<circle cx="4" cy="-32" r="3" fill="#321534"/><circle cx="16" cy="-32" r="2.8" fill="#321534"/>
<path d="M3-21q4 5 9-1" fill="none" stroke="#391034" stroke-width="2.7"/>${HAT.ra}`
}
</g>`;
export const scene = `<svg class="scene" viewBox="0 0 200 200" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
<circle cx="304" cy="114" r="106" fill="#fff0a8" opacity=".6"/><circle cx="304" cy="114" r="92" fill="#ffd561"/>
<g opacity=".79">${cloud(123, 79, 0.78)}${cloud(473, 64, 0.68)}${cloud(567, 42, 0.49)}</g>
${butte(54, 85, 54, 184, '#da9bcc', '#b180c6')}${butte(102, 56, 35, 177, '#c67ac2', '#a068b9')}
${butte(496, 93, 76, 184, '#a573c7', '#8559b7')}${butte(571, 133, 98, 187, '#956bc4', '#734ba2')}
<path d="M0 200Q68 127 202 156T406 138T610 151T880 153L3200 160V200" fill="#9360b2"/>
<path d="M30 200Q96 156 187 165L422 169Q495 121 601 161T834 145L3200 177V200" fill="#613983"/>
<path d="M95 200l58-51h116l25 27 33-27h130l65 51" fill="#4a285e"/>
<path d="M137 165l16-16h116l-25 16Zm177 0 13-16h130l21 16Z" fill="#ffae66"/>
<ellipse cx="215" cy="152" rx="46" ry="5" fill="#ad5267"/><ellipse cx="400" cy="152" rx="46" ry="5" fill="#ad5267"/>
${twin(false)}${twin(true)}
<path d="m322 26-44 66h25l-15 51 49-72h-26z" fill="#fffcbe" stroke="#703661" stroke-width="5" stroke-linejoin="round"/>
<g fill="#fffada"><path d="m125 45 4 12 12 4-12 4-4 12-4-12-12-4 12-4Zm353 52 4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/></g>
<g fill="#8d41b4"><rect x="474" y="46" width="14" height="14" rx="3"/><rect x="491" y="30" width="10" height="10" rx="2"/><rect x="495" y="66" width="9" height="9" rx="2"/></g>
<path d="M105 170v-38m0 24q-12 0-12-13m12 4q10 0 10-12m436 23v-49m0 21q-12 0-12-12m12 27q15 0 15-16" stroke="#603778" stroke-width="8" fill="none" stroke-linecap="round"/>
</svg>`;

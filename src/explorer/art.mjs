import { HAT, SKIN } from '../shared/canyon.mjs';
import { icon as labIcon } from '../playground/art.mjs';

const paths = {
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6',
  external: 'M14 3h7v7m0-7L10 14M10 5H4v15h15v-6',
  archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
  terminal: 'm4 6 6 6-6 6m8 0h8',
  refusal: 'M7 3h10l4 4v10l-4 4H7l-4-4V7zM8 12h8',
  proof: 'M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5Q8 5 12 2ZM8 12l3 3 5-6',
  run: 'M5 3l15 9-15 9z',
  upstream: 'M3 20h18v-5M3 15v5M12 15V3m-6 6 6-6 6 6',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return labIcon(name);
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

// Ra reading a build record at the archive desk.
const book = (x, y, colour, angle) => `<g transform="translate(${x} ${y}) rotate(${angle})">
<path d="M92 0H10a10 10 0 0 0 0 20h82" fill="#ffefbe" stroke="${colour}" stroke-width="5"/>
<path d="M9 0h17v20H9a10 10 0 0 1 0-20" fill="${colour}"/>
<path d="M17 3v14" stroke="#ffe88d" stroke-width="4"/><path d="M81 8H56m28 5H71" stroke="#d98955" stroke-width="2"/>
</g>`;
const star = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="#fffdf5" d="M0-15Q3-2 15 0 2 2 0 15-2 2-15 0-2-2 0-15"/>`;
export const scene = `<svg class="scene" viewBox="0 0 470 192" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
<circle cx="266" cy="111" r="103" fill="#ffda59" opacity=".52"/>
<circle cx="266" cy="111" r="87" fill="#ffcc50"/>
${star(154, 22, 0.84)}${star(389, 49, 1.18)}${star(64, 78, 0.78)}${star(347, 16, 0.53)}
<g transform="translate(280 184) scale(-2.78 2.78)">
<path d="M-12-17Q-24-11-25-20" stroke="#ab174b" stroke-width="8"/>
<path d="${SKIN}" fill="#db1d61"/>
<path d="M-10-17Q-14-20-14-26" stroke="#ff6193" stroke-width="3"/>
<path d="M-14-13Q0-8 12-14L14-6H-16Z" fill="#006c74"/>
<path d="M-5-14L1-10L8-14L9-8L2-10L-5-8Z" fill="#ffb135"/>
${HAT.ra}
<g stroke="#3a143b" fill="white" stroke-width="1.25"><circle cy="-31" cx="1" r="6.9"/><circle cy="-31" cx="14" r="6.3"/></g>
<g fill="#321735"><circle cx="3" cy="-29" r="3.1"/><circle cx="16" cy="-29" r="2.9"/></g>
<path d="M2-21Q6-15 11-21" stroke="#331537" stroke-width="2.1"/>
</g>
<g transform="translate(103 47) rotate(-12 57 57)" stroke-width="4">
<path d="M-9 116V10Q-9 2-1 2h30l8 9h65q6 0 6 6v99Z" fill="#d56333" stroke="#804040"/>
<rect width="99" height="122" x="2" y="12" rx="8" fill="#fff9de" stroke="#743452"/>
<path d="M16 29h49M16 93h68M16 106h37" stroke="#bd6c69" stroke-width="6"/>
<path d="M19 48H40M19 62h11M19 76h22" stroke="#58325d" stroke-width="5"/>
</g>
<g stroke="#372040"><path d="m193 129 25 27" stroke-width="15"/>
<path d="m193 129 25 27" stroke="#ab4b4d" stroke-width="7"/>
<circle cx="169" cy="101" r="36" fill="#c2fbf2" stroke-width="6"/>
<circle cx="169" cy="101" r="31" stroke="#51c5ba" stroke-width="3"/>
<path d="M150 91q4-7 12-9" stroke="#fff" stroke-width="6"/>
<path d="m154 102 10 10 19-21" stroke="#087e6b" stroke-width="8"/></g>
<path d="M213 150q8-11 13-3M217 155q9-10 14-2" stroke="#eb3166" stroke-width="9"/>
${book(328, 140, '#178b8f', 0)}${book(320, 115, '#643465', 1)}${book(318, 97, '#ef7641', -5)}
<path d="M30 162h412l19 33H10z" fill="#bf5452"/>
<rect x="17" y="161" width="439" height="12" rx="6" fill="#ffb860"/>
<path d="M32 165h128M406 165h37" stroke="#ffe29a" stroke-width="3"/>
<path d="M224 159q4-19 18-11m-6 11q4-19 18-11" stroke="#ff6393" stroke-width="11"/>
${star(110, 44, 0.78)}${star(436, 95, 0.58)}</svg>`;

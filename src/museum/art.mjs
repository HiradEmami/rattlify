import { HAT, SKIN } from '../shared/canyon.mjs';
import { icon as labIcon } from '../playground/art.mjs';

const paths = {
  museum: 'M2 8l10-6 10 6H2Zm1 13h18M6 11v7m6-7v7m6-7v7',
  ticket: 'M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4V5ZM15 5v2m0 4v2m0 4v2',
  tools: 'M13 8a6 6 0 0 1 7-6l-4 4 2 2 4-4a6 6 0 0 1-7 7L6 21a2 2 0 0 1-3-3l10-9Z',
  launch: 'M14 3h7v7m0-7L10 14M10 5H4v15h15v-6',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  print: 'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v8H6zM17 11h1',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return labIcon(name);
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const glyphs = {
  ariane:
    '<path d="M12 2C6 7 8 12 8 16h8c0-4 2-9-4-14ZM8 10l-4 5v4l4-3m8-6 4 5v4l-4-3m-6 3 2 3 2-3"/><circle cx="12" cy="10" r="1"/>',
  mars: '<path d="m9 8 7 7-4 4-7-7zM7 9 2 4l3-3 5 5M14 18l5 5 3-3-5-5M4 18q-1 3 2 2M14 5q5-2 5 5M15 1q8 0 8 8"/>',
  azure: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4M7 15l3 3 6-5"/>',
  s3: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.2M7 17.5h.2M13 6.5h4m-4 11h4"/>',
};
export const glyph = (id) =>
  `<svg width="29" height="29" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" fill="none" aria-hidden="true">${glyphs[id]}</svg>`;
const sparkle = (x, y, s = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12" fill="#fff5b4"/>`;
const column = (x) =>
  `<g transform="translate(${x} 0)"><rect x="-14" y="55" width="28" height="106" fill="#f3a965"/><path d="M-9 68v83m9-83v83m9-83v83" stroke="#ffd99b" stroke-width="5"/><path d="M-21 51h42v9h-42zM-17 60h34v6h-34zM-17 148h34v5h-34z" fill="#ffe5ae"/></g>`;
const stand = (x) =>
  `<g transform="translate(${x} 0)"><path d="M0 123v35" stroke="#b65c39" stroke-width="7"/><path d="M-11 158h22" stroke="#ffb747" stroke-width="6"/><circle cy="121" r="8" fill="#fdaa3f"/><circle cx="-2" cy="118" r="3" fill="#fff297"/></g>`;
export const scene = `<svg class="scene" viewBox="0 0 540 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<path fill="#f7ad70" d="M30 190V86h470v104"/>
<path fill="#d77866" d="M118 180V45h260v135"/>
<path fill="#7c3961" d="M171 164V87a83 63 0 0 1 166 0v77"/>
<path d="M44 145V86m39 59V86m340 59V86m39 59V86" stroke="#ffe0a2" stroke-width="14"/>
<path fill="#ffdf92" d="M15 78h487v12H15z"/>
${[128, 174, 344, 390].map(column).join('')}
<path d="M88 51 259 0l171 51v5H88z" fill="#f49b4e"/><path d="M97 50 259 5l162 45z" fill="#ffe6aa"/>
<path d="M153 43 259 15l106 28" fill="#d5834d"/>
<path d="M253 23h12l-2 6 7 4-6 4 1 5-6-3-6 3 1-5-6-4 7-4" fill="#fff3ac"/>
<path fill="#ae5457" d="M71 151h379v35H71z"/><path d="M92 154h337M57 166h418" stroke="#ffdb8d" stroke-width="7"/>
<g stroke-linecap="round" stroke-linejoin="round">
<rect x="217" y="128" width="88" height="28" fill="#f4ab5c"/><path stroke="#ffe395" stroke-width="9" d="M214 130h95"/>
<path d="M224 124V98a37 37 0 0 1 74 0v26z" fill="#a2ecec" fill-opacity=".29" stroke="#fff6c1" stroke-width="3"/>
<path d="M232 104v-8q0-12 10-19" fill="none" stroke="white" opacity=".8" stroke-width="4"/>
<g transform="translate(261 98)" fill="none" stroke="#ffba36" stroke-width="4">
<path d="m-4-11-6-9m14 9 6-9M-9-4l-10-6M-9 3h-11M-9 10l-8 6M9-4l10-6M9 3h11M9 10l8 6"/><circle cy="-9" r="6" fill="#ffb92a"/><ellipse cy="5" rx="12" ry="13" fill="#ffdd4f"/><path d="M0-7v23" stroke="#ce7110" stroke-width="2.5"/><circle fill="#fff" cx="-5" cy="0" r="3" stroke="none"/></g>
<path d="M81 122q32 40 65 0m47 0q68 45 136 0m44 0q42 44 84 0" fill="none" stroke="#c82963" stroke-width="7"/>
${[81, 146, 193, 329, 373, 457].map(stand).join('')}
<g transform="translate(363 155) scale(-1.85 1.85)">
<path d="M-8-13v10h3M7-13v10h3" stroke="#891b46" stroke-width="6" fill="none"/>
<path d="M-14-12q-10 3-12-9M12-15q9 9 18-6" fill="none" stroke="#b21d55" stroke-width="7"/>
<path d="M29-20 41-36" stroke="#452447" stroke-width="2"/>
<path d="${SKIN}" fill="#e0276c"/><path d="M-10-18Q-1-11 5-16" fill="none" stroke="#ff65a4" stroke-width="6"/>
<g fill="white" stroke="#51224b" stroke-width="1.6"><circle cx="2" cy="-31" r="6"/><circle cx="14" cy="-31" r="6"/></g><circle cx="4" cy="-30" r="3" fill="#32173e"/><circle cx="16" cy="-30" r="3" fill="#32173e"/>
<path d="M3-21q4 5 8 0" fill="none" stroke="#32173e" stroke-width="2.4"/><path d="m-6-16 7 3 6-3v7l-6-3-7 3Z" fill="#ffdc58"/>
${HAT.ra}</g></g>${sparkle(206, 89, 0.85)}${sparkle(305, 71, 0.65)}${sparkle(445, 52, 1.05)}${sparkle(77, 42, 1.3)}</svg>`;

// Illustrated plates, all framed at the same aspect ratio.
const sky = (id, a, b) =>
  `<defs><linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="480" height="222" fill="url(#${id}-sky)"/>`;
const stars =
  Array.from(
    { length: 59 },
    (_, i) =>
      `<circle cx="${(i * 143 + 17) % 479}" cy="${(i * i * 31 + 23) % 187}" r="${i % 4 === 0 ? 1.6 : 0.85}" fill="#fff9df" opacity="${i % 2 ? 0.6 : 0.95}"/>`,
  ).join('') +
  sparkle(115, 89, 0.72) +
  sparkle(379, 36, 0.59) +
  sparkle(413, 87, 0.9) +
  sparkle(64, 57, 0.49);
const boost = (x) =>
  `<g transform="translate(${x} 12)"><path d="M-9 44v-94l9-15 9 15v94" fill="#fff9dc"/><path d="M3-58v101h6v-93" fill="#bba9d5"/><path d="M-9-33H9M-9 36H9" stroke="#674574" stroke-width="4"/><path d="M-5 44h10l4 14H-9z" fill="#462651"/><path d="M-10 57h20l-4 64-7 12-6-13z" fill="#ffb238"/><path d="M-7 57H7L0 110Z" fill="#fff8a0"/></g>`;
const puffs = (y, fill) =>
  `<g fill="${fill}" transform="translate(0 ${y})">${[0, 44, 80, 124, 165, 204, 258, 303, 351, 398, 436, 478].map((x, i) => `<circle cx="${x}" cy="${15 + Math.sin(i * 1.6) * 11}" r="${i % 3 === 0 ? 46 : 32}"/>`).join('')}</g>`;
const ariane = `${sky('ariane', '#2c215b', '#d34f89')}${stars}
<circle cx="255" cy="142" r="118" fill="#ff9262" opacity=".25"/><circle cx="255" cy="142" r="98" fill="#ffab61"/><path d="M164 109h182l6 15H158Zm-7 29h196v7H157Zm2 19h192v5H159z" fill="#ff8864"/>
<g stroke="#f8a6c1" stroke-width="2.5" stroke-linecap="round"><path d="m329 91 46-45m-255 91 39-39M34 128l22-22M321 56l21-21"/></g>
<path d="M0 123q43 8 79 46l49-33 63 55 142-5 84-56 68 18v83H0" fill="#733d88"/>
<path d="M0 166l66-9 108 52 149-31 93 1 77-37v95H0" fill="#472a6a"/>
${puffs(209, '#ec82a0')}
<g transform="translate(249 99) rotate(33)">
<path d="M-27 53 24 52 66 221H-63Z" fill="#ff8c35"/><path d="M-12 44 14 44 34 217H-42Z" fill="#ffdf53"/><path d="M-9 46H8L0 197Z" fill="#fff5c3"/>
<path d="M-21 45v-97q3-24 21-43 18 19 21 43v97Z" fill="#fff5d5"/>
<path d="M0-95q18 20 21 43v98H6Q16-57 0-95" fill="#d0bade"/>
<path d="M-21-46h42v8h-42zM-21 13h42v25h-42z" fill="#ef6753"/>
<path d="M-20 41h40l-6 10h-28z" fill="#583369"/>
<path d="m-11-6 11-21 11 21-11-5z" fill="#544094"/>
<path d="M-9 51H9l6 10h-30z" fill="#341d50"/>
${boost(-29)}${boost(29)}
</g>
${puffs(224, '#ffb37c')}<g fill="#ffdc98"><circle cx="86" cy="196" r="23"/><circle cx="124" cy="214" r="37"/><circle cx="177" cy="204" r="32"/><circle cx="213" cy="219" r="24"/></g>
${puffs(244, '#fff2bf')}`;
const panel = (x) =>
  `<g transform="translate(${x} -21)" stroke="#82dcf0" stroke-width="2"><rect width="105" height="44" rx="3" fill="#3764b9"/><path d="M21 0v44M42 0v44M63 0v44M84 0v44M0 22h105"/><path d="M53 22h52v22H53Z" fill="#7688f1" opacity=".42"/></g>`;
const mars = `${sky('mars', '#171744', '#663582')}${stars}
<circle cx="404" cy="237" r="188" fill="#e05a62" opacity=".3"/><circle cx="404" cy="237" r="182" fill="#ffb564"/><circle cx="410" cy="247" r="184" fill="#f17450"/>
<path fill="#cb4b48" d="M247 185q43-75 127-73t119 47v71H233Z"/>
<g transform="rotate(-13 398 165)" fill="#f69155"><ellipse cx="335" cy="115" rx="47" ry="12"/><ellipse cx="426" cy="161" rx="34" ry="10"/><ellipse cx="344" cy="190" rx="63" ry="11"/><ellipse cx="467" cy="126" rx="22" ry="5"/></g>
<path d="M78 248Q330 253 444-18" fill="none" stroke="#ffdc7f" stroke-width="3" stroke-dasharray="9 9"/>
<g transform="translate(189 117) rotate(-19)">
<path stroke="#bdb6fa" stroke-width="10" d="M-92 0H44"/>
${panel(-140)}${panel(39)}
<rect x="-32" y="-25" width="64" height="60" rx="5" fill="#ffac46"/>
<path d="M-32-12h64v9h-64zM-32 19h64v6h-64z" fill="#ffdd6e"/><rect x="-26" y="-5" width="13" height="16" rx="2" fill="#6b3f58"/><circle cx="14" cy="4" r="9" fill="#48336a"/><circle cx="14" cy="4" r="5" fill="#79dadb"/>
<path d="M0-25v-24" stroke="#b7adce" stroke-width="10"/>
<g transform="translate(0 -57) rotate(37)"><path d="M-37-4Q0 54 37-4Z" fill="#f7ebe0"/><ellipse cy="-4" rx="37" ry="9" fill="#c6b6dd"/><path d="M0-1v-21" stroke="#f8eaca" stroke-width="4"/><circle cy="-20" r="5" fill="#ffbd50"/></g>
<path d="M-15 35 0 57 15 35" fill="#d8c6df"/>
</g>${sparkle(73, 172, 1.05)}`;
const cloud = (x, y, s, color) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="${color}" d="M-89 16Q-99-9-67-11Q-51-48-25-25Q5-94 40-29Q62-34 68-11Q104-15 91 16Z"/>`;
const azure = `${sky('azure', '#276396', '#84dddb')}${sparkle(115, 82)}${sparkle(420, 51, 0.7)}
<circle cx="340" cy="93" r="73" fill="#ffda74"/>
${cloud(38, 109, 0.72, '#90d7ea')}${cloud(407, 155, 1.3, '#b4eff2')}${cloud(70, 170, 1.5, '#c8f5eb')}
<g transform="translate(229 113) rotate(-9)">
<rect x="-86" y="-75" width="172" height="164" rx="18" fill="#335386"/>
<rect x="-86" y="-82" width="172" height="161" rx="16" fill="#efb2ab"/>
<rect x="-86" y="-85" width="172" height="155" rx="16" fill="#fff5ce"/>
<path d="M-86-45v-24q0-16 16-16H70q16 0 16 16v24Z" fill="#f34664"/>
<path d="M-50-94v24M0-94v24M50-94v24" stroke="#33345f" stroke-linecap="round" stroke-width="11"/>
<path d="M-48-5Q-46-27-24-25C-7-25 1-3-15 12L-48 43H-5M47-1C47-34 7-34 7-4C7 17 45 21 47-3Q50 44 14 44" fill="none" stroke="#392257" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
</g>
${cloud(397, 223, 1.8, '#fff9e2')}${cloud(44, 231, 1.5, '#fff9e2')}${sparkle(341, 133)}${sparkle(75, 41, 0.8)}`;
const rack = (x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M-54-95h108l25 16V90H-28l-26-16Z" fill="#392657"/>
<path d="M-54-95h108l25 16H-28Z" fill="${color}"/>
<path d="M-54-95l26 16V90L-54 74Z" fill="#5c4884"/>
${Array.from(
  { length: 5 },
  (_, i) => `<g transform="translate(-22 ${-73 + 32 * i})">
<rect width="95" height="26" rx="5" fill="#251c44"/>
<circle cx="13" cy="13" r="5" fill="${color}"/><path d="M29 13h8m11 0h8M66 9v8m6-8v8m6-8v8m6-8v8" stroke="#c193dd" stroke-width="3" stroke-linecap="round"/></g>`,
).join('')}</g>`;
const s3 = `${sky('s3', '#302255', '#ab599e')}<circle cx="240" cy="144" r="126" fill="#ffb562" opacity=".58"/>
<path d="M0 164h480v58H0Z" fill="#624389"/><path d="M0 185h480M0 208h480M54 164l-53 58m450-58 45 58M140 164l-28 58m234-58 28 58" stroke="#ac72bb" stroke-width="2"/>
${rack(65, 118, 0.72, '#69e7cd')}${rack(392, 118, 0.72, '#69e7cd')}${rack(161, 110, 1, '#ff778c')}${rack(281, 110, 1, '#ff778c')}
<path d="M162 210h95q14 0 14-7v-8m-99-7v8q0 7 28 7h30" fill="none" stroke="#eeab60" stroke-width="5"/>
<g transform="translate(241 106)"><path d="M-8-50q8-11 16 0l44 76q7 13-7 13h-90q-14 0-7-13Z" stroke="#472454" fill="#ffcc47" stroke-width="6"/><path d="M0-22V5M0 22v.4" stroke="#401840" stroke-width="11" stroke-linecap="round"/></g>${sparkle(89, 33)}${sparkle(390, 24, 0.75)}`;
const images = { ariane, mars, azure, s3 };
export const illustration = (id) =>
  `<svg class="plate" data-art="${id}" viewBox="0 0 480 222" aria-hidden="true" hidden>${images[id]}</svg>`;

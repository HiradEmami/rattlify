import { SKIN, HAT } from '../shared/canyon.mjs';
import { icon as basic } from '../playground/art.mjs';

const paths = {
  duel: 'M3 3l4 1 11 11-3 3L4 7zM14 19l5-5m-2 3 4 4M14 8l4-4 3-1-1 4-4 4M4 20l5-5m-4-1 5 5',
  trophy: 'M6 3h12v5c0 11-12 11-12 0Zm6 13v5m-5 0h10M6 5H2q0 7 5 7m11-7h4q0 7-5 7',
  clock: 'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18m0 4v5l4 2',
  device: 'M8 3h9q2 0 2 2v14q0 2-2 2H7q-2 0-2-2V5q0-2 2-2Zm3 15h2',
  card: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 17l6-6 4 4 4-5 6 6M8 8h.1',
  external: 'M14 3h7v7m0-7L10 14M10 5H4v15h15v-6',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return basic(name);
  return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}
const star = (x, y, r) =>
  `<path fill="#ffe261" transform="translate(${x} ${y}) scale(${r})" d="M0-10 3-3.5 10-3 5 2 6 9 0 6-6 9-5 2-10-3-3-3.5Z"/>`;
const sparkle = (x, y, r = 1) =>
  `<path fill="#fffada" transform="translate(${x} ${y}) scale(${r})" d="M0-14Q2-2 14 0Q2 2 0 14Q-2 2-14 0Q-2-2 0-14"/>`;
function player(jade) {
  const [body, light, shade, scarf, trim] = jade
    ? ['#009e98', '#51e3be', '#075769', '#6230b7', '#feb7ff']
    : ['#e42067', '#ff6c91', '#a0134c', '#134b87', '#60ead8'];
  const hat = jade
    ? HAT.ra
        .replaceAll('#c49a5b', '#51507e')
        .replaceAll('#9b733b', '#323258')
        .replaceAll('#b1854a', '#454172')
        .replaceAll('#551040', '#20d9ba')
    : HAT.ra;
  return `<g stroke-linecap="round" stroke-linejoin="round">
 <path d="M-9-13l-2 9h-5m21-9 5 10h6" fill="none" stroke="${shade}" stroke-width="6.8"/>
 <path d="M-14-20q-14 1-13-8M10-20q10 8 20-3" stroke="${shade}" stroke-width="7" fill="none"/>
 <path d="M-14-20q-13-2-12-9M9-20q11 6 21-4" stroke="${body}" stroke-width="5" fill="none"/>
 <path d="M-13-19q-16-3-23 4l8 1-6 4q12-1 19-4" fill="${scarf}"/>
 <path d="M-14-17q-8 0-15 4" stroke="${trim}" stroke-width="1.1"/>
 <path d="${SKIN}" fill="${shade}"/>
 <path d="${SKIN}" fill="${body}" transform="translate(2 -1) scale(.96 .97)"/>
 <path d="M-10-26q-1-7 4-10" stroke="${light}" stroke-width="4" fill="none"/>
 <ellipse cx="-5" cy="-24" rx="3.1" ry="1.8" fill="${light}"/>
 <path d="M-16-17.5Q0-10 16-17L5-6l-12-5Z" fill="${scarf}"/>
 <path d="M-13-16Q1-10 13-16" fill="none" stroke="${trim}" stroke-width="1.6"/>
 <g fill="#fffdf3"><ellipse cx="1" cy="-30" rx="5.6" ry="6.4"/><ellipse cx="12.5" cy="-30" rx="5.6" ry="6.4"/></g>
 <g fill="#321534"><circle cx="3" cy="-29.5" r="3.6"/><circle cx="14.6" cy="-29.5" r="3.6"/></g>
 <g fill="#fff"><circle cx="4.3" cy="-31" r="1.2"/><circle cx="16" cy="-31" r="1.2"/></g>
 ${jade ? '<path d="M2-21q6 4 10-2" stroke="#262044" stroke-width="2.1" fill="none"/>' : '<path d="M0-22q5 3 12-1-4 9-12 1" fill="#351532" stroke="#351532" stroke-width="1.2"/><path d="M4-19q2-2 5-1" stroke="#ff98ad"/>'}
 <g transform="rotate(-5 0 -45)">${hat}${star(4, -51, 0.46)}</g>
 <g transform="translate(29 -25) rotate(33)">
 <path d="M-3.9-24 0-35 3.9-24V12h-7.8Z" fill="#ffefc3" stroke="#50233d" stroke-width="1.2"/>
 <path d="M-4-24h8V5h-8Z" fill="#f99732"/><path d="M0-24h3V6H0Z" fill="#ffe758"/>
 <path d="M-4 9h8v4h-8z" fill="#ff739a"/><path d="M-4 5h8v4h-8z" fill="#a39ed7"/>
 <path d="M-1.6-30 0-35l1.6 5" fill="#35152f"/>
 <rect x="-7" y="-4" width="11" height="10" rx="5" fill="${body}"/><path d="M-3-2h3" stroke="${light}" stroke-width="2.3"/>
 </g></g>`;
}
export const portrait = (i) =>
  `<svg class="portrait" viewBox="-30 -64 60 59" width="45" height="45" aria-hidden="true"><g transform="scale(${i ? -1 : 1} 1)">${player(i)}</g></svg>`;
const mesa = (x, y, w, h, body, shadow) =>
  `<g transform="translate(${x} ${y}) scale(${w / 100} ${h / 100})"><path d="M0 100 8 62l13-8L28 5 32 0h36l4 5 6 51 9 4 13 40" fill="${body}"/><path fill="${shadow}" d="M30 3h25l-4 37-6-4-7 32-19 6-8 26H0l8-40 12-6Z"/><path d="M27 14h45M22 51h54" stroke="${shadow}" opacity=".6" stroke-width="5"/></g>`;
const cactus = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#482557" stroke-width="13" stroke-linecap="round"><path d="M0 0v-85m0 34q-21 0-21-19v-3M0-29q22 0 22-17v-7"/><path d="M3-82v72M-18-71v5M25-50v4" stroke-width="3" stroke="#964878"/></g>`;
const cloud = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M-100 0q25-13 50-8 15-24 33-14Q10-52 36-19q18-4 28 8L112 0Z" fill="#ffe6bf" opacity=".8"/>`;
// The same self-contained illustration is printed on the victory card.
export const arena = `<svg xmlns="http://www.w3.org/2000/svg" class="sunset" viewBox="0 0 1100 332" preserveAspectRatio="xMidYMid slice" width="1100" height="332" aria-hidden="true">
<defs><linearGradient id="sunset" x2="0" y2="1"><stop stop-color="#ff9a82"/><stop offset=".46" stop-color="#ffcd84"/><stop offset="1" stop-color="#ffeeb2"/></linearGradient></defs>
<rect width="1100" height="332" fill="url(#sunset)"/>
<circle cx="550" cy="170" r="151" fill="#ffdc7f" opacity=".8"/><circle cx="550" cy="170" r="126" fill="#fff1a4"/>
<path d="M0 158h1100M0 175h1100M0 190h1100" stroke="#ffbe72" stroke-width="5" opacity=".55"/>
${cloud(45, 76, 0.93)}${cloud(375, 57, 0.49)}${cloud(720, 90, 0.52)}${cloud(1076, 68, 1.3)}
${mesa(318, 138, 178, 132, '#ec9966', '#dc7460')}${mesa(660, 119, 124, 165, '#e88665', '#ce6360')}
${mesa(-36, 70, 270, 205, '#d26063', '#ae4565')}${mesa(902, 57, 201, 220, '#cc5e67', '#a44a68')}
<path d="M0 198q130-35 276-2l91 38 107-19 65 21 93-31 63 13 201-48 83 15 122-19v168H0" fill="#c96168"/>
<path d="M0 153l65 19 90 40 95 36 103 11 158-10 91 8 103-11 110-12 167-43 119-13v155H0" fill="#95436a"/>
<path d="M376 332q195-76 304-53l88 53Z" fill="#ee946c"/><path d="M509 332q40-25 108-36-17 11-27 36Z" fill="#ffd281"/>
${cactus(81, 259, 1.54)}${cactus(148, 264, 0.7)}${cactus(1017, 259, 1.24)}${cactus(962, 264, 0.73)}
<g fill="#592353"><path d="M0 235l68-7 58 20h289l24 6 7 28-23 4-6 47H0Z"/><path d="M1100 228l-51-6-88 23H692l-25 14-4 20 24 11 10 43h409Z"/></g>
<path d="M0 245l65-9 357 6 17 12-24 13H21l-21 6ZM1100 244l-68-10-329 6-37 18 42 11h392Z" fill="#ed8860"/>
<path d="M0 260h413l-9 19-44 12-21 41H92l-11-40L0 287Zm1100 0H690l8 24 34 8 17 40h237l45-37 69-11Z" fill="#a9415d"/>
<ellipse cx="273" cy="248" rx="98" ry="10" fill="#b9434f"/>
<ellipse cx="827" cy="248" rx="98" ry="10" fill="#b9434f"/>
<g transform="translate(273 246) scale(3.35)">${player(false)}</g>
<g transform="translate(827 246) scale(-3.35 3.35)">${player(true)}</g>
<g stroke-linejoin="round" stroke-linecap="round">
<path d="M566 47 477 166h48l-16 99 108-127h-55Z" fill="#fe9237"/>
<path d="M566 38 477 157h48l-16 99 108-127h-55Z" fill="#ffca2d" stroke="#ffac29" stroke-width="4"/>
<path id="versus" d="M481 114h25l4 57 26-57h26l-44 82h-29ZM621 121q-16-15-44-7-25 8-24 30 1 17 26 21 14 3 6 10-13 9-33-4l-11 17q19 15 49 6 22-6 22-26 0-17-23-23-16-4-10-10 9-8 29 3Z" fill="#441737" stroke="#441737" stroke-width="13" transform="translate(0 6)"/>
<use href="#versus" transform="translate(0 -7)" stroke="#441737"/>
<path d="M481 113h25l4 57 26-57h26l-44 82h-29ZM621 120q-16-15-44-7-25 8-24 30 1 17 26 21 14 3 6 10-13 9-33-4l-11 17q19 15 49 6 22-6 22-26 0-17-23-23-16-4-10-10 9-8 29 3Z" fill="#fff8d5"/>
<path d="M474 109l-13-14m48 4-3-18m106 114 14 13m-37-4 3 17" stroke="#b84243" stroke-width="6"/>
</g>
${sparkle(179, 46, 1.12)}${sparkle(910, 83)}${sparkle(438, 164, 0.75)}${sparkle(696, 48, 1.05)}${sparkle(667, 183, 0.8)}${sparkle(189, 155, 0.75)}
</svg>`;

import { SKIN, HAT } from '../shared/canyon.mjs';
import { icon as labIcon } from '../museum/art.mjs';

const paths = {
  up: 'M12 20V4m-7 7 7-7 7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  report: 'M5 5h14v16H5zM9 3h6v4H9zM8 16v-2m4 2v-5m4 5v-3',
  class: 'M2 9l10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m3-1v6',
  key: 'M12 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 9h10m-3 0v4m-3-4v3',
};
export function icon(name) {
  if (!Object.hasOwn(paths, name)) return labIcon(name);
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

// Small illustrations for the four playlists, like stickers on exercise books.
const stickers = {
  contracts: `<rect x="11" y="6" width="31" height="42" rx="4" fill="#ec5282"/>
    <rect x="15" y="12" width="23" height="32" fill="#fffdf3"/>
    <rect x="20" y="4" width="13" height="9" rx="3" fill="#ffa62b"/>
    <path d="M19 19h14m-14 5h8" stroke-width="2.5"/>
    <circle cx="36" cy="37" r="11" fill="#56dfb6"/>
    <path d="m31 37 4 4 6-8" fill="none" stroke-width="3"/>`,
  arithmetic: `<rect x="10" y="4" width="32" height="43" rx="5" fill="#9d8bff"/>
    <rect x="14" y="9" width="24" height="10" rx="2" fill="#fffdf3"/>
    <path d="M17 25h5m8 0h5m-18 7h5m-5 7h5" stroke-width="3.5"/>
    <circle cx="36" cy="37" r="11" fill="#ffce40"/>
    <path d="M31 37h10m-5-5v10" stroke-width="3"/>`,
  loops: `<path d="M4 20a21 21 0 0 1 36-8l5-6 2 17-17-2 5-4A14 14 0 0 0 11 22Z" fill="#51e1c0"/>
    <path d="M48 32a21 21 0 0 1-36 8l-5 6-2-17 17 2-5 4a14 14 0 0 0 24-5Z" fill="#ff9e59"/>
    <circle cx="26" cy="26" r="5" fill="#ffeb85"/>`,
  data: `<path d="m4 32 22 10 22-10v7L26 49 4 39Z" fill="#d681ff"/>
    <path d="M4 32 26 22 48 32 26 42Z" fill="#f3b4ff"/>
    <path d="m4 22 22 10 22-10v7L26 39 4 29Z" fill="#ef5684"/>
    <path d="M4 22 26 12 48 22 26 32Z" fill="#ff96ad"/>
    <path d="m4 12 22 10 22-10v7L26 29 4 19Z" fill="#ff9b43"/>
    <path d="M4 12 26 2 48 12 26 22Z" fill="#ffda54"/>`,
};

export const sticker = (name) =>
  `<svg width="48" height="48" aria-hidden="true" viewBox="0 0 52 52" stroke="#32173e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-8 26 26)">${stickers[name]}</g></svg>`;

// Ra is showing how to follow a conditional on the blackboard.
const ra = `<g transform="translate(327 158) scale(-2.16 2.16)" stroke-linecap="round" stroke-linejoin="round">
<path d="M-14-14Q-31-8-29-24" fill="none" stroke="#ab174e" stroke-width="7"/>
<g fill="#ffc953" stroke="#a25729" stroke-width="1" transform="rotate(-12 -29 -31)">
<rect x="-32" y="-40" width="7" height="8" rx="4"/><rect x="-33" y="-35" width="9" height="8" rx="4"/><rect x="-34" y="-30" width="11" height="8" rx="4"/></g>
<path d="M-7-13v10h3M7-13v10h4" stroke="#971a4c" stroke-width="6" fill="none"/>
<path d="${SKIN}" fill="#de1363"/><path d="M-15-25q-1-8 3-11" stroke="#ff78a2" stroke-width="3" fill="none"/>
<path d="M-16-18q17 4 32 0l3 10h-38Z" fill="#15647a"/>
<path d="m-4-17 6 8 6-8" fill="#fcfae0"/>
<path d="m-4-19 6 2 6-2v6l-6-2-6 2z" fill="#ffcd3c" stroke="#714035" stroke-width=".8"/>
<path d="M2-22q5 4 8-1" fill="none" stroke="#3a113b" stroke-width="2"/>
<path d="m-16-33 16 1m5 0h10" stroke="#301338" stroke-width="2.5"/>
${[1, 14].map((x) => `<circle cx="${x}" cy="-32" r="6.5" fill="white" stroke="#31143d" stroke-width="1.7"/><circle cx="${x + 2}" cy="-33" r="3" fill="#2a1339"/>`).join('')}
${HAT.ra}
<path d="M-12-17q-7 1-2 8M14-15q9 5 20-7" fill="none" stroke="#f54682" stroke-width="6"/>
<path d="m30-17 30-28" stroke="#683638" stroke-width="2.5"/><path d="m57-42 3-3" stroke="#ffcd41" stroke-width="3.5"/>
<circle cx="34" cy="-21" r="3" fill="#ff70a5"/>
</g>`;
const star = (x, y, fill) =>
  `<path transform="translate(${x} ${y})" d="M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12" fill="${fill}"/>`;
const book = (x, y, color) =>
  `<g transform="translate(${x} ${y})"><rect width="63" height="12" rx="4" fill="${color}"/><path d="M8 3h55v6H8z" fill="#fff7d2"/><path d="M48 3h6v13l-3-3-3 3z" fill="${color}"/></g>`;
export const scene = `<svg class="scene" viewBox="0 0 440 183" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<circle cx="212" cy="121" r="117" fill="#ffcf42" opacity=".62"/>
<path d="M2 173Q25 124 81 140T231 125Q389 85 436 174V183H0Z" fill="#45b79c"/>
<g stroke-linecap="round" stroke-linejoin="round">
<path d="M75 132l-13 40m164-40 16 40" stroke="#ab6743" stroke-width="13"/>
<rect x="36" y="17" width="233" height="130" rx="9" fill="#a65642"/>
<rect x="36" y="13" width="233" height="130" rx="9" fill="#f2a94f"/>
<rect x="45" y="22" width="214" height="113" rx="4" fill="#154349"/>
<rect x="45" y="27" width="214" height="108" rx="2" fill="#196052"/>
<path d="M45 115 148 27h39L58 135H45Z" fill="#fff" opacity=".045"/>
<path d="M35 140h235" stroke="#ffda87" stroke-width="9"/>
<path d="M195 132h20" stroke="#fff9db" stroke-width="6"/>
<rect x="61" y="122" width="39" height="13" rx="3" fill="#cb5656"/><path d="M61 132h39" stroke="#422744" stroke-width="5"/>
<g stroke="#fff9db" stroke-width="4" fill="none">
<path d="m69 60 15-14h28l15 14-15 14H84Z" stroke="#84eac9"/>
<path d="M127 60h34m-8-8 8 8-8 8M98 74v26h63m-8-8 8 8-8 8"/>
<path d="m99 54-7 6 7 6"/>
<path d="m177 59 6 6 12-14" stroke="#ffd04a" stroke-width="5"/>
<path d="M178 93l13 13m0-13-13 13" stroke="#ff94ac" stroke-width="5"/>
</g>
${ra}${book(207, 146, '#5d4fb8')}${book(199, 133, '#ff577d')}
${star(20, 65, '#ffae43')}${star(292, 19, '#fffdf4')}${star(393, 85, '#ffae43')}${star(415, 114, '#fffdf4')}</g></svg>`;

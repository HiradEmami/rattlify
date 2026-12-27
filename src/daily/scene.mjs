import { butte, cloud, sun, tidy, walker } from '../shared/figures.mjs';

// The brass dial turns with each guess. The vault opens only for a valid counterexample.
export function vault() {
  const dial = Array.from(
    { length: 12 },
    (_, i) => `<path transform="rotate(${i * 30})" d="M0 -23v5" stroke="#632d4d" stroke-width="2.5"/>`,
  ).join('');
  const coin = (x, y) =>
    `<g transform="translate(${x} ${y})"><rect x="-16" y="-3" width="32" height="9" rx="4" fill="#c15b1d"/><rect x="-16" y="-5" width="32" height="8" rx="4" fill="#ffc632"/><ellipse cy="-4" rx="15" ry="3" fill="#ffef82"/></g>`;
  return tidy(`<svg class="scene" viewBox="0 -219 480 233" aria-hidden="true">
   ${sun(268, -131, 65)}${cloud(50, -140, 0.62)}${cloud(376, -167, 0.88)}
   ${butte(-102, 229, 70, 2, '#ee9189', '#ce5c79')}${butte(75, 163, 111, 2, '#f68978', '#dc5975')}${butte(320, 218, 122, 2, '#e16e76', '#9e426e')}
   <path d="M0 0h480v20H0" fill="#712451"/>
   <ellipse fill="#451448" cx="239" cy="5" rx="202" ry="7"/>
   <path d="M407-1v-86m1 61q22 0 22-18v-14m-22 8q-17 0-17-15v-7" stroke-width="15" stroke-linecap="round" fill="none" stroke="#28646c"/>
   <g transform="translate(242 -5)">
    <path d="M14-10v14h24v-14m66 0v14h24v-14" stroke="#36103f" stroke-width="5" fill="#472758"/>
    <rect x="17" y="-141" width="123" height="137" rx="22" fill="#632860" stroke="#391643" stroke-width="6"/>
    <rect y="-141" width="128" height="137" rx="22" fill="#8f61a9" stroke="#391643" stroke-width="6"/>
    <rect x="11" y="-130" width="106" height="115" rx="13" fill="#30113e"/>
    <g fill="#ffc733">
     <path d="m66-116 10 24 26 2-20 18 6 25-22-13-24 13 6-25-20-18 28-2Z"/>
     ${coin(53, -32)}${coin(73, -32)}${coin(60, -40)}
    </g>
    <g class="door">
     <rect x="14" y="-127" width="100" height="109" rx="12" fill="#654184"/>
     <path d="M20-90v-24q0-7 7-7h53" fill="none" stroke="#bb8ccb" stroke-width="4" stroke-linecap="round"/>
     <g transform="translate(60 -72)">
      <circle r="35" fill="#2f1044"/><circle r="30" fill="#e38029"/><circle cy="-3" r="28" fill="#ffcc42"/>
      <g transform="translate(0 -3)"><g class="dial">${dial}<circle r="13" fill="#fff3ba"/><path d="M0 0v-10" stroke="#4f244b" stroke-width="6" stroke-linecap="round"/></g></g>
     </g>
     <path d="M102-85v25" stroke="#381944" stroke-width="10" stroke-linecap="round"/><path d="M102-88v22" stroke="#ffcf44" stroke-width="9" stroke-linecap="round"/>
    </g>
    <path d="M8-112v17m0 43v17" stroke-linecap="round" stroke-width="12" stroke="#412148"/>
    <g fill="#fff5a8"><path d="m-4-185 5 14 14 5-14 5-5 14-5-14-14-5 14-5zm118 13 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/></g>
   </g>
   <g transform="translate(145 3) scale(2.28)">${walker('ra', 'wide')}</g>
   ${coin(218, -2)}${coin(218, -11)}${coin(218, -20)}${coin(242, 0)}${coin(367, 0)}${coin(367, -9)}
 </svg>`);
}

const shapes = {
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  flame:
    '<path d="M12 2c1 6-7 7-7 13a7 7 0 0 0 14 0c0-4-2-7-3-8l-1 4c0-4-1-7-3-9Z" fill="#ff8d37"/><path d="M12 13q7 8 0 8t0-8" fill="#ffe480" stroke="none"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4m8-4v4M3 11h18m-13 5 2 2 5-5"/>',
  key: '<circle cx="7" cy="15" r="5"/><path d="m11 11 8-8m-3 3 4 4m-7-1 2 2"/>',
};
export function badge(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
}

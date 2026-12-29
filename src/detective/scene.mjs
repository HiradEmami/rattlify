import { butte, tidy, walker } from '../shared/figures.mjs';

export const lens = () =>
  `<svg class="icon lens" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10q0-3 3-3"/></svg>`;

// A night shift in the canyon. The tracks lead back to the same guide as in the other games.
export function canyon() {
  const star = (x, y, s) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z" fill="#ffefb3"/>`;
  const print = (x, y, angle) =>
    `<g transform="translate(${x} ${y}) rotate(${angle})" fill="#ffca55"><path d="M-5-7q-1-6 4-6h2q5 0 4 6l-1 6h-8z"/><rect x="-4" y="1" width="8" height="5" rx="2"/></g>`;
  return tidy(`<svg class="scene" viewBox="0 -225 500 248" aria-hidden="true">
   <defs>
   <radialGradient id="halo"><stop stop-color="#ffe2a5" stop-opacity=".6"/><stop offset="1" stop-color="#fabb6c" stop-opacity="0"/></radialGradient>
   <linearGradient id="glass" x2="0.9" y2="1"><stop stop-color="#c5f9fa"/><stop offset="1" stop-color="#4db7ce"/></linearGradient>
   </defs>
   <circle cx="117" cy="-152" r="77" fill="url(#halo)"/>
   <path d="M135-196a46 46 0 1 0 27 66 44 44 0 0 1-27-66" fill="#ffeaaa"/>
   ${star(45, -107, 0.8)}${star(206, -172, 0.73)}${star(268, -205, 0.49)}${star(404, -159, 0.92)}${star(462, -111, 0.5)}
   <g fill="#e1d3fd"><circle cx="44" cy="-185" r="2"/><circle cx="249" cy="-133" r="2"/><circle cx="369" cy="-200" r="3"/><circle cx="282" cy="-158" r="3"/></g>
   ${butte(-96, 226, 79, 2, '#645395', '#453681')}${butte(88, 146, 101, 2, '#635193', '#413475')}${butte(336, 236, 107, 2, '#7164b1', '#544795')}
   <path d="M0 0h500v26H0" fill="#21153f"/>
   <path d="M-2-2H502" stroke="#997ac8" stroke-width="6"/>
   <path d="M60 1v-54m0 22q-14 0-14-12v-6m14 36q14 0 14-14v-5M425 0v-80m0 43q19 0 19-16v-8m-19 41q-20 0-20-17v-6" fill="none" stroke="#282150" stroke-width="12" stroke-linecap="round"/>
   <ellipse fill="#100c2b" cx="327" cy="7" rx="107" ry="7"/>
   <g transform="translate(321 3) rotate(-5) scale(-2.58 2.58)">${walker('ra', 'wide', 'o')}</g>
   <g class="search">
    <g transform="translate(204 -75)">
     <path d="M30 25 76 60" fill="none" stroke="#25133b" stroke-width="24" stroke-linecap="round"/>
     <path d="M39 32 76 60" fill="none" stroke="#ffc353" stroke-width="13" stroke-linecap="round"/>
     <circle r="49" fill="#20143a"/><circle r="43" fill="url(#glass)" stroke="#ffca57" stroke-width="8"/>
     <path d="M-31-5Q-27-29-6-30" fill="none" stroke="white" stroke-width="6" stroke-linecap="round"/>
     <g class="mark" fill="#263466" transform="rotate(23)"><path d="M-13 12Q-10-4 0-4T13 12Q13 19 0 17T-13 12"/><ellipse cx="-17" cy="-4" rx="4" ry="7"/><ellipse cx="-6" cy="-13" rx="5" ry="7"/><ellipse cx="7" cy="-13" rx="5" ry="7"/><ellipse cx="17" cy="-4" rx="4" ry="7"/></g>
     <path class="check" d="m-20 1 14 14 26-31" fill="none" stroke="#084c56" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
    </g>
   </g>
   ${print(95, 12, 65)}${print(124, 5, 72)}${print(155, 12, 58)}${print(183, 5, 66)}
 </svg>`);
}

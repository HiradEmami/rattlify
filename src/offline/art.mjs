import { walker, butte, stars, cloud } from '../shared/canyon.mjs';
import { sticker } from '../shared/stickers.mjs';
import { tidy } from '../shared/figures.mjs';

export const actorStyle = `.ra{--c:#d01c6e;--cd:#97104d;--cl:#ff7db0}
.w [class|="e"],.w .m{display:none}.w .e-open,.w .m1{display:inline}`;
const twinkle = (x, y, n = 1) =>
  `<path fill="#fff3ac" transform="translate(${x} ${y}) scale(${n})" d="M0-13Q2-2 12 0 2 2 0 13-2 2-12 0-2-2 0-13"/>`;
const vista = `<defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#312264"/><stop offset=".37" stop-color="#8755ba"/><stop offset=".66" stop-color="#ff8676"/><stop offset=".91" stop-color="#ffce6b"/></linearGradient></defs>
<rect width="780" height="400" fill="url(#night)"/>
${stars([
  [26, 37],
  [131, 34],
  [202, 70],
  [285, 19],
  [427, 69],
  [497, 14],
  [614, 43],
  [698, 107],
  [773, 53],
  [51, 114],
  [329, 36],
  [607, 99],
])}
${twinkle(259, 58)}${twinkle(412, 21, 0.55)}${twinkle(657, 45, 1.3)}
<circle cx="549" cy="94" r="67" fill="#ffeca1" opacity=".14"/>
<circle cx="549" cy="94" r="49" fill="#fff2b0"/>
<circle cx="565" cy="74" r="45" fill="#66409a"/>
<g opacity=".55">${cloud(125, 124, 1.2)}${cloud(454, 162, 1.5)}${cloud(600, 129, 1.3)}</g>
${butte(-78, 300, 146, 295, '#834182', '#542d68')}${butte(160, 156, 100, 289, '#b14b79', '#782d6d')}
${butte(515, 320, 171, 319, '#733575', '#432860')}
<path d="M0 225Q98 211 214 260T480 261T780 225V402H0Z" fill="#502258"/>
<path d="M0 295Q439 226 780 298V401H0Z" fill="#331935"/>`;
export function camp() {
  return tidy(`<svg class="camp" viewBox="0 0 780 400" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
 ${vista}
 <path d="M0 316Q419 221 780 329V410H0Z" fill="#a84955"/>
 <path d="M0 353Q325 266 780 334V410H0Z" fill="#e67652"/>
 <path d="M0 386Q328 310 780 377V404H0Z" fill="#ffaf59"/>
 <g stroke="#40153b" stroke-width="15" stroke-linecap="round" fill="none">
 <path d="M740 327V177m0 65q-38 0-38-31v-12m38 72q29 1 29-20v-11"/></g>
 <ellipse cx="530" cy="324" rx="211" ry="19" fill="#511636" opacity=".48"/>
 <g stroke="#321736" stroke-linejoin="round" stroke-width="7">
 <path d="M365 314l101-168 143 7 96 161Z" fill="#ee5e37"/>
 <path d="M366 314l100-168 99 168Z" fill="#ffd858"/>
 <path d="M419 314l50-122 52 122Z" fill="#592342"/>
 <path d="M463 143l140 6 73 125-137-6Z" fill="#ffad38"/>
 <path d="M455 124l21 32m-19 0 21-32m120 9 15 22" stroke-linecap="round"/>
 </g>
 <path d="M509 173l82 3 35 58" stroke="#ffd574" stroke-width="10" stroke-linecap="round" fill="none"/>
 <ellipse cx="243" cy="340" rx="137" ry="17" fill="#4a1b37" opacity=".54"/>
 <g transform="translate(239 337) scale(4.09)">${walker('ra')}</g>
 <g transform="translate(320 235) scale(1.18)" stroke-linejoin="round" stroke-linecap="round">${sticker('offline', 9)}</g>
 <g transform="translate(599 313)" fill="#ffdf4a" stroke="#451d3a" stroke-width="6">
 <circle r="65" opacity=".2" stroke="none"/><circle r="41" opacity=".31" stroke="none"/>
 <circle cy="-23" r="13" fill="none"/><rect x="-18" y="-19" width="36" height="46" rx="9"/>
 <path d="M-19-20h38M-22 26h44" stroke-width="10" stroke-linecap="round"/>
 <path d="M0 17q-14-2 0-25 14 23 0 25" stroke="none" fill="#fff8df"/></g>
 ${twinkle(635, 263, 0.7)}${twinkle(556, 293, 0.45)}${twinkle(113, 169)}${twinkle(386, 121, 0.85)}
 <path d="M92 379h52m348-16h47m105 16h48" stroke="#ffda87" stroke-width="7" stroke-linecap="round"/>
 </svg>`);
}

export function appIcon() {
  return `<svg width="512" height="512" viewBox="0 0 512 512" aria-hidden="true">
 <rect width="512" height="512" fill="#351541"/>
 <circle cx="256" cy="256" r="213" fill="#ffb940"/>
 <circle cx="256" cy="256" r="169" fill="#ffe184"/>
 <ellipse cx="258" cy="401" rx="113" ry="16" fill="#c96528"/>
 <g transform="translate(250 395) scale(4.9)">${walker('ra')}</g>
 ${twinkle(385, 184, 1.38)}${twinkle(174, 151)}
 </svg>`;
}

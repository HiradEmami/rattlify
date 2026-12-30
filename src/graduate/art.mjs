// All geometry is in the same 1200 x 848 landscape frame. No external
// images or type are required to draw the page and the two exports.
import { SKIN } from '../shared/canyon.mjs';
const ink = '#341840',
  gold = '#de9026';
const star = (x, y, s = 1, c = '#ffd049') =>
  `<path fill="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-15Q1-2 12 0 1 2 0 15-1 2-12 0-1-2 0-15"/>`;
const leaf = `<g fill="#e2a53a">
 <path d="M0 0Q-48-4-78-47" stroke="#ba7526" stroke-width="2.6" fill="none"/>
 ${Array.from({ length: 6 }, (_, i) => `<g transform="translate(${-8 - 13 * i} ${-2 - i * i * 1.41}) rotate(${i * 7})"><path d="M0 0Q-14-1-14-18Q0-15 0 0M-4 0Q-14-5-26 5Q-16 12-4 0"/></g>`).join('')}</g>`;
const corner = `<g fill="none" stroke="#d88f2b" stroke-width="3">
<path d="M64 172V103Q64 64 103 64H175M77 128L128 77H77Z"/>
<path d="M58 120Q15 99 58 79M120 58Q99 15 79 58"/>
${star(108, 108, 1.3, '#ecab31')}${star(145, 82, 0.6)}${star(82, 145, 0.6)}</g>`;
const tree = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="#40204d" d="M-5 0h10v-14h26l-18-27h10L11-65h8L0-108l-19 43h8l-13 24h11l-19 27h27Z"/>`;
const medal = `<g transform="translate(997 604)">
<path d="M-61 34L-83 162l44-23 27 33L3 59 23 173l24-33 47 16L57 34Z" fill="#ab134d" stroke="#7d1548" stroke-width="5"/>
<path d="M-49 61L-63 146M45 62l22 80" stroke="#fc5888" stroke-width="12"/>
<path d="${Array.from({ length: 64 }, (_, i) => {
  const a = (i * Math.PI) / 32,
    r = i % 2 ? 87 : 96;
  return (i ? 'L' : 'M') + Math.round(r * Math.sin(a)) + ' ' + Math.round(r * Math.cos(a));
}).join('')}Z" stroke="#a65923" fill="url(#foil)" stroke-width="4"/>
<circle r="75" fill="${ink}" stroke="#fff4b1" stroke-width="5"/><circle r="65" fill="none" stroke="#ffcd55" stroke-dasharray="1 9" stroke-width="4"/>
<path d="M0-51L15-20 51-15 25 10 32 46 0 29-32 46-25 10-51-15-15-20Z" fill="url(#foil)" stroke="#ffed89" stroke-width="3"/>
<path d="M-16-2l12 12 21-23" stroke="${ink}" fill="none" stroke-width="8"/>
${star(-69, -62, 1.2, '#fff6bb')}${star(66, 46, 0.7, '#fff6bb')}</g>`;
const ra = `<g transform="translate(189 702) scale(2.98)" fill="none">
<ellipse cy="2" rx="33" ry="5" fill="#7d3051"/>
<path d="M-7-12v10h-5M8-11v9h5M-13-17Q-30-14-28-30" stroke="#9e1651" stroke-width="7"/>
<g fill="#ffcc57" stroke="#993441" stroke-width="1.3" transform="translate(-29 -34) rotate(-17)">
<rect x="-7" y="-13" width="12" height="9" rx="4"/><rect x="-7" y="-7" width="13" height="9" rx="4"/><rect x="-7" y="-1" width="13" height="9" rx="4"/></g>
<path d="${SKIN}" fill="#dc226a"/><path d="M-14-31v7" stroke="#ff85a3" stroke-width="3"/>
<circle cx="3" cy="-31" r="6.8" fill="white"/><circle cx="15" cy="-31" r="6" fill="white"/>
<circle cx="5" cy="-30" r="3" fill="${ink}"/><circle cx="16" cy="-30" r="2.8" fill="${ink}"/>
<path d="M3-22q4 5 8 0" stroke="${ink}" stroke-width="2"/>
<path d="M-16-17L-6-13 3-10l13-8 4 14h-39Z" fill="#312049"/><path d="M-4-14l7 5 10-7" stroke="#ffcf4b" stroke-width="3"/>
<path d="M18-14q9 7 11-2" stroke="#fa447c" stroke-width="6"/>
<g transform="translate(15 -12) rotate(25)"><rect x="-17" y="-4" width="40" height="8" rx="2" fill="#fff5c9" stroke="#953957" stroke-width="1"/><path d="M5-5v10" stroke="#fb3d65" stroke-width="6"/></g>
<path d="M-11-18q-3 9 10 3" stroke="#ff6a8c" stroke-width="6"/>
<g transform="translate(0 -43) rotate(-10)" stroke="#26153b" stroke-width="1.5"><path d="M-16-8v10q19-6 33 0V-8" fill="#382357"/><path d="M-29-10L0-19 29-10 0-2Z" fill="#624080"/>
<path d="M2-11L-22-9v17" stroke="#ffb932" fill="none" stroke-width="2"/><path d="M-22 5l-3 9h6Z" fill="#ffcc46" stroke="#bd6a2c"/></g></g>`;

export const paper = `<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="2120" viewBox="0 0 1200 848" stroke-linejoin="round" stroke-linecap="round">
<defs>
<linearGradient id="foil" x2=".28" y2="1"><stop stop-color="#fba426"/><stop offset=".45" stop-color="#fff5a8"/><stop offset="1" stop-color="${gold}"/></linearGradient>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#fff7df"/><stop offset=".54" stop-color="#fffcf1"/><stop offset=".73" stop-color="#ffe4ac"/><stop offset="1" stop-color="#ff9d67"/></linearGradient>
<clipPath id="window"><path d="M44 84Q84 84 84 44H1116Q1116 84 1156 84V764Q1116 764 1116 804H84Q84 764 44 764Z"/></clipPath>
</defs>
<rect width="1200" height="848" fill="#331b45"/>
<rect x="14" y="14" width="1172" height="820" rx="17" stroke="url(#foil)" fill="none" stroke-width="4"/>
<rect x="26" y="26" width="1148" height="796" rx="12" stroke="#b17437" fill="none" stroke-width="2"/>
<g clip-path="url(#window)">
<rect width="1200" height="848" fill="url(#sun)"/>
<circle cx="600" cy="750" r="97" fill="#ffcf64" opacity=".56"/><circle cx="600" cy="750" r="78" fill="#fffad5"/>
<path fill="#ffc16c" d="M0 711L283 633 337 646 359 622 408 620 446 677 527 708 610 727 722 707 818 634 915 608 1200 685V850H0Z"/>
<path fill="#ef8554" d="M0 690L120 646 217 660 289 649 363 655 398 691 464 687 520 743 736 750 796 672 844 672 875 636 1200 678V850H0Z"/>
<path fill="#c55755" d="M0 535L73 501 118 501 142 590 170 592 235 701 332 694 402 734 436 717 482 746 759 773 843 688 922 682 1012 548 1092 536 1115 482 1210 481V850H0Z"/>
<path fill="#f5894c" d="M25 546l94-43 13 54-95 13ZM1089 546l27-64 70-3v37Z"/>
<path d="M310 710Q589 883 878 709M310 727Q589 900 878 726" stroke="#74354d" stroke-width="6" fill="none"/>
${Array.from({ length: 24 }, (_, i) => {
  const x = (i + 0.5) / 24;
  return `<path d="M${310 + x * 568} ${711 + 346 * x * (1 - x)}v17" stroke="#74354d" stroke-width="4"/>`;
}).join('')}
<path d="M0 630l106 51 142 21 86-5 71 86 177 44 202-45 75-83 114 7 227-99v260H0Z" fill="#743455"/>
<path d="M45 666l88 22 107 7 92 1-13 20-120 14-99-31-55-1ZM835 724l22-27 90 4 209-63v27l-136 42Z" fill="#feac53"/>
${tree(83, 690, 1.15)}${tree(122, 690, 0.69)}${tree(278, 708, 0.64)}${tree(1110, 715, 1.16)}${tree(1145, 686, 1.32)}
<path d="M0 698l208 77 163-4 179 64 346-19 102-50 202-51v192H0Z" fill="#3b204c"/>
${ra}${medal}
</g>
<path d="M44 84Q84 84 84 44H1116Q1116 84 1156 84V764Q1116 764 1116 804H84Q84 764 44 764Z" fill="none" stroke="url(#foil)" stroke-width="7"/>
${corner}<g transform="translate(1200 0) scale(-1 1)">${corner}</g>
<g transform="translate(462 152)">${leaf}</g><g transform="translate(738 152) scale(-1 1)">${leaf}</g>
<path d="M316 449h257m54 0h257" stroke="#cd8531" stroke-width="2"/>
${star(600, 449, 1.07, '#b5722a')}${star(318, 449, 0.6)}${star(882, 449, 0.6)}
${star(194, 248, 1.6)}${star(1006, 248, 1.6)}${star(140, 310, 0.69)}${star(1060, 310, 0.69)}
${star(218, 494, 0.68)}${star(877, 546, 0.72)}${star(103, 405, 1.15)}${star(1097, 405, 1.15)}
</svg>`;

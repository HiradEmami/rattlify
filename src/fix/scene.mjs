import { butte, cloud, sun, tidy, walker } from '../shared/figures.mjs';

export const wrench = () =>
  `<svg class="icon wrench" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 7a6 6 0 0 1-7.5 7.5l-6.3 6.3a3 3 0 0 1-4-4l6.3-6.3A6 6 0 0 1 17 3l-4 4 4 4Z"/></svg>`;

// A contract on a workshop easel. The pieces join when the player seals the loophole.
export function workshop() {
  return tidy(`<svg class="scene" viewBox="0 -219 480 233" aria-hidden="true">
   ${sun(155, -127, 62)}${cloud(50, -166, 0.63)}${cloud(345, -162, 0.84)}
   ${butte(-90, 236, 68, 2, '#83ced1', '#478eac')}${butte(54, 142, 107, 2, '#66bfbd', '#4278a0')}${butte(311, 248, 112, 2, '#4d9d9c', '#326a87')}
   <path d="M0 0h480v20H0" fill="#243f5b"/>
   <ellipse fill="#252646" cx="237" cy="5" rx="204" ry="7"/>
   <g transform="translate(163 -2)" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-78 4 -14-145H15L69 4M0-178v27" stroke="#75334b" fill="none" stroke-width="18"/>
    <path d="M-81 1 -17-148H12L66 1M-3-180v27" stroke="#da7741" fill="none" stroke-width="10"/>
    <rect x="-91" y="-161" width="182" height="127" rx="12" fill="#884452" stroke="#522342" stroke-width="6"/>
    <rect x="-84" y="-154" width="168" height="112" rx="6" fill="#ec9853"/>
    <g class="left-sheet">
     <path d="M-67-150H2L-10-126 9-103 -10-86 3-56H-67Z" fill="#fffae4"/>
     <path d="M-49-130h23m-23 21h30m-30 20h19" stroke="#784866" stroke-width="7"/>
    </g>
    <g class="right-sheet">
     <path d="M67-150H2L-10-126 9-103 -10-86 3-56H67Z" fill="#fff5c8"/>
     <path d="M12-130h37m-21 21h21M14-89h35" stroke="#784866" stroke-width="7"/>
    </g>
    <path d="M-99-42H99" stroke="#5b2639" stroke-width="16"/><path d="M-99-46H99" stroke="#fabc65" stroke-width="10"/>
    <g class="seal" transform="translate(0 -101)">
     <circle r="39" fill="#105550"/><circle cy="-4" r="36" fill="#39d29c"/>
     <path d="m-18-4 13 13 23-26" fill="none" stroke="#fff9cd" stroke-width="10"/>
    </g>
   </g>
   <g transform="translate(331 1) scale(-2.16 2.16)">${walker('ra', 'wide')}</g>
   <g transform="translate(405 -25) rotate(26)"><path d="M0-53V8" stroke="#294467" stroke-width="18" stroke-linecap="round"/><path d="M0-53V8" stroke="#c5e1eb" stroke-width="11" stroke-linecap="round"/><path d="M-9-82V-62H8V-82A20 20 0 1 1-9-82" fill="#c5e1eb" stroke="#294467" stroke-width="5"/></g>
   <path d="M363-38v-11h38v11" fill="none" stroke="#391845" stroke-width="9"/>
   <rect x="340" y="-39" width="85" height="44" rx="7" fill="#b42842"/><rect x="338" y="-40" width="89" height="19" rx="6" fill="#ff7054"/>
   <rect x="374" y="-27" width="16" height="16" rx="3" fill="#ffdc74"/>
   <g fill="#fffceb"><path d="m45-141 4 11 12 4-12 4-4 12-4-12-11-4 11-4zm237-62 4 11 12 4-12 4-4 12-4-12-11-4 11-4z"/></g>
 </svg>`);
}

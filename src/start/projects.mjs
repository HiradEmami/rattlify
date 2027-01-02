// Community projects on the start page. Link to the maintainers, who keep the setup instructions up to date.
import { butte, cloud, sun, tidy } from '../shared/figures.mjs';
import { rattleView, teaTimer } from '../shared/rattleview.mjs';

export const featured = [
  { name: 'Rattle Foundation', repo: 'rattle-foundation/rattle', key: 'compiler', sky: 'night' },
  { name: 'rattlebell', repo: 'rattlebell/rattlebell', key: 'packages', sky: 'noon' },
  { name: 'rattlekit', repo: 'ohernandezdev/rattlekit', key: 'editor', sky: 'dawn' },
  { name: 'Rattlings', repo: 'fkodom/rattlings', key: 'exercises', sky: 'gold' },
  { name: rattleView.name, repo: rattleView.repo, key: 'mac', sky: 'dusk' },
];

// Each drawing describes its project's purpose.
const drawings = {
  mac: teaTimer,
  compiler: `<rect x="-32" y="-62" width="64" height="60" rx="8" fill="#c08047"/>
    <rect x="-36" y="-65" width="65" height="60" rx="8" fill="#ffe1a3"/>
    <rect x="-30" y="-58" width="53" height="36" rx="6" fill="#381c51"/>
    <path d="M-19-47l8 7-8 7m16 0H9" stroke="#83ffce" stroke-width="4" fill="none"/>
    <path d="M-23-14H-9" stroke="#904624" stroke-width="4"/><circle cx="17" cy="-14" r="3" fill="#d3226b"/>
    <path d="M-30-4h54v5h-54" fill="#925229"/>`,
  packages: `<path d="M-33-50 0-64 33-50 0-35Z" fill="#fff1b7"/>
    <path d="M-33-50 0-37 33-50v39L0 2l-33-13Z" fill="#ffb02b"/>
    <path d="M0-37 33-50v39L0 2Z" fill="#cc6223"/>
    <path d="M-22-55l10-4 33 14v15l-10 4v-15Z" fill="#f54272"/>
    <path d="M11-41l10-4v15l-10 4z" fill="#a11255"/>
    <g transform="translate(-16 -26) skewY(21)" fill="#662241">
      <circle cy="7" r="3"/><path d="M-10 6q4-3 4-9a6 6 0 0 1 12 0q0 6 4 9Z"/><circle cy="-10" r="2"/>
    </g>`,
  editor: `<g transform="rotate(-5 0 -35)">
    <rect x="-38" y="-61" width="76" height="58" rx="7" fill="#4a124b"/>
    <rect x="-38" y="-65" width="76" height="58" rx="7" fill="#311645"/>
    <path d="M-31-65h62q7 0 7 7v7h-76v-7q0-7 7-7" fill="#fff3db"/>
    <path d="M-29-58h.1m7 0h.1m7 0h.1" stroke="#d8426f" stroke-width="4"/>
    <g stroke-width="4"><path d="M-28-41h14m6 0H9m-37 23h18" stroke="#ff8bc1"/>
    <path d="M-20-30H1" stroke="#8beaff"/><path d="M8-30h12" stroke="#ffdb61"/></g>
    </g><circle cx="25" cy="-12" r="15" fill="#12695d"/><circle cx="25" cy="-15" r="15" fill="#38dcac"/>
    <path d="M18-15l5 5 9-10" stroke="#12304c" stroke-width="3.5" fill="none"/>`,
  exercises: `<path d="M-39-45Q-17-48 0-37 17-48 39-45V0Q17-4 0 3-17-4-39 0Z" fill="#9b1049"/>
    <path d="M-39-49Q-17-52 0-41 17-52 39-49V-4Q17-8 0 0-17-8-39-4Z" fill="#ef3272"/>
    <path d="M-34-55q20 0 34 10 14-10 34-10v45Q14-10 0-2-14-10-34-10Z" fill="#fffbee"/>
    <path d="M0-45q14-10 34-10v45Q14-10 0-2Z" fill="#ffdbac"/>
    <path d="M-27-42l17 4m-17 5 12 3m-12 6 16 3" stroke="#bc8249" stroke-width="3"/>
    <g transform="translate(9 -23) rotate(34)">
      <rect x="-5" y="-57" width="10" height="52" rx="3" fill="#087685"/>
      <path d="M-3-47v36" stroke="#3cdacc" stroke-width="4"/>
      <path d="M-5-49v-5q0-3 3-3h4q3 0 3 3v5" fill="#e83c70"/>
      <path d="M-5-7H5L0 4Z" fill="#ad5e2c"/><path d="M-2 0h4L0 5Z" fill="#361537"/>
    </g>`,
};

// The sides of the canyon fall out of view when the picture becomes a square on a phone.
function picture({ key, sky }) {
  const light =
    sky === 'night'
      ? '<path d="M-72-75a14 14 0 1 0 13 20 13 13 0 0 1-13-20Z" fill="#fff4cc"/>'
      : sun(sky === 'dawn' ? -72 : 72, -55, 13) + cloud(sky === 'dawn' ? 70 : -106, -52, 0.6);
  return tidy(`<svg class="project-art ${sky}" viewBox="-48 -82 96 96" aria-hidden="true">
    ${light}
    ${butte(-143, 89, 39, 0, 'var(--far)', 'var(--mid)')}
    ${butte(35, 101, 28, 0, 'var(--mid)', 'var(--near)')}
    <path d="M-500-5h1000v20H-500Z" fill="var(--near)"/>
    <path d="M-500-4H500" stroke="var(--far)" stroke-width="3"/>
    <ellipse cy="2" rx="43" ry="5" fill="var(--deep)" opacity=".42"/>
    <path d="M-57-43l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm112-33 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5Z" fill="#fff"/>
    <g stroke-linecap="round">${drawings[key]}</g>
  </svg>`);
}

const arrow =
  '<svg class="out" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15 15 3M5 3h10v10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function projects(text) {
  const item = (project) => `<li><a href="https://github.com/${project.repo}">
    ${picture(project)}
    <strong><bdi>${project.name}</bdi>${arrow}</strong>
    <span>${text[project.key]}</span>
  </a></li>`;
  return `<section class="projects" id="projects" aria-labelledby="projects-heading">
  <h2 id="projects-heading">${text.heading}</h2>
  <ul>${featured.map(item).join('\n')}</ul>
  <a href="https://github.com/rattlelang/awesome-rattle"><span>${text.more}</span>${arrow}</a>
</section>`;
}

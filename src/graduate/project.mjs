import { butte, cloud, tidy, walker } from '../shared/figures.mjs';
import { rattleView, teaTimer } from '../shared/rattleview.mjs';

const arrow = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
<path d="M3 15 15 3M5 3h10v10" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function illustration() {
  return tidy(`<svg class="tea-canyon" viewBox="0 0 420 224" aria-hidden="true">
  <defs><linearGradient id="tea-sky" x2="0" y2="1"><stop stop-color="#ff899c"/><stop offset="1" stop-color="#ffebae"/></linearGradient></defs>
  <rect width="420" height="224" fill="url(#tea-sky)"/>
  <circle cx="170" cy="106" r="95" fill="#ffce87"/><circle cx="170" cy="106" r="75" fill="#fff5c3"/>
  ${cloud(-6, 54, 1.4)}${cloud(314, 40, 1.05)}
  ${butte(-62, 187, 111, 201, '#df5970', '#ae345b')}${butte(305, 176, 128, 202, '#df5970', '#ae345b')}
  <path d="M0 164q196 42 420-3v63H0" fill="#862764"/>
  <path d="M0 199h420" stroke="#43204a" stroke-width="50"/>
  <path d="M0 178h420" stroke="#ffb752" stroke-width="7"/>
  <path d="M0 186h420" stroke="#bc592f" stroke-width="10"/>
  <ellipse cx="227" cy="175" rx="151" ry="7" fill="#6a2149" opacity=".45"/>
  <g transform="translate(103 173) scale(2.07)">${walker('ra')}</g>
  <g transform="translate(270 172) scale(1.9)">${teaTimer}</g>
  <path d="m166 58 3 10 10 3-10 3-3 10-3-10-10-3 10-3zm194 49 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fffdee"/>
  </svg>`);
}

// The question is part of the site and works offline. The tutorial is maintained by RattleView.
export function buildProject(t) {
  return `<section class="workshop" id="build" aria-labelledby="build-heading">
  <div class="project-copy">
    <h2 id="build-heading">${t.title}</h2>
    <div class="project-meta"><a href="https://github.com/${rattleView.repo}" rel="noreferrer"><bdi>${rattleView.name}</bdi>${arrow}</a><span>${t.beta}</span></div>
    <p>${t.intro}</p>
    <p class="requirements">${t.setup}</p>
    <a class="tutorial" href="${rattleView.tutorial}" rel="noreferrer" hreflang="en"><span>${t.open}</span>${arrow}</a>
  </div>
  <div class="tea">
    ${illustration()}
    <details>
      <summary><span>${t.question}</span></summary>
      <p>${t.answer}</p>
    </details>
  </div>
</section>`;
}

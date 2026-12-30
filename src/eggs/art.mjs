// The same little field guide illustrations appear on the trail and on the sticker sheet.
// No external assets, text layers, filters or shared SVG ids.
import { portrait } from '../studio/drawing.js';
const ink = '#301538',
  ivory = '#fff9de',
  gold = '#ffcf43',
  pink = '#ff619d',
  teal = '#49e8ba';
const dyes = {
  orbit: ['#57cefa', '#5376dd', '#cef9ff', '#8770fa'],
  bolt: ['#ffaf3f', '#f26d42', '#fff295', '#ff648b'],
  magic: ['#b68bff', '#784ad2', '#f1cdff', '#fa83cc'],
  trail: ['#55e4b7', '#139480', '#baffde', '#5abb66'],
  moon: ['#868ff8', '#4b4ab3', '#c8d9ff', '#67d8ff'],
  sheriff: ['#ff85b4', '#d53b71', '#ffd9dd', '#fa6d4e'],
  golden: ['#ffd340', '#ed8129', '#fff9ba', '#ff84ab'],
};
const path = (d, fill = 'none', w = 5, stroke = ink) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const dot = (x, y, r, fill, w = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="${w}"/>`;
const group = (tf, s) => `<g transform="${tf}">${s}</g>`;
const sparkle = (x, y, s, fill = ivory) =>
  group(`translate(${x} ${y}) scale(${s})`, path('M0-12Q2-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12', fill, 0));
const star = (x, y, r, fill = gold) =>
  group(`translate(${x} ${y}) scale(${r / 14})`, path('M0-14 5-5 15-3 8 4 9 14 0 9-9 14-8 4-15-3-5-5Z', fill, 3));
const marks = {
  orbit:
    dot(100, 103, 23, '#7770e7', 4) +
    group('rotate(-27 100 103)', path('M78 98C37 102 48 118 100 117S163 102 122 98Q149 108 100 109T78 98', gold, 3)) +
    dot(93, 92, 5, ivory),
  bolt: path('M101 68 75 110H98L89 139 126 94H103L118 68Z', '#fff281', 4),
  magic: star(100, 101, 28, '#fff180') + sparkle(131, 74, 0.9) + sparkle(74, 90, 0.65),
  trail:
    path(
      'M92 127V109Q68 108 68 92Q68 84 78 87Q81 96 92 96V77Q100 61 108 77V107Q120 108 119 95Q127 86 132 95Q134 120 108 120V127Z',
      '#2fc882',
      4,
    ) + dot(99, 73, 7, pink, 3),
  moon: path('M111 73A28 28 0 1 0 128 111Q90 112 111 73Z', gold, 4) + sparkle(124, 90, 1.05) + sparkle(73, 75, 0.7),
  sheriff: dot(100, 102, 25, '#ffa744', 4) + star(100, 100, 21, '#fff5a2') + dot(100, 101, 5, '#ff9348', 2),
  golden: path('M73 80 90 98 100 74 111 98 128 80 120 121H81Z', '#ff7657', 4) + dot(100, 110, 7, ivory, 3),
};
function shell(id) {
  const [base, dark, shine, accent] = dyes[id];
  return (
    path('M100 14C131 14 166 75 166 115C166 210 34 210 34 115C34 75 69 14 100 14Z', base, 6) +
    path('M135 44C155 75 173 121 150 154C130 187 68 195 44 147C92 178 166 134 135 44Z', dark, 0) +
    path('M58 54Q100 68 142 54L149 68 129 63 116 73 100 65 84 73 71 63 51 68Z', shine, 3) +
    path(
      'M41 135 55 146 73 136 89 148 105 137 120 147 138 135 151 143 162 133 156 151 150 157 137 150 121 162 105 151 90 162 73 151 56 160 45 150Z',
      accent,
      3,
    ) +
    marks[id] +
    dot(99, 39, 7, shine) +
    dot(59, 112, 5, shine) +
    dot(139, 109, 4, shine) +
    path('M58 87Q61 78 65 74', 'none', 8, 'white') +
    path('M79 43 84 37', 'none', 7, 'white')
  );
}
const side = (s) => s + group('translate(200 0) scale(-1 1)', s);
function costume(id) {
  switch (id) {
    case 'orbit':
      return (
        path('M61 71Q44 21 73 33L97 60Q110 18 143 33L138 70Z', '#9aefff') +
        dot(136, 28, 12, teal, 4) +
        dot(61, 30, 11, teal, 4)
      );
    case 'bolt':
      return (
        path('M50 72C46 6 153 6 150 72Z', gold) +
        path('M86 46V23Q98 13 113 23V46', gold) +
        path('M43 58Q100 47 157 58L161 71Q100 63 39 71Z', '#ff9e38') +
        dot(100, 51, 17, ivory, 4) +
        path('M102 39 92 54H100L98 64 109 49H101L105 39Z', '#ff7143', 2)
      );
    case 'magic':
      return group(
        'rotate(-7 100 50)',
        path('M52 65Q99-1 148 23Q126 35 143 68Z', '#8251d6') +
          path('M25 67Q91 47 173 64Q189 79 117 74T25 67Z', '#ba8fff') +
          star(144, 26, 13) +
          star(105, 44, 10) +
          sparkle(85, 53, 0.6),
      );
    case 'trail':
      return (
        path('M100 58Q95 9 54 16Q51 56 100 58ZM100 58Q98 20 144 25Q139 60 100 58Z', '#60da80') +
        group(
          'translate(102 46)',
          [0, 72, 144, 216, 288].map((a) => group(`rotate(${a})`, dot(0, -14, 11, pink, 3))).join('') +
            dot(0, 0, 10, gold, 3),
        )
      );
    case 'moon':
      return (
        path('M40 77Q35 45 49 32Q61 33 76 57M160 77Q165 45 151 32Q139 33 124 57', '#9475ee') +
        group('translate(5 -60) scale(.93)', marks.moon)
      );
    case 'sheriff':
      return group(
        'rotate(-7 100 52)',
        path('M54 68Q60 5 88 22Q100 30 112 22Q144 5 146 68Z', '#eea34f') +
          path('M55 45H145V61H55Z', '#9c4460') +
          path('M21 45Q50 63 105 57T179 45Q177 84 106 71T21 45Z', gold) +
          star(102, 54, 15, ivory),
      );
    case 'golden':
      return group(
        'translate(-34 -79) scale(1.34)',
        marks.golden + dot(73, 80, 5, ivory, 3) + dot(100, 74, 5, ivory, 3) + dot(128, 80, 5, ivory, 3),
      );
  }
}
function hatchling(id) {
  const [base, dark, shine, accent] = dyes[id];
  const eye = dot(76, 92, 17, ivory, 4) + dot(78, 93, 12, ink) + dot(74, 89, 4.5, 'white') + dot(83, 98, 2.4, 'white');
  const wink = path('M63 93Q73 80 88 92', 'none', 6);
  const eyes =
    id === 'moon'
      ? side(path('M62 88Q75 104 88 88', 'none', 6))
      : id === 'magic'
        ? side(star(75, 90, 16))
        : id === 'bolt' || id === 'sheriff'
          ? eye + group('translate(200 0) scale(-1 1)', wink)
          : side(eye);
  const wings = side(path('M50 150Q12 136 14 95L34 111 34 88 58 128', shine));
  return (
    wings +
    path('M44 120C31 7 170 7 156 120Q147 174 100 175Q53 174 44 120Z', id === 'golden' ? pink : base, 6) +
    side(
      path('M53 109Q56 99 71 106Q78 116 63 117Q49 117 53 109Z', '#ff91a4', 0) +
        path('M59 111 62 108M65 112 68 109', 'none', 2.4, ivory),
    ) +
    eyes +
    path('M88 106Q100 110 112 106Q110 122 100 122Q90 122 88 106Z', ink, 3) +
    path('M94 116Q100 112 106 116Q101 124 94 116', pink, 0) +
    costume(id) +
    path('M37 121 68 139 83 126 103 144 128 127 141 140 163 120C158 215 39 210 37 121Z', shine, 6) +
    path('M49 149Q102 190 152 146Q138 186 100 186Q59 184 49 149', accent, 0) +
    star(100, 163, 13, id === 'golden' ? gold : dark) +
    side(dot(55, 136, 13, base, 4) + path('M50 134 54 131', 'none', 3, ivory)) +
    sparkle(26, 79, 1.2, gold) +
    sparkle(177, 70, 0.85, shine)
  );
}
const wrap = (body, box = '0 0 200 200', attr = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round" ${attr}>${body}</svg>`;
export function egg(id) {
  return wrap(shell(id), undefined, 'aria-hidden="true" class="egg"');
}
export function sticker(id) {
  const art = hatchling(id);
  const edge = art
    .replace(/stroke="[^"]+"/g, 'stroke="white"')
    .replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${Number(n) + 7}"`);
  return wrap(
    '<title>Rattlify · ' +
      id +
      '</title><metadata>© 2026 HiradEmami · https://hirademami.github.io/rattlify/ · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/</metadata>' +
      edge +
      art,
    '-4 -4 208 208',
    'width="1024" height="1024"',
  );
}
export const panorama = wrap(
  '<circle cx="314" cy="147" r="118" fill="#9469d5"/><circle cx="314" cy="147" r="100" fill="#ffb689"/>' +
    group(
      'translate(147 6) rotate(-8 127 135) scale(.55)',
      portrait([0, 0, 1, 0, 0, 5]).replaceAll('="2048"', '="512"'),
    ) +
    path('M24 220Q205 191 413 215L448 240H2Z', '#653d8b', 0) +
    group('translate(56 84) rotate(-12 78 72) scale(.73)', shell('golden')) +
    path('M48 193Q135 220 225 191L203 225H65Z', '#ba5931', 6) +
    path('M55 208 83 196M75 217 98 206M118 216 160 209M170 214 195 206M207 204 221 195', 'none', 7, '#f99e41') +
    sparkle(64, 92, 1.6) +
    sparkle(92, 75, 0.87, gold) +
    sparkle(150, 37, 1.09) +
    sparkle(393, 62, 1.5, gold) +
    sparkle(430, 86, 0.88) +
    group('translate(68 -44) scale(.88)', marks.moon),
  '0 0 460 234',
  'class="ranger" aria-hidden="true"',
);

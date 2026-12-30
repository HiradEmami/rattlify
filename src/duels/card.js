// Render from the self-contained arena SVG. No uploaded data, external
// image requests, or user-supplied strings go into a duel card.
export async function showCard(headline, lines, winnerIndex) {
  const canvas = document.querySelector('#canvas');
  const button = document.querySelector('#save');
  const error = document.querySelector('#error');
  const picture = document.querySelector('#picture');
  canvas.setAttribute('aria-label', [headline, ...lines.flat()].join(' · '));
  canvas.hidden = error.hidden = true;
  button.disabled = true;
  picture.showModal();
  try {
    const image = new Image();
    image.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(new XMLSerializer().serializeToString(document.querySelector('.sunset')));
    await image.decode();
    await document.fonts.ready;
    const c = canvas.getContext('2d');
    const fonts = getComputedStyle(document.documentElement);
    const head = fonts.getPropertyValue('--head');
    const text = fonts.getPropertyValue('--text');
    const dark = '#2a153d',
      cream = '#fff8e9',
      gold = '#ffd050';
    function box(x, y, w, h, r, fill) {
      c.fillStyle = fill;
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    }
    function caption(value, x, y, size, color, width, family = text, dir = document.documentElement.dir || 'ltr') {
      c.fillStyle = color;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.direction = dir;
      c.font = '800 ' + size + 'px ' + family;
      c.fillText(value, x, y, width);
    }
    box(0, 0, 1200, 840, 0, dark);
    box(12, 12, 1176, 816, 36, gold);
    box(17, 17, 1166, 806, 32, dark);
    caption(T.title, 600, 76, 71, cream, 1090, head);
    c.drawImage(image, 24, 132, 1152, 348);
    for (let i = 0; i < 2; i++) {
      const center = 312 + i * 576;
      const [name, hits, stamp] = lines[i];
      const wins = i === winnerIndex;
      box(center - 260, 436, 520, 165, 27, wins ? gold : cream);
      box(center - 170, 407, 340, 65, 26, i ? '#006356' : '#a41452');
      caption(name, center, 439, 38, '#fff', 300, head);
      caption(hits, center, 512, 44, dark, 480);
      caption(stamp, center, 564, 35, dark, 460, text, 'ltr');
    }
    caption(headline, 600, 674, 71, gold, 1070, head);
    caption(T.address, 600, 751, 30, cream, 1090, text, 'ltr');
    const credit =
      document.querySelector('.byline .author').textContent +
      ' · ' +
      document.querySelector('.byline [rel=license]').textContent;
    caption('Rattlify · ' + credit, 600, 792, 23, '#f3d9ee', 1090, text, 'ltr');
    const url = canvas.toDataURL('image/png');
    button.onclick = () => {
      const save = document.createElement('a');
      save.href = url;
      save.download = 'rattlify-duel.png';
      save.click();
    };
    canvas.hidden = false;
    button.disabled = false;
  } catch {
    error.hidden = false;
  }
}

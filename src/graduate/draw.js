// Fit text using the same browser and fonts that paint the final page.
// The only possible break in a name is between complete graphemes.
function splitLine(text, locale) {
  const words = text.split(' ');
  const spaced = words.length > 1;
  const units = spaced
    ? words
    : typeof Intl.Segmenter === 'function'
      ? [...new Intl.Segmenter(locale, { granularity: 'grapheme' }).segment(text)].map((g) => g.segment)
      : [text];
  if (units.length < 2) return [text];
  let split = 1,
    closest = Infinity;
  for (let i = 1; i < units.length; i++) {
    const distance = Math.abs(units.slice(0, i).join(spaced ? ' ' : '').length - text.length / 2);
    if (distance < closest) {
      closest = distance;
      split = i;
    }
  }
  return [units.slice(0, split), units.slice(split)].map((line) => line.join(spaced ? ' ' : ''));
}
function drawSheet(canvas, art, { name, issued, earned, date, locale, dir, nameDir, labels, words }) {
  const c = canvas.getContext('2d', { alpha: false });
  c.setTransform(canvas.width / 1200, 0, 0, canvas.height / 848, 0, 0);
  c.drawImage(art, 0, 0, 1200, 848);
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  const ink = '#341840',
    bronze = '#844416';
  const serif = 'Georgia, "Times New Roman", serif';
  const signature = 'Georgia, "Times New Roman", system-ui, serif';
  const brand = '"Bagel Fat One", "Arial Rounded MT Bold", sans-serif';
  const lines = [];
  function paint(value, y, width, height, preferred, weight, family, color, direction = dir, multi = false) {
    c.direction = direction;
    c.fillStyle = color;
    let rows = [value],
      metrics,
      step;
    for (let size = preferred; size >= 8; size--) {
      c.font = weight + ' ' + size + 'px ' + family;
      if (multi && size === Math.round(preferred * 0.69) && c.measureText(value).width > width)
        rows = splitLine(value, locale);
      metrics = rows.map((row) => c.measureText(row));
      step = size * 1.36;
      const fits = metrics.every((m) => Math.max(m.width, m.actualBoundingBoxLeft + m.actualBoundingBoxRight) <= width);
      if (
        fits &&
        step * (rows.length - 1) +
          Math.max(...metrics.map((m) => m.actualBoundingBoxAscent + m.actualBoundingBoxDescent)) <=
          height
      )
        break;
    }
    rows.forEach((row, i) => {
      const m = metrics[i];
      const center = y + (i - (rows.length - 1) / 2) * step;
      c.fillText(row, 600, center + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, width);
    });
    lines.push(value);
  }
  paint('Rattlify', 124, 264, 75, 60, '400', brand, ink, 'ltr');
  paint(words.heading, 229, 756, 88, 65, 'bold', serif, ink);
  if (!issued) {
    c.fillStyle = '#9e164e';
    c.beginPath();
    c.roundRect(454, 285, 292, 47, 24);
    c.fill();
  }
  paint(
    issued ? words.award : words.sample,
    309,
    issued ? 760 : 262,
    36,
    28,
    'bold',
    labels,
    issued ? bronze : '#ffffff',
  );
  paint(
    name || words.name,
    390,
    869,
    96,
    72,
    'bold',
    signature,
    name ? '#a00f50' : '#986078',
    name ? nameDir : dir,
    true,
  );
  paint(
    issued ? words.statement : earned ? words.ready : words.description,
    503,
    602,
    83,
    33,
    '600',
    labels,
    ink,
    dir,
    true,
  );
  if (issued) paint(words.issued + '  ' + date, 577, 602, 43, 26, 'bold', labels, ink);
  paint(words.record, issued ? 619 : 589, 590, 39, 23, '600', labels, '#603547');
  paint(words.site, 660, 545, 44, 25, 'bold', labels, ink, 'ltr');
  return lines.join(' · ');
}

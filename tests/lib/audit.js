// Runs in the page and lists what is hard to read or to hit: text that is cut off or outside, small targets, and weak
// contrast, measured against the worst colour of a gradient.
(() => {
  const out = [],
    c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }),
    rgb = (x) => {
      c.clearRect(0, 0, 1, 1);
      c.fillStyle = '#000';
      c.fillStyle = x;
      c.fillRect(0, 0, 1, 1);
      return [...c.getImageData(0, 0, 1, 1).data];
    };
  const lum = ([r, g, b]) =>
      [r, g, b]
        .map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
        .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0),
    ratio = (a, b) => {
      const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
      return (x + 0.05) / (y + 0.05);
    };
  const wide = document.documentElement.clientWidth,
    over = document.documentElement.scrollWidth - wide;
  if (over > 0) out.push('page is ' + over + ' too wide');
  const shown = (e) =>
    e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && !e.closest('.sr,svg');
  // Match the desktop list's CSS. On a headless desktop the primary pointer can be "none".
  const compactList = innerWidth >= 1240 && !matchMedia('(pointer: coarse)').matches;
  for (const e of document.querySelectorAll('body *')) {
    if (!shown(e)) continue;
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const r = e.getBoundingClientRect(),
      name = e.tagName + '.' + e.className + ' ' + e.textContent.trim().slice(0, 30);
    if (own) {
      // Only the moving copy of a headline can extend past the viewport.
      // Keep auditing contrast, hit areas and the complete stationary list.
      if ((r.left < -1 || r.right > wide + 1) && !e.closest('.bulletin .wire[aria-hidden="true"] .roll'))
        out.push('outside ' + name);
      let b = e,
        stops = null,
        half = [];
      while (b && !stops) {
        const s = getComputedStyle(b);
        if (s.backgroundImage.includes('gradient') && !b.matches('li'))
          stops = (s.backgroundImage.match(/(rgba?|color|oklch)\([^)]*\)/g) || []).map(rgb);
        else {
          const q = rgb(s.backgroundColor);
          if (q[3] === 255) stops = [q];
          else if (q[3] > 0) half.push(q);
        }
        b = b.parentElement;
      }
      stops = (stops || [[255, 255, 255, 255]]).map((s) =>
        half.reduceRight((u, h) => u.map((v, i) => (i < 3 ? v * (1 - h[3] / 255) + (h[i] * h[3]) / 255 : 255)), s),
      );
      const fs_ = parseFloat(getComputedStyle(e).fontSize),
        need = fs_ >= 24 || (fs_ >= 18.66 && +getComputedStyle(e).fontWeight >= 700) ? 3 : 4.5,
        k = Math.min(...stops.map((s) => ratio(rgb(getComputedStyle(e).color), s)));
      if (k < need) out.push('contrast ' + k.toFixed(2) + ' ' + name);
    }
    if (
      e.matches('a,button,input:not([type=search]),.card') &&
      !e.matches('p a,.card input,.way a') &&
      (r.height < (compactList && e.matches('#parts .to') ? 24 : 43.5) || r.width < (innerWidth < 400 ? 30 : 40))
    )
      out.push('small ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + name);
    if (
      e.scrollWidth > e.clientWidth + 1 &&
      e.clientWidth &&
      getComputedStyle(e).overflowX !== 'visible' &&
      !e.matches('input,.stage,.way,.top,body,html,.bulletin .wire[aria-hidden="true"]')
    )
      out.push('cut ' + name);
  }
  return out;
})();

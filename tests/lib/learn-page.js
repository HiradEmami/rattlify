// Runs in the page of the course. tests/learn.mjs uses it to look at every lesson in turn.
window.course = (() => {
  const $ = (selector, inside = document) => inside.querySelector(selector);
  const $$ = (selector, inside = document) => [...inside.querySelectorAll(selector)];
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const pages = ['home', ...$$('.lesson').map((lesson) => lesson.id)];
  const currentPage = () => $('.lesson:not([hidden])') ?? $('#home');
  const isShown = (element) => element.checkVisibility(); // also false for what lies in something closed
  const nameOf = (element) => `${element.tagName}.${element.className} "${element.textContent.trim().slice(0, 30)}"`;

  // Opens the overview and every lesson, and collects what check() returns for each
  async function onEveryPage(check, ms = 15) {
    const found = [];
    for (const id of pages) {
      location.hash = id;
      await wait(ms);
      for (const problem of check(id)) found.push(`${id}: ${problem}`);
    }
    return found;
  }

  // Is this, and only this, page open, and does everything around it say so?
  function isOpen(id) {
    const problems = [];
    const isHome = id === 'home';
    const shown = $$('#home h1, .lesson h1')
      .filter(isShown)
      .map((title) => title.closest('[id]').id);
    if (shown.join() !== id) problems.push(`shown: ${shown}`);
    const title = isHome ? 'Learn Rattle' : `${$('h1', currentPage()).textContent} | Learn Rattle`;
    if (document.title !== title) problems.push(`title: ${document.title}`);
    if (document.activeElement !== $('h1', currentPage())) problems.push('the focus is not on its title');
    if (isHome) return problems;
    const links = $$('.side [aria-current]');
    if (links.length !== 1 || links[0].hash !== `#${id}`) problems.push('the list at the side shows another lesson');
    if (!links[0]?.closest('details').open) problems.push('its section in the list is closed');
    return problems;
  }

  // Elements that slide sideways on purpose
  const MAY_SLIDE = '.scroll, .scroll *, pre[tabindex], pre[tabindex] *, svg, svg *';

  // Is something wider than the screen, cut off, or on top of something else?
  function doesNotFit() {
    const problems = [];
    for (const details of $$('details', currentPage())) details.open = true; // hints, solutions and reasons
    const { clientWidth, scrollWidth } = document.documentElement;
    if (scrollWidth > clientWidth) problems.push(`the page is ${scrollWidth - clientWidth} px too wide`);
    for (const element of $$('*', currentPage())) {
      if (element.matches(MAY_SLIDE) || !isShown(element)) continue;
      const box = element.getBoundingClientRect();
      if (box.left < -1 || box.right > clientWidth + 1) problems.push(`outside the screen: ${nameOf(element)}`);
      const hides = getComputedStyle(element).overflowX !== 'visible';
      if (hides && element.scrollWidth > element.clientWidth + 1) problems.push(`cut off: ${nameOf(element)}`);
    }
    const isPhone = innerWidth <= 640; // wider tables have enough room anyway
    for (const code of isPhone ? $$('code.short', currentPage()) : []) {
      if (code.getClientRects().length > 1) problems.push(`torn in two: ${code.textContent}`);
    }
    return [...problems, ...barProblems()];
  }

  function barProblems() {
    const problems = [];
    const inBar = $$('.bar > *')
      .filter((element) => element.offsetWidth)
      .map((element) => element.getBoundingClientRect())
      .sort((a, b) => a.left - b.left);
    if (inBar.some((box, i) => i && box.left < inBar[i - 1].right - 0.5)) problems.push('things in the bar overlap');
    if (inBar.at(-1).right > innerWidth) problems.push('the bar is too wide');
    const count = $('.progress span');
    const line = parseFloat(getComputedStyle(count).fontSize) * 1.3;
    if (count.offsetWidth && count.getBoundingClientRect().height > 1.7 * line) problems.push('count on two lines');
    if ($('.bar').offsetHeight > 72) problems.push(`the bar is ${$('.bar').offsetHeight} px high`);
    return problems;
  }

  // ---- Contrast of all texts, measured against the weakest colour of a gradient

  const colours = new Map();
  function rgba(css) {
    if (colours.has(css)) return colours.get(css);
    const isShare = css.startsWith('color('); // color(srgb 0.5 0.5 0.5 / 0.2)
    const numbers = css.match(/[\d.]+(e-?\d+)?/g).map(Number);
    const [r, g, b, alpha = 1] = numbers.map((value, i) => (isShare && i < 3 ? value * 255 : value));
    colours.set(css, [r, g, b, alpha]);
    return colours.get(css);
  }
  const over = (front, back) => [0, 1, 2].map((i) => front[i] * front[3] + back[i] * (1 - front[3])).concat(1);
  function luminance(colour) {
    const [r, g, b] = colour.map((value) => {
      const share = value / 255;
      return share <= 0.03928 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrast(a, b) {
    const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (light + 0.05) / (dark + 0.05);
  }
  // All colours that can be behind an element
  function backgrounds(element, known) {
    if (!element) return [[255, 255, 255, 1]];
    if (known.has(element)) return known.get(element);
    const { backgroundImage, backgroundColor } = getComputedStyle(element);
    const own = rgba(backgroundColor);
    let behind;
    if (backgroundImage.includes('gradient')) behind = backgroundImage.match(/rgba?\([^)]+\)/g).map(rgba);
    else if (own[3] === 1) behind = [own];
    else behind = backgrounds(element.parentElement, known).map((back) => over(own, back));
    known.set(element, behind);
    return behind;
  }
  function weakTexts() {
    const weak = new Set();
    const known = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.data.trim();
      const element = walker.currentNode.parentElement;
      if (!text || element.closest('svg, script, style')) continue;
      const { color, fontSize, fontWeight } = getComputedStyle(element);
      const size = parseFloat(fontSize);
      const isLarge = size >= 24 || (size >= 18.66 && fontWeight >= 700);
      for (const back of backgrounds(element, known)) {
        const found = contrast(over(rgba(color), back), back);
        if (found < (isLarge ? 3 : 4.5)) weak.add(`${found.toFixed(2)} ${nameOf(element)}`);
      }
    }
    return [...weak];
  }

  // The first line of text below the bar, the one that has to stay where it is
  function firstLine() {
    const bar = $('.bar').offsetHeight;
    return $$('h1, h2, p, li, figure, tr, legend, label, summary, footer', currentPage()).find(
      (line) => !line.closest('.fact') && isShown(line) && line.getBoundingClientRect().bottom > bar,
    );
  }

  return { onEveryPage, isOpen, doesNotFit, weakTexts, firstLine, wait };
})();

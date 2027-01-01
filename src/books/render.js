// Evaluated by the local typesetter. Neither edition contains JavaScript.
(async () => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  function node(tag, cls = '', html = '') {
    const e = document.createElement(tag);
    e.className = cls;
    e.innerHTML = html;
    return e;
  }
  const site = document.body.dataset.course;
  const counts = {
    questions: all('form.q').length,
    exercises: all('.try').length,
    samples: all('figure.code').length,
    tables: all('table').length,
  };
  const samples = () =>
    all('pre code')
      .map((e) => e.textContent)
      .join('');

  all('button,.score').forEach((e) => e.remove());
  for (const l of all('.lesson')) {
    const answers = $('article.answers[data-part="' + l.dataset.part + '"]');
    const number = $('.index', l).textContent;
    let n = 0;
    for (const d of all('details', l)) {
      const q = d.closest('form');
      const summary = $('summary', d);
      const name = number + '.' + ++n;
      const back = 'q-' + number + '-' + n;
      const target = 'a-' + number + '-' + n;
      const jump = node('a', 'jump');
      jump.href = '#' + target;
      jump.id = back;
      jump.textContent = summary.textContent + '  ·  ' + name;
      const head = node('h3', 'back');
      head.id = target;
      const link = node('a');
      link.href = '#' + back;
      link.textContent = name + '   /   ' + l.dataset.title;
      head.append(link);
      answers.append(head);
      summary.remove();
      answers.append(...($('.sheet', d) || d).children);
      if (q) {
        const problem = node('div', 'problem');
        problem.append(node('p', '', name + ' &nbsp; ' + $('legend', q).innerHTML));
        const choices = node('ol');
        for (const s of all('label > span', q)) choices.append(node('li', '', s.innerHTML));
        problem.append(choices, jump);
        q.replaceWith(problem);
      } else d.replaceWith(jump);
    }
    for (const s of all('.try,.quiz', l)) {
      $('h2', s).className = s.className + '-title';
      s.replaceWith(...s.children);
    }
  }
  all('.answers')
    .filter((e) => e.children.length === 2)
    .forEach((e) => e.remove());
  all('code,pre').forEach((e) => (e.dir = 'ltr'));
  all('[style]').forEach((e) => e.removeAttribute('style'));
  all('.scroll').forEach((e) => {
    e.removeAttribute('tabindex');
    e.removeAttribute('role');
    e.removeAttribute('aria-label');
  });
  // Only material outside the preview goes back to the full course.
  for (const a of all('a')) {
    const h = a.getAttribute('href');
    if (h.startsWith('#') && !document.getElementById(h.slice(1)) && document.body.dataset.sample === 'true')
      a.href = site + h;
    else if (!h.startsWith('https://') && (!h.startsWith('#') || !document.getElementById(h.slice(1))))
      throw Error('Unresolved link ' + h);
  }
  const units = all('article');
  const serializer = new XMLSerializer();
  const pieces = units.map((u) => {
    const e = u.cloneNode(true),
      { id, className: kind } = u;
    let qr;
    if (kind === 'cover') e.innerHTML = '<img class="front" src="cover.png" alt="Rattlify"/>';
    if (kind === 'chapter') {
      $('svg', e).replaceWith(Object.assign(node('img', 'plate'), { alt: '', src: id + '.png' }));
      const image = $('.online img', e);
      qr = image.getAttribute('src').split(',')[1];
      image.src = id + '.gif';
    }

    delete e.dataset.title;
    delete e.dataset.part;
    return { id, kind, label: u.dataset.title, part: +u.dataset.part, qr, xml: serializer.serializeToString(e) };
  });
  const before = samples();
  if (all('button,details,form,input,script').length || all('pre code').length !== counts.samples)
    throw Error('Unsupported interactive content');
  await Promise.all(all('img').map((i) => i.decode()));
  await document.fonts.ready;
  const heading = $('.jacket h1');
  for (let size = 46; heading.scrollWidth > heading.clientWidth && size >= 22; size--)
    heading.style.fontSize = size + 'px';
  const brand = $('.logo');
  if (
    heading.scrollWidth > heading.clientWidth ||
    brand.scrollWidth > brand.clientWidth ||
    $('.jacket').offsetHeight > 355
  )
    throw Error('Cover text exceeds its frame');
  const book = $('main');
  book.remove();
  const pages = [];
  const toc = $('.contents', book).dataset.title;
  function sheet(u, first) {
    const page = node('div', 'page ' + u.className);
    if (first) page.id = u.id;
    page.dataset.unit = u.id;
    if (u.lang) {
      page.lang = u.lang;
      page.dir = u.dir;
    }
    const top = node('header', '', '<a dir="ltr" href="#contents">Rattlify</a><span></span>');
    $('span', top).textContent = u.dataset.title;
    const foot = node('footer', '', '<a href="#contents"></a><strong dir="ltr"></strong>');
    $('a', foot).textContent = toc;
    $('strong', foot).textContent = String(pages.length + 1);
    const flow = node('div', 'flow');
    page.append(top, flow, foot);
    document.body.append(page);
    pages.push(page);
    return flow;
  }
  const overflow = (f) => f.lastElementChild.getBoundingClientRect().bottom > f.getBoundingClientRect().bottom + 0.4;
  function split(el, flow) {
    const code = el.matches('.code'),
      table = el.matches('.scroll');
    if (!code && !table) return;
    const selector = code ? 'pre code' : 'tbody';
    const first = $(selector, el);
    if (first.children.length < 3) return;
    const rest = el.cloneNode(true);
    const second = $(selector, rest);
    second.replaceChildren();
    while (first.children.length > 0 && overflow(flow)) second.prepend(first.lastElementChild);
    if (first.children.length < 2) {
      first.append(...second.children);
      return;
    }
    if (code) {
      const start = Number($('pre', el).style.getPropertyValue('--start')) || 0;
      $('pre', rest).style.setProperty('--start', start + first.children.length);
    }
    return rest;
  }
  // Measure real glyphs, keep headings with the next block and split large
  // listings at line boundaries. Repeated captions and headers keep context.
  for (const u of units) {
    if (u.className === 'cover') {
      u.classList.add('page');
      document.body.append(u);
      pages.push(u);
      continue;
    }
    const fixed = u.matches('.chapter,.contents');
    let flow = sheet(u, true);
    const firstPage = pages.length - 1;
    const queue = [...u.children];
    while (queue.length) {
      const el = queue.shift();
      flow.append(el);
      if (!overflow(flow)) continue;
      if (fixed) {
        const size = parseFloat(getComputedStyle(flow).fontSize);
        if (size < 14) throw Error('Too much content on ' + u.id);
        flow.style.fontSize = size - 1 + 'px';
        flow.classList.add('compact');
        if (!overflow(flow)) continue;
        throw Error('Overflow ' + u.id + ' ' + el.textContent.slice(0, 40));
      }
      if (el.offsetHeight > flow.clientHeight || el.offsetHeight > 420) {
        const rest = split(el, flow);
        if (rest) {
          queue.unshift(rest);
          flow = sheet(u, false);
          continue;
        }
      }
      el.remove();
      if (!flow.children.length) throw Error('Unbreakable block ' + u.id + ' ' + el.outerHTML.slice(0, 140));
      queue.unshift(el);
      while (flow.lastElementChild?.matches('h1,h2,h3,.label')) {
        const title = flow.lastElementChild;
        title.remove();
        queue.unshift(title);
      }
      if (!flow.children.length) throw Error('Heading does not fit ' + u.id);
      flow = sheet(u, false);
    }
    // Pull a little context across the break instead of leaving a link or
    // the last quiz question alone on a nearly empty page.
    if (!fixed && pages.length - 1 > firstPage) {
      const previous = $('.flow', pages.at(-2));
      const used = (f) => f.lastElementChild.getBoundingClientRect().bottom - f.getBoundingClientRect().top;
      while (used(flow) < flow.clientHeight * 0.35 && previous.children.length > 1) {
        const group = [previous.lastElementChild];
        while (group[0].previousElementSibling?.matches('h1,h2,h3,.label'))
          group.unshift(group[0].previousElementSibling);
        if (previous.children.length === group.length) break;
        flow.prepend(...group);
        if (overflow(flow) || used(previous) < previous.clientHeight * 0.43) {
          previous.append(...group);
          break;
        }
      }
    }
  }
  pages.forEach((p, i) => (p.dataset.page = i + 1));
  for (const a of all('a.row')) $('.folio', a).textContent = document.getElementById(a.hash.slice(1)).dataset.page;
  // Code can move with an answer. Compare the entire sequence after the
  // move and through any pagination splits before sending it to the printer.
  if (before !== samples()) throw Error('A listing changed while paginating');
  const problems = [];
  for (const p of pages.slice(1)) {
    const flow = $('.flow', p);
    const box = flow.getBoundingClientRect();
    if (!flow.children.length || overflow(flow)) problems.push('Vertical ' + p.dataset.unit + ' ' + p.dataset.page);
    for (const e of all('.flow *:not(svg,svg *)', p)) {
      if (e.matches('wbr') || !e.getClientRects().length) continue;
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < box.left - 2 || r.right > box.right + 2))
        problems.push('Horizontal ' + p.dataset.unit + ' ' + e.tagName + ' ' + e.textContent.slice(0, 35));
    }
  }
  if (problems.length) throw Error(problems.length + ' layout errors ' + problems.slice(0, 6).join(' / '));
  if (document.fonts.status !== 'loaded') await document.fonts.ready;
  if ([...document.fonts].some((f) => f.status === 'error')) throw Error('A book font could not load');
  const clip = (e) => {
    const { x, y, width, height } = e.getBoundingClientRect();
    return { x, y, width, height, scale: 2 };
  };
  return {
    pieces,
    counts,
    pages: pages.length,
    art: [
      { file: 'cover.png', clip: clip($('.cover')) },
      ...all('.chapter svg').map((e) => ({ file: e.parentElement.parentElement.id + '.png', clip: clip(e) })),
    ],
  };
})();

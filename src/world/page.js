const $ = (q) => document.querySelector(q);
const all = (q) => [...document.querySelectorAll(q)];
const edition = $('#edition');
const pins = all('.pin');
const voyage = $('#world');
const courseKey = 'rattlify.world.language';
let course, log, selected, notice;
function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    notice = T.unavailable;
    return null;
  }
}
function refresh() {
  notice = location.protocol === 'file:' ? T.onDisk : T.private;
  const code = read(courseKey);
  edition.value = typeof code === 'string' && Object.hasOwn(T.editions, code) ? code : T.first;
  course = T.editions[edition.value];
  const chunks = course.sections.map((s) => s.lessons.map((l) => l.id));
  log = journey(chunks, read('learn-rattle.closed'), read('learn-rattle.last'));
  $('#storage').textContent = notice;
  const port = position(location.hash);
  draw(port < 0 ? log.current : port);
}
function format(node, title, local = true) {
  node.textContent = title;
  node.lang = local ? course.tag : 'en';
  node.dir = local ? course.dir : 'ltr';
}
function element(tag, parent, label) {
  const el = document.createElement(tag);
  if (label !== undefined) el.textContent = label;
  parent.append(el);
  return el;
}
function chapters(start) {
  const box = $('#chapters');
  const opened = box.querySelector('details[open]')?.dataset.part;
  box.replaceChildren();
  course.sections.slice(start, start + 3).forEach(({ title, lessons }, i) => {
    const part = start + i;
    const section = log.route[part];
    const fold = element('details', box);
    fold.dataset.part = part;
    fold.name = 'chapter';
    fold.open = opened === String(part);
    const summary = element('summary', fold);
    format(element('strong', summary), title);
    const tally = element('b', summary, section.done + ' / ' + section.total);
    if (!section.next) tally.className = 'done';
    const list = element('ol', fold);
    for (const lesson of lessons) {
      const link = element('a', element('li', list));
      link.href = course.href + '#' + lesson.id;
      const done = log.closed.has(lesson.id);
      const mark = element('i', link, done ? '✓' : '');
      if (done) {
        mark.setAttribute('role', 'img');
        mark.setAttribute('aria-label', T.closed);
      } else mark.setAttribute('aria-hidden', 'true');
      format(element('span', link), lesson.title);
      element('small', link, T.time(lesson.minutes));
    }
  });
}
function draw(i) {
  selected = i;
  const island = islands[i];
  for (const link of all('.picker a[hreflang]')) {
    const page = link.getAttribute('href').split('#')[0];
    link.setAttribute('href', page + '#' + island.id);
  }
  const region = T.islands[island.id];
  const stop = log.stops[i];
  const finished = log.overall.done === log.overall.total;
  const lesson =
    course.sections.flatMap((s) => s.lessons).find((l) => l.id === stop.next) ?? course.sections[3 * i].lessons[0];
  const boat = $('.captain');
  boat.style.left = pins[i].style.getPropertyValue('--u');
  boat.style.top = pins[i].style.getPropertyValue('--v');
  const land = all('[data-land]'),
    flags = all('[data-flag]');
  pins.forEach((pin, j) => {
    const step = log.stops[j];
    land[j].classList.toggle('raised', i === j);
    flags[j].style.display = step.next ? 'none' : '';
    pin.setAttribute('aria-pressed', j === i);
    pin.setAttribute('aria-label', T.islands[islands[j].id].name + ', ' + T.progress(step.done, step.total));
    pin.querySelector('i').hidden = !!step.next;
    if (j === log.current && !finished) pin.setAttribute('aria-current', 'step');
    else pin.removeAttribute('aria-current');
  });
  for (const path of all('[data-leg]')) path.classList.toggle('sailed', !log.stops[path.dataset.leg].next);
  all('.meter i').forEach((el, j) => {
    el.parentElement.style.flexGrow = log.stops[j].total;
    el.style.width = (100 * log.stops[j].done) / log.stops[j].total + '%';
  });
  $('#score').textContent = T.progress(log.overall.done, log.overall.total);
  $('#guide').textContent = finished
    ? T.finished
    : i === 0 && !log.overall.done
      ? T.intro
      : region.name + ' · ' + T.progress(stop.done, stop.total);
  $('#return').hidden = finished || i === log.current;
  $('#number').textContent = stop.next ? T.island(i + 1, islands.length) : '✓ ' + T.complete;
  $('#region').textContent = region.name;
  $('#goal').textContent = region.goal;
  $('#resume').href = course.href + '#' + lesson.id;
  $('#resume small').textContent =
    (!stop.next ? T.review : stop.done || stop.next !== course.sections[3 * i].lessons[0].id ? T.resume : T.start) +
    ' · ' +
    T.time(lesson.minutes);
  format($('#resume strong'), lesson.title);
  $('#passport').href = course.passport;
  $('#diploma').href = course.graduation;
  $('#diploma').hidden = !finished;
  chapters(3 * i);
  for (const a of all('[data-trip]')) {
    const key = a.dataset.trip;
    a.hidden = !island.trips.includes(key);
    const trip = course.stops[key];
    a.href = trip.href;
    format(a.querySelector('span'), trip.title, trip.available);
    if (!trip.available) element('small', a.querySelector('span'), T.english);
  }
  $('#manual').hidden = true;
  $('#copy span').textContent = T.copy;
  voyage.hidden = false;
}
function choose(i) {
  const index = (i + islands.length) % islands.length;
  const hash = '#' + islands[index].id;
  if (location.hash !== hash) location.hash = hash;
  else draw(index);
}
for (const pin of pins) {
  pin.onclick = () => choose(Number(pin.dataset.island));
  pin.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const index = Number(pin.dataset.island);
    const target =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? pins.length - 1
          : (index + (['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1) + pins.length) % pins.length;
    pins[target].focus({ preventScroll: true });
    choose(target);
  };
}
$('#previous').onclick = () => choose(selected - 1);
$('#next').onclick = () => choose(selected + 1);
$('#return').onclick = () => choose(log.current);
edition.onchange = () => {
  course = T.editions[edition.value];
  try {
    localStorage.setItem(courseKey, JSON.stringify(edition.value));
  } catch {
    $('#storage').textContent = T.unavailable;
  }
  draw(selected);
};
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try {
    localStorage.setItem('learn-rattle.theme', JSON.stringify(root.dataset.theme));
  } catch {}
};
$('#copy').onclick = async () => {
  const index = selected;
  const path = location.protocol === 'file:' ? T.canonical : location.origin + location.pathname;
  const url = path + '#' + islands[index].id;
  try {
    await navigator.clipboard.writeText(url);
    if (selected === index) $('#copy span').textContent = T.copied;
  } catch {
    if (selected !== index) return;
    const manual = $('#manual');
    manual.value = url;
    manual.hidden = false;
    manual.focus();
    manual.select();
  }
};
for (const type of ['click', 'focusin'])
  document.addEventListener(type, (event) => {
    const menu = $('.picker[open]');
    if (menu && !menu.contains(event.target)) menu.open = false;
  });
addEventListener('keydown', (e) => {
  const menu = $('.picker[open]');
  if (e.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
addEventListener('storage', (e) => {
  if (!e.key || [courseKey, 'learn-rattle.closed', 'learn-rattle.last'].includes(e.key)) refresh();
});
addEventListener('pageshow', (e) => {
  if (e.persisted) refresh();
});
addEventListener('hashchange', () => draw(position(location.hash) === -1 ? log.current : position(location.hash)));
$('.course').hidden = edition.options.length < 2;
refresh();

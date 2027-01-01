// The news also has a still, keyboard-accessible edition in the disclosure.
// Keep one set of four real links on screen. Every destination is also below the tour.
function runTour(labels) {
  const strip = document.querySelector('.bulletin');
  const front = document.querySelector('.first');
  const news = strip.querySelector('.headlines');
  const switches = strip.querySelector('.switches');
  const motion = switches.querySelector('.motion');
  const dots = switches.querySelector('.pages');
  const status = strip.querySelector('[role=status]');
  const wire = strip.querySelector('.wire');
  const roll = wire.firstElementChild;
  // The viewport and its edge fades stay still. Only the repeated headlines move.
  const track = document.createElement('div');
  track.className = 'track';
  roll.replaceWith(track);
  track.append(roll);
  const slides = [
    front.querySelector('.ways'),
    ...[...strip.querySelectorAll('template')].map((t) => t.content.firstElementChild),
  ];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const rtl = document.dir === 'rtl';
  let position = 0,
    paused = reduce.matches,
    visible = true,
    timer,
    marquee;
  const over = new Set();
  const updateLabel = () => {
    const text = paused ? labels.play : labels.pause;
    motion.setAttribute('aria-label', text);
    motion.title = text;
    motion.classList.toggle('still', paused);
    dots.setAttribute('aria-label', labels.count(position + 1, slides.length));
    [...dots.children].forEach((dot, i) => dot.classList.toggle('current', i === position));
  };
  function schedule() {
    clearTimeout(timer);
    const stop = paused || !visible || document.hidden || news.open;
    if (marquee) {
      if (stop || over.has(wire)) marquee.pause();
      else if (marquee.playState !== 'running') marquee.play();
    }
    if (!stop && !over.has(front)) timer = setTimeout(() => move(1, false), 12000);
    updateLabel();
  }
  function move(step, manual = true) {
    const before = slides[position];
    position = (position + step + slides.length) % slides.length;
    const after = slides[position];
    before.replaceWith(after);
    if (!reduce.matches && after.animate) after.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 280 });
    if (manual) {
      paused = true;
      status.textContent =
        labels.count(position + 1, slides.length) +
        ' · ' +
        [...after.querySelectorAll('h2')].map((h) => h.textContent).join(', ');
    }
    schedule();
  }
  function loop() {
    if (!roll.animate) return;
    const width = roll.getBoundingClientRect().width;
    if (!width) return;
    marquee?.cancel();
    track.replaceChildren(roll);
    for (let i = 0; i < Math.ceil(wire.clientWidth / width); i++) track.append(roll.cloneNode(true));
    marquee = track.animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${width}px)` }], {
      duration: width * 24,
      iterations: Infinity,
    });
    schedule();
  }
  // Mouse hover stops the relevant motion. Keyboard use, a swipe or manual paging
  // stops both until the reader chooses Play again.
  front.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (e.target.closest('.ways,.switches')) over.add(front);
    else over.delete(front);
    if (wire.contains(e.target)) over.add(wire);
    else over.delete(wire);
    schedule();
  });
  front.addEventListener('pointerleave', () => {
    over.clear();
    schedule();
  });
  front.addEventListener('focusin', (e) => {
    if (e.target !== motion && e.target.closest('.ways,.switches,.headlines')) {
      paused = true;
      schedule();
    }
  });
  switches.querySelector('.next').onclick = () => move(1);
  switches.querySelector('.prev').onclick = () => move(-1);
  motion.onclick = () => {
    paused = !paused;
    over.clear();
    schedule();
  };
  switches.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      move((e.key === 'ArrowLeft') === rtl ? 1 : -1);
    }
  });
  let touch;
  front.addEventListener('pointerdown', (e) => {
    if (e.isPrimary && e.pointerType !== 'mouse' && e.target.closest('.ways')) {
      touch = e;
      paused = true;
      schedule();
    }
  });
  front.addEventListener('pointercancel', () => {
    touch = null;
  });
  // A fast horizontal flick can otherwise start a browser fling and consume
  // the first tap on the next board. Leave scrolling and pinching alone.
  for (const slide of slides) {
    slide.addEventListener(
      'touchmove',
      (e) => {
        if (!touch || e.touches.length !== 1 || !e.cancelable) return;
        const finger = e.touches[0];
        const dx = Math.abs(finger.clientX - touch.clientX);
        if (dx > 6 && dx > 2 * Math.abs(finger.clientY - touch.clientY)) e.preventDefault();
      },
      { passive: false },
    );
  }
  front.addEventListener('pointerup', (e) => {
    if (!touch || touch.pointerId !== e.pointerId) return;
    const dx = e.clientX - touch.clientX,
      dy = e.clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) {
      move(dx < 0 !== rtl ? 1 : -1);
    }
  });
  news.ontoggle = schedule;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.headlines summary')) news.open = false;
  });
  document.addEventListener('focusin', (e) => {
    if (!news.contains(e.target)) news.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && news.open) {
      news.open = false;
      news.querySelector('summary').focus();
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener('change', () => {
    paused = reduce.matches;
    schedule();
  });
  if ('IntersectionObserver' in window)
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(strip);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(loop);
    observer.observe(roll);
    observer.observe(wire);
  } else window.addEventListener('resize', loop);
  switches.hidden = false;
  loop();
  schedule();
}

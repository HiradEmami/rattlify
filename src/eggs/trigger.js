// Listen only to actions in the host activity. Page loads and URL changes do
// not award anything. A discovery remains optional until the egg is tapped.
function watch(page, reveal) {
  if (page === 'search') {
    document.querySelector('#query').addEventListener('input', (event) => {
      if (!event.isComposing && /^(?:42|٤٢|۴۲|४२|৪২|๔๒|௪௨|౪౨)$/.test(event.target.value.trim().normalize('NFKC')))
        reveal();
    });
  } else if (page === 'start') {
    let repairs = 0;
    document.querySelector('.try button').addEventListener('click', () => {
      if (!document.querySelector('.try').classList.contains('broken') && ++repairs % 2 === 0) reveal();
    });
  } else if (page === 'studio') {
    document.querySelector('#editor').addEventListener('click', (e) => {
      if (!e.target.closest('#hat button,#prop button')) return;
      if (
        document.querySelector('#hat button:nth-child(2)[aria-pressed=true]') &&
        document.querySelector('#prop button:nth-child(3)[aria-pressed=true]')
      )
        reveal();
    });
  } else if (page === 'puzzles') {
    const step = sequence([1, 3, 2, 1]);
    document.querySelector('.planks').addEventListener(
      'click',
      (e) => {
        const a = e.target.closest('a');
        if (a && step([...document.querySelectorAll('.planks a')].indexOf(a) + 1)) reveal();
      },
      true,
    );
  } else if (page === 'learn') {
    let switches = 0;
    window.addEventListener('hashchange', () => {
      switches = 0;
    });
    document.querySelector('.theme').addEventListener('click', () => {
      if (location.hash === '#first-contract' && ++switches % 2 === 0) reveal();
    });
  } else if (page === 'passport') {
    const step = sequence(['trail', 'sheriff']);
    document.querySelector('.cover').addEventListener('click', (e) => {
      const tile = e.target.closest('[data-stamp]');
      if (tile && step(tile.dataset.stamp))
        document.querySelector('#detail').addEventListener('close', reveal, { once: true });
    });
  }
}
function offer(prize) {
  const { id, page } = prize;
  const host = document.createElement('div');
  host.className = 'egg-offer';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = prize.html;
  const ask = root.querySelector('button');
  const link = root.querySelector('a');
  const note = root.querySelector('p');
  const art = root.querySelector('div');
  const dismiss = root.querySelector('.dismiss');
  let claimed = false;
  const reveal = () => {
    if (host.isConnected || claimed || found(id)) return;
    document.body.append(host);
    note.textContent = prize.title;
  };
  ask.onclick = () => {
    claimed = true;
    const store = collect(id);
    const temporary = location.protocol === 'file:' || !store;
    if (temporary) {
      link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(link.querySelector('svg').outerHTML);
      link.download = 'Rattlify-' + id + '.svg';
      link.querySelector('span').textContent = prize.save + ' SVG';
    }
    ask.hidden = true;
    link.hidden = false;
    note.textContent = temporary || store !== 'localStorage' ? prize.temporary : prize.found;
    art.classList.add('hatched');
    link.focus({ preventScroll: true });
  };
  dismiss.onclick = () => host.remove();
  watch(page, reveal);
}

import { draw, rounds, outcomes, maxSeed, maxTicks, time, score, compare, link, readLink } from './model.js';
import { showCard } from './card.js';

const $ = (s) => document.querySelector(s);
const put = (s, value) => {
  $(s).textContent = value;
};
const lab = $('#lab').getAttribute('href');
const sides = [...document.querySelectorAll('[data-side]')];
const picks = [...document.querySelectorAll('[data-pick]')];
const picker = $('.picker');
const newSeed = () => 1 + Math.floor(Math.random() * maxSeed);
let match, phase, cards, answers, position, elapsed, started, clock, transition, locked;
const opponent = () => 1 - match.host;
const player = () => (match.results.length ? opponent() : match.host);
const outcome = () => compare(match.results[0], match.results[1]);
const winner = () => (outcome() > 0 ? match.host : outcome() < 0 ? opponent() : null);
const stats = (i) => match.results[i === match.host ? 0 : 1];
const won = () => (winner() === null ? T.draw : T.won(T.characters[winner()]));
function stage(name) {
  phase = name;
  $('main').dataset.phase = phase;
  const playing = name === 'play';
  $('#match').hidden = playing;
  $('#game').hidden = !playing;
  $('.under').hidden = playing;
  document.body.classList.toggle('playing', playing);
  $('#rules').hidden = playing;
  if (picker) {
    picker.open = false;
    picker.hidden = playing;
  }
  put('.foot', playing ? T.scope : T.privacy);
}
function lobby(name) {
  stage(name);
  const host = name === 'ready',
    next = name === 'invite' || name === 'handoff';
  const sent = name === 'sent',
    final = name === 'final';
  const who = player();
  const active = final ? winner() : sent ? match.host : who;
  sides.forEach((b, i) => {
    b.disabled = !host;
    b.setAttribute('aria-pressed', String(i === active));
    b.classList.toggle('winner', final && i === active);
  });
  $('#start').hidden = !host && !next;
  $('#send').hidden = !sent && !final;
  $('#hand').hidden = !sent;
  $('#new').hidden = !sent && !final;
  $('#review').hidden = (!sent && !final) || !answers.length;
  $('#card').hidden = !final;
  $('#standings').hidden = !final;
  put('#start span', T.play(T.characters[who]));
  put('#send span', sent ? T.invite : T.compare);
  let title, detail;
  if (host) {
    title = T.challenge;
    detail = T.welcome;
  } else if (next) {
    title = name === 'handoff' ? T.handoff(T.characters[who]) : T.received(T.characters[match.host]);
    detail = name === 'handoff' ? T.passInfo : T.accept;
  } else if (sent) {
    const first = match.results[0];
    title = T.characters[match.host] + ' · ' + T.score(first.hits, rounds) + ' · ' + time(first.ticks);
    detail = T.waiting(T.characters[who]);
  } else {
    title = won();
    detail = match.results[0].hits !== match.results[1].hits ? T.byHits : outcome() ? T.byTime : T.equal;
    Array.from($('#standings').children).forEach((el, i) => {
      const { hits, ticks } = stats(i);
      el.querySelector('strong').textContent = T.score(hits, rounds);
      el.querySelector('small').textContent = T.accuracy((100 * hits) / rounds);
      el.querySelector('bdi').textContent = time(ticks);
    });
  }
  put('#title', title);
  put('#detail', detail);
}
function stop() {
  clearInterval(clock);
  clearTimeout(transition);
  locked = false;
}
function reset(entry) {
  stop();
  for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  match = entry ?? { seed: newSeed(), host: 0, results: [] };
  cards = draw(match.seed, T.deck);
  answers = [];
  lobby(['ready', 'invite', 'final'][match.results.length]);
}
function load() {
  const entry = readLink(location.hash);
  $('#bad').hidden = !location.hash || !!entry;
  reset(entry);
}
window.addEventListener('hashchange', load);
sides.forEach(
  (b, i) =>
    (b.onclick = () => {
      if (phase !== 'ready') return;
      match.host = i;
      lobby('ready');
    }),
);
function fit(node) {
  const box = node.getBoundingClientRect();
  if (box.top < 0 || box.bottom > innerHeight) node.scrollIntoView({ block: 'start', behavior: 'instant' });
}
$('#new').onclick = () => {
  const old = match;
  try {
    history.replaceState(null, '', location.href.split('#')[0]);
  } catch {}
  const seed = newSeed();
  reset({
    seed: seed === old.seed ? (seed % maxSeed) + 1 : seed,
    host: old.results.length === 2 ? opponent() : old.host,
    results: [],
  });
  $('#title').focus({ preventScroll: true });
  fit($('#match'));
};
$('#hand').onclick = () => {
  answers = [];
  lobby('handoff');
  $('#title').focus({ preventScroll: true });
  fit($('#match'));
};
function source(root, card) {
  const code = root.querySelector('pre code');
  code.replaceChildren();
  for (const word of card.code.match(/[a-z_]+\w*|\d+|[^]/gu)) {
    const cls = /^(fn|if|else)$/.test(word)
      ? 'keyword'
      : /^(u8|\d+)$/.test(word)
        ? 'num'
        : /^(requires|ensures|result)$/.test(word)
          ? 'contract'
          : '';
    if (cls) {
      const el = document.createElement('span');
      el.textContent = word;
      el.className = cls;
      code.append(el);
    } else code.append(word);
  }
  root.querySelector('.input code').textContent = card.label;
}
function tick() {
  const ms = elapsed + (locked ? 0 : performance.now() - started);
  put('#time', time(Math.min(maxTicks, Math.floor(ms / 100))));
}
function round(keyboard) {
  const index = answers.length;
  const card = cards[index];
  locked = false;
  put('#round', T.round(index + 1, rounds));
  put('#tips', T.keys);
  $('#dots').replaceChildren(
    ...cards.map((_, i) => {
      const mark = document.createElement('i');
      mark.className = i < index ? 'set' : i === index ? 'here' : '';
      return mark;
    }),
  );
  put('.file b', card.name + '.rt');
  source($('#game .editor'), card);
  for (const b of picks) {
    b.classList.remove('chosen');
    b.removeAttribute('aria-disabled');
  }
  if (keyboard) picks[0].focus({ preventScroll: true });
  if (index === 0) fit($('#game'));
  started = performance.now();
  tick();
}
$('#start').onclick = (e) => {
  $('#bad').hidden = true;
  stage('play');
  answers = [];
  elapsed = 0;
  put('#turn strong', T.turn(T.characters[player()]));
  document.querySelectorAll('#turn .portrait').forEach((el, i) => el.toggleAttribute('hidden', i !== player()));
  round(!e.detail);
  clock = setInterval(tick, 100);
};
function choose(i, keyboard) {
  if (phase !== 'play' || locked || !picks[i]) return;
  locked = true;
  elapsed += performance.now() - started;
  answers.push(outcomes[i]);
  tick();
  if (answers.length === rounds) {
    stop();
    match.results.push(score(cards, answers, elapsed));
    lobby(match.results.length === 1 ? 'sent' : 'final');
    if (keyboard) $('#title').focus({ preventScroll: true });
    fit($('#match'));
    return;
  }
  for (const b of picks) b.setAttribute('aria-disabled', 'true');
  picks[i].classList.add('chosen');
  put('#tips', T.lock);
  transition = setTimeout(() => round(keyboard), 340);
}
picks.forEach((b, i) => (b.onclick = (e) => choose(i, !e.detail)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && picker?.open) {
    picker.open = false;
    picker.querySelector('summary').focus();
  }
  if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && !$('dialog[open]') && /^[1-3]$/.test(e.key))
    choose(Number(e.key) - 1, true);
});
function review(i) {
  position = i;
  const card = cards[i];
  put('.pager strong', T.round(i + 1, rounds));
  $('#prev').disabled = i === 0;
  $('#next').disabled = i === rounds - 1;
  source($('#record .editor'), card);
  put('#pick', T.answers[answers[i]]);
  $('#pick').classList.toggle('miss', answers[i] !== card.kind);
  put('#right', T.answers[card.kind]);
  put('#why', card.kind === 'skip' ? T.excluded : card.kind === 'pass' ? T.kept(card.result) : T.broken(card.result));
  $('#lab').setAttribute('href', lab + card.hash);
}
$('#prev').onclick = () => review(position - 1);
$('#next').onclick = () => review(position + 1);
$('#review').onclick = () => {
  review(
    Math.max(
      0,
      cards.findIndex((c, i) => c.kind !== answers[i]),
    ),
  );
  $('#recap').showModal();
};
$('#send').onclick = () => {
  const final = phase === 'final';
  const address = location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0];
  put('#share-title', final ? T.resultTitle : T.linkTitle);
  put('#notice', final ? T.resultBody : T.linkBody);
  put('#copy span', T.copy);
  $('#link').value = address + link(match);
  $('#sheet').showModal();
  $('#link').select();
};
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#link').value);
    put('#copy span', T.copied);
  } catch {
    put('#notice', T.fallback);
    $('#link').select();
  }
};
$('#card').onclick = () => {
  const lines = [0, 1].map((i) => {
    const result = stats(i);
    return [T.characters[i], T.score(result.hits, rounds), time(result.ticks)];
  });
  showCard(won(), lines, winner());
};
$('#rules').onclick = () => $('#guide').showModal();
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
if (picker) {
  picker.ontoggle = () => {
    if (!picker.open) return;
    for (const a of picker.querySelectorAll('a'))
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + (match.results.length ? link(match) : ''));
  };
  document.addEventListener('click', (e) => {
    if (!picker.contains(e.target)) picker.open = false;
  });
}
load();
$('main').hidden = false;

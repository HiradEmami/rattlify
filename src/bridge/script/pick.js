// The five cards at the end: each walker on a hill, and what its language is good for.
const card = ({ key, name }) => `<article class="card ${key}">
  <div><h3>${name}</h3><p>${T.pick.cards[key]}</p></div>
  <svg viewBox="-52 -76 104 92" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    ${butte(-120, 120, 62, 8, 'var(--far)', 'var(--mid)')}
    ${butte(20, 130, 44, 8, 'var(--mid)', 'var(--near)')}
    <path d="M-1400 0H-400Q-40-8 0-2t400-2v60h-1800z" fill="var(--near)"/>
    <path d="M-1400 0H-400Q-40-8 0-2t400-2v5q-360-4-400 3t-400 2h-1000z" fill="var(--far)"/>
    ${walker(key)}
  </svg>
</article>`;
$('#cards').innerHTML = LANGUAGES.map(card).join('');
watchWalkers($('#cards'));

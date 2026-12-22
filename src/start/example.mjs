// The piece of Rattle in the introduction, in colours. It isn't translated.
// The numbers at the ends of two lines belong to the first two steps beside it.
const keyword = (code) => `<span class="ck">${code}</span>`;
const sign = (code) => `<span class="cp">${code}</span>`;
const together = (code) => `<span class="nb">${code}</span>`; // never broken into two lines
const U8 = '<span class="ct">u8</span>';
const SAME = '<span class="cm">≡</span>';

// --i: how far a long line is moved in where it goes on
const line = (indent, code, step) => {
  const number = step ? `<b class="n" data-n="${step}" aria-hidden="true"></b>` : '';
  return `<span class="cl${step ? ' on' : ''}"><span style="--i:${indent + 2}">${' '.repeat(indent)}${code}\n</span>${number}</span>`;
};

const signature =
  `${keyword('pub')} ${keyword('fn')} max${sign('(')}x${sign(':')} ${U8}${sign(',')} y${sign(':')} ${U8}${sign(')')} ` +
  together(`${sign('-&gt;')} ${U8}`);
const promise =
  `${keyword('ensures')} ${sign('{')} result ${SAME} specs${sign('.')}larger x ` + together(`y ${sign('}')}`);
// page.js changes the two letters in <i> places when somebody breaks the code
const body =
  `${keyword('if')} x ${sign('&lt;')} y ${together(`${sign('{')} <i>y</i> ${sign('}')}`)} ` +
  `${keyword('else')} ${together(`${sign('{')} <i>x</i> ${sign('}')}`)}`;

export const EXAMPLE = [
  line(0, signature),
  line(4, promise, 1),
  line(0, sign('{')),
  line(4, body, 2),
  line(0, sign('}')),
].join('');

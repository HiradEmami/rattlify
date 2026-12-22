// Runs in the page of a print (see draw.mjs): finds the biggest letters with which all tables fit on the paper, and
// shares the tables out over the columns. Only the browser knows how high a table gets, so everything is measured.
async function fitTables({ columns, biggest, pairs }) {
  const SMALLEST = 3; // points. Nobody can read that, but it is a place to start from.
  const box = document.querySelector('.tables');
  const tables = [...box.querySelectorAll('.block')];
  const room = box.clientHeight;

  await document.fonts.ready;
  await Promise.all([...document.fonts].map((font) => font.load().catch(() => {})));
  await document.fonts.ready;
  const loaded = [...document.fonts].filter((font) => font.status === 'loaded');
  if (!loaded.length) throw new Error('The fonts come from Google Fonts, and none arrived. Is this computer online?');

  const setLetters = (points) => box.style.setProperty('--letters', points);
  const measured = (element) => element.getBoundingClientRect();
  // The page is zoomed for the drawing. clientHeight and offsetHeight don't know that, getBoundingClientRect() does.
  const zoom = () => measured(tables[0]).height / tables[0].offsetHeight;

  // heightWith(points): how much room the tables need with letters of that size
  function biggestThatFits(heightWith) {
    let fits = SMALLEST;
    let tooBig = biggest;
    for (let step = 0; step < 18; step++) {
      const middle = (fits + tooBig) / 2;
      if (heightWith(middle) <= room) fits = middle;
      else tooBig = middle;
    }
    return Math.floor(fits * 20) / 20; // in steps of a twentieth of a point
  }

  function twoByTwo() {
    const heightWith = (points) => {
      setLetters(points);
      return (measured(tables.at(-1)).bottom - measured(box).top) / zoom();
    };
    box.style.alignContent = 'start'; // not stretched, as long as it is measured
    const points = biggestThatFits(heightWith);
    const height = heightWith(points);
    box.style.alignContent = '';
    return { points, height };
  }

  function inColumns() {
    const all = Array.from({ length: columns }, () => {
      const column = document.createElement('div');
      column.className = 'column';
      return column;
    });
    box.replaceChildren(...all);

    const shareOut = (points) => {
      setLetters(points);
      // All columns are equally wide, so the first one is good enough to measure in
      for (const column of all) column.replaceChildren();
      all[0].append(...tables);
      const gap = parseFloat(getComputedStyle(tables[0]).paddingBottom);
      const scale = zoom();
      const heights = tables.map((table) => measured(table).height / scale);
      return { gap, ...shareTables(heights, columns, gap) };
    };
    const points = biggestThatFits((size) => shareOut(size).height);
    const { gap, shares, height } = shareOut(points);

    shares.forEach((share, i) => all[i].append(...share.map((table) => tables[table])));
    for (const column of all) {
      if (column.lastChild) column.lastChild.style.paddingBottom = 0;
      // A column that is nearly full gets a little more room between its tables, so that it ends where the paper does
      const free = room - [...column.children].reduce((sum, table) => sum + table.offsetHeight, 0);
      const gaps = column.children.length - 1;
      if (gaps > 0 && free / gaps < gap * 1.6) column.style.justifyContent = 'space-between';
    }
    return { points, height };
  }

  const { points, height } = pairs ? twoByTwo() : inColumns();
  const tooWide = [...box.querySelectorAll('*')].filter(
    (e) => e.clientWidth && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline',
  );
  // what is around a wide word is too wide too, but only the word itself helps to find it
  const innermost = tooWide.filter((e) => !tooWide.some((other) => other !== e && e.contains(other)));
  return { points, fits: height <= room, tooWide: innermost.map((e) => e.textContent.trim().slice(0, 60)) };
}

// Shares tables out over columns so that the fullest column is as low as it can be. Their order stays as far as
// possible, because people read it from column to column.
// heights: of the tables, each with the gap below it. The last table of a column needs no gap.
// Returns the numbers of the tables in each column, such as [[0, 1, 7], [2, 4, 6], [3, 5]], and the height of the fullest.
function shareTables(heights, columns, gap) {
  const heightOf = (share) => share.reduce((sum, table) => sum + heights[table], -gap);
  // High columns cost very much more than low ones, so the lowest price is a fair share
  const price = (shares) => shares.reduce((sum, share) => sum + Math.pow(Math.max(0, heightOf(share)) / 100, 12), 0);

  const shares = shareInOrder(heights, columns, gap);
  let best = price(shares);

  // Moves a table from one column to another, or lets two tables change places, if that is cheaper
  function exchange(from, to, table, other) {
    const before = [shares[from], shares[to]];
    if (other === undefined && before[0].length < 2) return false; // no column gets empty
    shares[from] = before[0].filter((t) => t !== table).concat(other ?? []);
    shares[to] = before[1].filter((t) => t !== other).concat(table);
    const now = price(shares);
    if (now < best * (1 - 1e-9)) {
      best = now;
      return true;
    }
    [shares[from], shares[to]] = before;
    return false;
  }

  let better = true;
  while (better) {
    better = false;
    for (let from = 0; from < columns; from++) {
      for (let to = 0; to < columns; to++) {
        if (from === to) continue;
        for (const table of [...shares[from]]) {
          for (const other of [undefined, ...shares[to]]) {
            const stillThere = shares[from].includes(table) && (other === undefined || shares[to].includes(other));
            if (stillThere && exchange(from, to, table, other)) better = true;
          }
        }
      }
    }
  }

  for (const share of shares) share.sort((a, b) => a - b);
  shares.sort((a, b) => a[0] - b[0]);
  return { shares, height: Math.max(...shares.map(heightOf)) };
}

// The best way to cut the row of tables into columns without changing their order.
// lowest[c][n] is the height of the fullest column if the first n tables stand in c columns, and cut[c][n] is the
// number of tables before the last of these columns.
function shareInOrder(heights, columns, gap) {
  const count = heights.length;
  const grid = (value) => Array.from({ length: columns + 1 }, () => Array(count + 1).fill(value));
  const lowest = grid(Infinity);
  const cut = grid(0);
  lowest[0][0] = 0;

  for (let c = 1; c <= columns; c++) {
    for (let n = 1; n <= count; n++) {
      let last = -gap; // the height of the last column, which gets more and more tables
      for (let before = n - 1; before >= 0; before--) {
        last += heights[before];
        const fullest = Math.max(lowest[c - 1][before], last);
        if (fullest < lowest[c][n]) {
          lowest[c][n] = fullest;
          cut[c][n] = before;
        }
      }
    }
  }

  const shares = [];
  let end = count;
  for (let c = columns; c >= 1; c--) {
    const start = cut[c][end];
    shares.unshift(Array.from({ length: end - start }, (_, i) => start + i));
    end = start;
  }
  return shares;
}

// Printing opens everything that is folded, and closes it again afterwards
const unfolded = new Set();
addEventListener('beforeprint', () => {
  for (const details of $$('details:not([open])')) {
    details.open = true;
    unfolded.add(details);
  }
});
addEventListener('afterprint', () => {
  for (const details of unfolded) details.open = false;
  unfolded.clear();
});

drawSquare();
showPage(idInAddress(), false);

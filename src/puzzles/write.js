// Puts the inputs and the answers of the puzzles into words. The names are those after brings and gives in rounds.js.
import { lastOf } from './rounds.js';

// T: the words for scripts from text/. lang: the language, for numbers such as 1,000
export function makeWriter(T, lang) {
  const { guest, bill, photos } = T.rounds;
  const number = (n) => n.toLocaleString(lang);
  const inARow = (words) => words.join(T.comma);

  const list = (numbers) => {
    if (numbers.length === 0) return T.nothing;
    if (numbers.length < 100) return inARow(numbers.map(number));
    return inARow([...numbers.slice(0, 4).map(number), `… ${number(lastOf(numbers))}`]);
  };
  const photosOn = (ids) => inARow(ids.map((id) => photos.names[id])) || T.nothing;

  return {
    number,
    list,
    anyList: (numbers) => (numbers.length ? list(numbers) : T.empty),
    search: ([id, ids]) =>
      ids.length
        ? guest.search(guest.names[id], inARow(ids.map((x) => guest.names[x])))
        : guest.searchNobody(guest.names[id]),
    place: (n) => (n === 0 ? guest.notThere : guest.place(n)),
    bill: ([dollars, friends]) => bill.sum(dollars, friends),
    payments: (dollars) => inARow(dollars.map((n) => bill.dollars(n))),
    photos: ([phone, laptop]) => photos.places(photosOn(phone), photosOn(laptop)),
  };
}

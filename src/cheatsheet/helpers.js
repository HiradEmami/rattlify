// The page's scripts are put together into one, in this order: helpers.js, search.js, list.js, copy.js, paper.js.
// T has the words from text/<language>.mjs.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// For people who listen to the page
const say = (message) => {
  $('#say').textContent = message;
};

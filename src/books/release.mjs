// A separate tag keeps the books independent of compiler and application releases.
export const tag = 'rattlify-books-1';
export const formats = ['pdf', 'epub'];
export const filename = (lang, format) => `Rattlify-${lang}.${format}`;
export const downloadURL = (lang, format) =>
  `https://github.com/HiradEmami/rattlify/releases/download/${tag}/${filename(lang, format)}`;

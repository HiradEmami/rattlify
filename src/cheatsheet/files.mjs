// Where the A4 sheets to download are on the site: pdfFile('dark', 'fr') is prints/rattle-cheat-sheet-dark-fr.pdf
export const PDF_STYLES = ['bright', 'dark', 'plain'];

export function pdfFile(style, lang) {
  const name = ['rattle-cheat-sheet', style !== 'bright' && style, lang !== 'en' && lang].filter(Boolean).join('-');
  return `${style === 'bright' ? 'cheatsheet' : 'prints'}/${name}.pdf`;
}

import { linksFrom, read, speaks, words } from '../shared/site.mjs';
const launcher = read('search', 'launch.js');
const style = read('search', 'entry.css');
const glass =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';

// Every page has a real link. The index is loaded only when the reader opens it.
export async function searchable(page, lang, html) {
  if (page === 'search' || !speaks('search', lang)) return html;
  const { title, placeholder } = await words('search', lang);
  const { to } = linksFrom(page, lang);
  const link = `<a class="find-site" aria-label="${title}" title="${title} (Ctrl / ⌘ K)" aria-keyshortcuts="Control+k Meta+k" href="${to('search')}">${glass}<span dir="auto">${page === 'learn' ? placeholder : title}</span><kbd dir="ltr">Ctrl K</kbd></a>`;
  const marker = '<!-- universal search -->';
  const credit = '<div class="byline" dir="ltr">';
  const withLink = html.includes(marker) ? html.replace(marker, link) : html.replace(credit, credit + link);
  return withLink
    .replace('</head>', () => `<style>${style}</style></head>`)
    .replace('</body>', () => `<script>\n${launcher}\n</script></body>`);
}

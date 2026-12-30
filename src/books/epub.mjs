import { createHash } from 'node:crypto';
import { zipSync, strToU8 } from 'fflate';
import { xml, rights } from './book.mjs';
import { read } from './course.mjs';

const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
const container =
  declaration +
  '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="EPUB/package.opf" media-type="application/oebps-package+xml"/></rootfiles></container>';
function navigation(edition, pieces) {
  const link = (p) => `<a href="${p.id}.xhtml">${xml(p.label)}</a>`;
  const entries = pieces
    .filter((p) => !['cover', 'contents', 'lesson', 'answers'].includes(p.kind))
    .map((p) => {
      const children = p.kind === 'chapter' ? pieces.filter((u) => u.part === p.part && u !== p) : [];
      return `<li>${link(p)}${children.length ? '<ol>' + children.map((c) => '<li>' + link(c) + '</li>').join('') + '</ol>' : ''}</li>`;
    });
  return `<nav epub:type="toc" id="contents"><h1>${xml(edition.contents)}</h1><ol>${entries.join('')}</ol></nav>`;
}

// Reflowable XHTML, one document per lesson. The same IDs power PDF links,
// reader navigation and two-way jumps between the questions and the key.
export function epub(edition, { pieces, images }) {
  const { dir, tag, title, url } = edition;
  const files = {
    mimetype: [strToU8('application/epub+zip'), { level: 0 }],
    'META-INF/container.xml': strToU8(container),
  };
  const manifest = [],
    spine = [];
  function add(file, type, content, property) {
    const id = 'r' + manifest.length;
    manifest.push(
      `<item id="${id}" href="${file}" media-type="${type}"${property ? ' properties="' + property + '"' : ''}/>`,
    );
    files['EPUB/' + file] = typeof content === 'string' ? strToU8(content) : [content, { level: 0 }];
    if (type === 'application/xhtml+xml') spine.push(`<itemref idref="${id}"/>`);
  }
  add('reader.css', 'text/css', read(new URL('reader.css', import.meta.url)));
  for (const [file, png] of Object.entries(images))
    add(file, 'image/png', png, file === 'cover.png' ? 'cover-image' : '');
  const destinations = new Map();
  for (const p of pieces)
    for (const [, anchor] of p.xml.matchAll(/\sid="([^"]+)"/g)) {
      if (destinations.has(anchor)) throw Error('Duplicate anchor ' + anchor);
      destinations.set(anchor, p.id);
    }
  for (const p of pieces) {
    const nav = p.kind === 'contents';
    if (p.qr) add(p.id + '.gif', 'image/gif', Buffer.from(p.qr, 'base64'));
    const body = nav
      ? navigation(edition, pieces)
      : p.xml.replace(/href="#([^"]+)"/g, (_, id) => {
          const page = destinations.get(id);
          if (!page) throw Error('Unbound link ' + id);
          return `href="${page}.xhtml#${id}"`;
        });
    const lang = p.kind === 'legal' ? 'en' : tag;
    const html = `${declaration}
 <html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${lang}" xml:lang="${lang}" dir="${p.kind === 'legal' ? 'ltr' : dir}">
 <head><title>${xml(p.label)}</title><link rel="stylesheet" type="text/css" href="reader.css"/></head>
 <body>${body}</body></html>`;
    add(p.id + '.xhtml', 'application/xhtml+xml', html, nav ? 'nav' : '');
  }
  const identifier = createHash('sha256')
    .update(url + title)
    .digest('hex');
  const time = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  files['EPUB/package.opf'] = strToU8(`${declaration}
 <package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${tag}">
 <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
 <dc:identifier id="book-id">urn:sha256:${identifier}</dc:identifier>
 <dc:title>${xml(title)}</dc:title><dc:language>${tag}</dc:language>
 <dc:creator>HiradEmami</dc:creator><dc:publisher>Rattlify</dc:publisher>
 <dc:source>${url}</dc:source><dc:rights>${rights}</dc:rights><meta property="dcterms:modified">${time}</meta>
 </metadata><manifest>${manifest.join('')}</manifest>
 <spine page-progression-direction="${dir}">${spine.join('')}</spine></package>`);
  return Buffer.from(zipSync(files, { level: 6 }));
}

import fs from 'node:fs';
import { LANGUAGES } from '../shared/languages.mjs';
import { formats, filename, downloadURL } from './release.mjs';
import editions from './editions.json' with { type: 'json' };
import kindle from './kindle.json' with { type: 'json' };

// These headings describe the downloadable edition, separately from the free online course.
const headings = {
  en: 'Download the full book for free',
  nl: 'Download het volledige boek gratis',
  fr: 'Télécharger gratuitement le livre complet',
  es: 'Descarga gratis el libro completo',
  pt: 'Baixe o livro completo grátis',
  ru: 'Скачать полную книгу бесплатно',
  ar: 'حمّل الكتاب كاملًا مجانًا',
  fa: 'کتاب کامل را رایگان دانلود کنید',
  ko: '책 전체를 무료로 다운로드하세요',
  ja: '本を丸ごと無料でダウンロード',
  de: 'Das ganze Buch kostenlos herunterladen',
  it: 'Scarica gratis il libro completo',
  id: 'Unduh buku lengkap secara gratis',
  tr: 'Kitabın tamamını ücretsiz indir',
  pl: 'Pobierz całą książkę za darmo',
  vi: 'Tải miễn phí toàn bộ sách',
  ur: 'مکمل کتاب مفت ڈاؤن لوڈ کریں',
  hi: 'पूरी किताब मुफ़्त डाउनलोड करें',
  bn: 'সম্পূর্ণ বইটি বিনামূল্যে ডাউনলোড করুন',
  th: 'ดาวน์โหลดหนังสือทั้งเล่มฟรี',
  uk: 'Завантажити всю книгу безкоштовно',
  el: 'Κατέβασε δωρεάν ολόκληρο το βιβλίο',
  he: 'הורדת הספר המלא בחינם',
  ms: 'Muat turun buku penuh secara percuma',
  fil: 'I-download nang libre ang buong aklat',
  sw: 'Pakua kitabu kizima bila malipo',
  mr: 'संपूर्ण पुस्तक मोफत डाउनलोड करा',
  ta: 'முழுப் புத்தகத்தையும் இலவசமாகப் பதிவிறக்கவும்',
  te: 'పూర్తి పుస్తకాన్ని ఉచితంగా డౌన్‌లోడ్ చేసుకోండి',
  zh: '免费下载完整电子书',
};

const arrow =
  '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';

const reader = `<svg aria-hidden="true" width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
<g transform="rotate(-8 18 20)">
<rect x="6" y="4" width="24" height="32" rx="4" fill="#ff91b6"/>
<rect x="6" y="2" width="24" height="32" rx="4" fill="#fff9e8"/>
<path d="M18 3v9l3-2 3 2V3" fill="#ff789f"/>
<path d="M12 16v2m11-2v2m-8 3q2.5 3.5 5 0M16 30h4"/>
<path d="M10 21h2m11 0h2" stroke="#f67691"/></g>
<path d="m33 9 1.6 4.4L39 15l-4.4 1.6L33 21l-1.6-4.4L27 15l4.4-1.6Z" fill="#ffcb36" stroke-width="1.7"/></svg>`;
const chevron =
  '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m4 7 6 6 6-6"/></svg>';

// Keep actions in the sentence, in the order chosen by each translator.
function kindleGuide(lang) {
  const { button, steps } = kindle[lang];
  const file = filename(lang, 'epub');
  const parts = {
    epub: `<a href="${downloadURL(lang, 'epub')}" download="${file}" dir="ltr">${arrow}EPUB</a>`,
    send: '<a href="https://www.amazon.com/sendtokindle" target="_blank" rel="noopener noreferrer" dir="ltr" lang="en">Send to Kindle<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 13 3M5 3h8v8"/></svg></a>',
    file: `<bdi dir="ltr">${file}</bdi>`,
  };
  const items = steps.map((step, i) => {
    const text = step.replace(/\{(epub|send|file)\}/g, (_, key) => parts[key]);
    return `<li><span aria-hidden="true">${(i + 1).toLocaleString(lang)}</span><p>${text}</p></li>`;
  });
  return `<details class="book-kindle">
<summary>${reader}<span>${button}</span>${chevron}</summary>
<ol role="list">${items.join('')}</ol>
</details>`;
}

export function bookDownloads(lang, course) {
  // A new language may have pages on the site before a complete book has been released.
  if (!Object.hasOwn(editions, lang) || !headings[lang]) return '';
  const edition = editions[lang];
  const cover = fs.readFileSync(new URL('./covers/' + lang + '.jpg', import.meta.url), 'base64');
  const number = new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const links = formats.map((format) => {
    const size = number.format(edition[format].bytes / 1e6);
    return `<a href="${downloadURL(lang, format)}" download="${filename(lang, format)}" dir="ltr">${arrow}<strong>${format.toUpperCase()}</strong> <small>${size} MB</small></a>`;
  });
  return `<section class="book-downloads" id="books" aria-labelledby="book-heading">
<div class="book-cover" aria-hidden="true"><img src="data:image/jpeg;base64,${cover}" alt="" width="120" height="160"></div>
<div class="book-description"><p><bdi>${LANGUAGES[lang].name}</bdi> · ${course.bar.lessons(edition.lessons)}</p>
<h2 id="book-heading">${headings[lang]}</h2>
<div class="book-formats">${links.join('')}</div>
${kindleGuide(lang)}</div></section>`;
}

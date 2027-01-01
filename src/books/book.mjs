import path from 'node:path';
import { pathToFileURL } from 'node:url';
import qr from 'qrcode-generator';
import { ROOT, ADDRESS, PAGES } from '../shared/site.mjs';
import { LANGUAGES } from '../shared/languages.mjs';
import { startAgain } from '../shared/canyon.mjs';
import { VERSION, REPOSITORY } from '../learn/build.mjs';
import { read } from './course.mjs';
import { plate, coverScene } from './art.mjs';

export const xml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const local = (file) => path.join(ROOT, 'src/books', file);
const num = (n) => String(n).padStart(2, '0');
const scripts = {
  zh: 'sc',
  ko: 'kr',
  ja: 'jp',
  ar: 'arabic',
  ur: 'arabic',
  fa: 'arabic',
  he: 'hebrew',
  th: 'thai',
  mr: 'devanagari',
  hi: 'devanagari',
  bn: 'bengali',
  ta: 'tamil',
  te: 'telugu',
};
function fonts(lang) {
  const script = scripts[lang];
  const files = [
    '@fontsource/bagel-fat-one/latin',
    '@fontsource/fira-code/500',
    '@fontsource/stix-two-math/index',
    '@fontsource-variable/atkinson-hyperlegible-next/index',
    '@fontsource-variable/noto-sans/index',
  ];
  if (script) files.push('@fontsource-variable/noto-sans-' + script + '/index');
  const family = script && read(local('node_modules/' + files.at(-1) + '.css')).match(/font-family: (.+);/)[1];
  return (
    files.map((f) => `<link rel="stylesheet" href="${pathToFileURL(local('node_modules/' + f + '.css'))}">`).join('') +
    `<style>:root{--regional:${family || 'sans-serif'}}</style>`
  );
}

const row = (id, n, label) =>
  `<a class="row" href="#${id}"><b dir="ltr">${num(n)}</b><span>${xml(label)}</span><i></i><strong class="folio" dir="ltr"></strong></a>`;
export const rights = 'Rattlify © 2026 HiradEmami · CC BY 4.0 · Rattle excerpts © 2026 Anthropic PBC · Apache 2.0';
export const changes =
  'Book adaptation by HiradEmami. The course has been typeset for reading offline, with new illustrations, navigation and links from exercises and quizzes to their answers.';
const legal = () =>
  `<div class="label">Rattlify · © 2026 HiradEmami</div>
<h1>Credits &amp; licences</h1>
<p>${changes}</p><p>Text and illustrations by <a href="https://github.com/HiradEmami/rattlify">HiradEmami</a> from <a href="${ADDRESS}">${ADDRESS}</a>. The complete online course is free. You may share, adapt and sell these materials with attribution. Keep the credits, licence and change notices, and indicate your own changes.</p>
<p><a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0 International</a> (CC BY 4.0). Rattle code excerpts are covered by the Apache License below.</p>` +
  ['NOTICE', 'LICENSES/Apache-2.0.txt']
    .map(
      (file) =>
        `<h2>${file}</h2>` +
        read(path.join(ROOT, file))
          .trim()
          .split(/\n\s*\n/)
          .map(
            (s) =>
              `<p>${xml(
                s
                  .trim()
                  .replace(/\n *-{4,}/g, '')
                  .replace(/\n */g, ' '),
              )}</p>`,
          )
          .join(''),
    )
    .join('');
function matrix(url) {
  const code = qr(0, 'M');
  code.addData(url);
  code.make();
  return code.createDataURL(6, 24);
}

export function book(data, sample) {
  startAgain();
  const { lang, text: t } = data;
  const { name, tag = lang, dir } = LANGUAGES[lang];
  const base = ADDRESS + (lang === 'en' ? '' : lang + '/');
  const url = base + PAGES.learn;
  const chapters = sample ? data.chapters.slice(0, 1) : data.chapters;
  const count = chapters.flatMap((c) => c.lessons).length;
  const subtitle = sample ? t.lesson.section(1, chapters[0].title) : t.bar.lessons(count);
  const title = `Rattlify · ${t.title} · ${name} · ${subtitle}`;
  const contents = t.home.content.title;
  const units = [];
  const add = (id, kind, label, body, part = 0) => units.push({ id, kind, label, part, body });
  add(
    'cover',
    'cover',
    title,
    `${coverScene(sample)}<div class="jacket">
 <b class="language" dir="auto">${xml(name)}</b>
 <div class="logo" dir="ltr">Rattlify</div>
 <h1>${xml(t.title)}</h1><p>${xml(subtitle)}</p></div><div class="author" dir="ltr">HiradEmami</div>`,
  );
  const label = `<div class="label">Rattlify &nbsp; / &nbsp; ${xml(t.bar.lessons(count))}</div>`;
  const chapterId = (c) => 'chapter-' + num(c.part);
  const lessonLinks = (c) => c.lessons.map((l) => row(l.id, l.number, l.title)).join('');
  add(
    'contents',
    'contents',
    contents,
    `${label}<h1>${xml(contents)}</h1>
 ${sample ? `<h2>${xml(subtitle)}</h2><p>${chapters[0].about}</p>${lessonLinks(chapters[0])}<div class="intro"><h2>${t.home.title}</h2><p>${t.home.rattle}</p><a href="${url}">${t.lesson.overview} · ${xml(t.bar.lessons(data.chapters.flatMap((c) => c.lessons).length))}</a></div>` : chapters.map((c) => row(chapterId(c), c.part, c.title)).join('')}
 <p class="meta"><a href="#overview-book">${t.home.about.title}</a> &nbsp; / &nbsp; <a href="#credits" lang="en">CC BY 4.0</a></p>`,
  );
  add(
    'overview-book',
    'intro',
    t.home.about.title,
    `${label}<h1>${t.home.title}</h1><p>${t.home.rattle}</p><h2>${t.home.learn.title}</h2><ul>${t.home.learn.points.map((p) => `<li>${p}</li>`).join('')}</ul><h2>${t.home.about.title}</h2><p>${t.home.about.text}</p><p class="meta"><a href="${url}">${t.lesson.overview}</a> · © 2026 HiradEmami · <a href="#credits">CC BY 4.0</a></p>`,
  );
  for (const c of chapters) {
    const part = c.part;
    const heading = t.lesson.section(part, c.title);
    const link = url + '#' + c.lessons[0].id;
    add(
      chapterId(c),
      'chapter',
      heading,
      `${plate(part)}<div class="label">${num(part)} &nbsp; / &nbsp; ${xml(t.bar.lessons(c.lessons.length))}</div>
 <h1>${xml(c.title)}</h1><p>${c.about}</p>${lessonLinks(c)}
 <a class="online" href="${link}"><img width="98" height="98" alt="" src="${matrix(link)}"><span>${xml(t.title)} · ${xml(c.title)}<small dir="ltr">${link.slice(8)}</small></span></a>`,
      part,
    );
    for (const l of c.lessons) {
      add(
        l.id,
        'lesson',
        l.title,
        `<div class="label"><a href="#${chapterId(c)}">${xml(heading)}</a> &nbsp; / &nbsp; ${t.home.content.minutes(l.minutes)}</div><h1><span class="index" dir="ltr">${num(l.number)}</span> ${xml(l.title)}</h1><p class="goal">${l.goal}</p>${l.body}`,
        part,
      );
    }
    add(
      'answers-' + num(part),
      'answers',
      t.lesson.answer + ' · ' + c.title,
      `<div class="label"><a href="#${chapterId(c)}">${xml(heading)}</a></div><h1>${xml(t.lesson.answer)}</h1>`,
      part,
    );
  }
  add('credits', 'legal', 'Credits & licences', legal());
  const body = units
    .map(
      ({ id, kind, part, label, body }) =>
        `<article id="${id}" class="${kind}" data-title="${xml(label)}" data-part="${part}" ${kind === 'legal' ? 'dir="ltr" lang="en"' : ''}>${body}</article>`,
    )
    .join('')
    .replaceAll('href="repo:"', `href="${REPOSITORY}/tree/${VERSION}"`)
    .replaceAll('href="repo:', `href="${REPOSITORY}/blob/${VERSION}/`)
    .replace(/href="page:(\w+)"/g, (_, page) => `href="${base}${PAGES[page]}"`);
  const html = `<!doctype html><html lang="${tag}" dir="${dir}"><head><meta charset="utf-8"><meta name="author" content="HiradEmami"><title>${xml(title)}</title>
 ${fonts(lang)}<style>${read(local('print.css'))}</style></head>
 <body data-course="${url}" data-sample="${sample}"><main>${body}</main></body></html>`;
  return { lang, tag, name, dir, url, title, contents, sample, count, html };
}

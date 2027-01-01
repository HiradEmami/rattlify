import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { strFromU8, unzipSync } from 'fflate';
import { ROOT } from '../shared/site.mjs';
import { LANGUAGES } from '../shared/languages.mjs';
import { samplesOf, sha256 } from '../../scripts/samples.mjs';
import { withoutTags } from '../learn/code-look.mjs';
import { SECTIONS } from '../learn/sections.mjs';
import { inventory, courseRoot, read, fingerprint } from './course.mjs';

const root = path.resolve(process.env.BOOKS_COURSE || courseRoot);
const output = path.join(ROOT, 'output', 'books');
const records = JSON.parse(read(path.join(output, 'manifest.json')));
const chapters = Object.values(SECTIONS);
const expected = samplesOf('en');

test('Only complete courses and no missing editions', () => {
  const empty = inventory(path.join(ROOT, '.work', 'no-such-course'));
  assert.ok(empty.every((r) => !r.complete && r.missing.length === chapters.flatMap(Object.keys).length + 1));
  const all = inventory(root).filter((r) => r.complete);
  assert.ok(all.length);
  for (const { lang } of all) {
    const record = records.find((r) => r.lang === lang);
    assert.ok(record, 'Build the missing edition ' + lang);
    assert.equal(record.source, fingerprint(root, lang), 'Rebuild the stale edition ' + lang);
  }
});

for (const { lang, preview, full } of records) {
  for (const [tier, r] of Object.entries({ preview, full }))
    test(lang + ' ' + tier, () => {
      const dir = path.join(output, tier, lang);
      const isPreview = tier === 'preview';
      const name = 'Rattlify-' + lang + (isPreview ? '-chapter-01' : '');
      const data = (ext) => fs.readFileSync(path.join(dir, name + '.' + ext));
      const sections = isPreview ? chapters.slice(0, 1) : chapters;
      const ids = sections.flatMap(Object.keys);
      assert.equal(r.lessons, ids.length);
      const archive = unzipSync(data('zip'));
      assert.deepEqual(
        Object.keys(archive).sort(),
        ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSES/Apache-2.0.txt', 'BOOK.txt', name + '.pdf', name + '.epub'].sort(),
      );
      for (const key of ['NOTICE', 'LICENSE-CONTENT.md', 'LICENSES/Apache-2.0.txt'])
        assert.equal(strFromU8(archive[key]), read(path.join(ROOT, key)));
      for (const ext of ['epub', 'pdf', 'zip']) {
        const key = name + '.' + ext;
        assert.equal(sha256(data(ext)), r.files[key]);
        if (ext !== 'zip') assert.equal(sha256(archive[key]), r.files[key]);
      }
      const pdf = data('pdf').toString('latin1');
      assert.ok(pdf.startsWith('%PDF-'));
      assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, r.pages);
      assert.doesNotMatch(pdf, /file:\/\/\/|[A-Z]:[\\/]Users[\\/]/i);
      const bytes = data('epub');
      assert.equal(bytes.readUInt16LE(8), 0);
      assert.equal(bytes.subarray(30, 58).toString(), 'mimetypeapplication/epub+zip');
      const files = unzipSync(bytes);
      const get = (f) => strFromU8(files['EPUB/' + f]);
      assert.equal(get('reader.css'), read(new URL('reader.css', import.meta.url)));
      assert.equal(
        sha256(files['EPUB/cover.png']),
        sha256(fs.readFileSync(path.join(output, 'covers', name + '.png'))),
      );
      const opf = get('package.opf');
      assert.ok(opf.includes('page-progression-direction="' + LANGUAGES[lang].dir + '"'));
      assert.ok(opf.includes('<dc:language>' + (LANGUAGES[lang].tag || lang) + '</dc:language>'));
      assert.ok(opf.includes('properties="cover-image"'));
      assert.equal(Object.keys(files).filter((f) => f.endsWith('.gif')).length, sections.length);
      const html = Object.keys(files)
        .filter((f) => f.endsWith('.xhtml'))
        .map((f) => strFromU8(files[f]))
        .join('\n');
      assert.doesNotMatch(
        html,
        /<(?:script|form|button|details|input)\b|(?:src|href)="(?:file:|data:|page:|repo:)|\ufffd/i,
      );
      for (const [, file, anchor] of html.matchAll(/href="([^"#]+\.xhtml)(?:#([^"]+))?"/g)) {
        assert.ok(files['EPUB/' + file], file);
        if (anchor) assert.ok(get(file).includes('id="' + anchor + '"'), anchor);
      }
      for (const id of chapters.flatMap(Object.keys))
        assert.equal(Boolean(files['EPUB/' + id + '.xhtml']), ids.includes(id), id);
      assert.equal(html.match(/class="problem"/g)?.length || 0, r.questions);
      assert.equal(html.match(/class="try-title"/g)?.length || 0, r.exercises);
      assert.equal(html.match(/<table>/g)?.length || 0, r.tables);
      const code = [...html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].map((m) => withoutTags(m[1]).trimEnd());
      assert.equal(code.length, r.samples);
      assert.deepEqual(
        code.sort(),
        expected
          .filter((s) => ids.includes(s.lesson))
          .map((s) => s.code.trimEnd())
          .sort(),
      );
      assert.ok(get('credits.xhtml').includes('Creative Commons Attribution 4.0'));
      assert.ok(get('credits.xhtml').includes('END OF TERMS AND CONDITIONS'));
    });
}

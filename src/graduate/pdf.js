// A single A4 landscape page. Embed the high-resolution print exactly as
// drawn, so right-to-left shaping and the learner's chosen name survive in
// a PDF viewer that has none of their fonts. The file never leaves the tab.
export function sheetPDF(jpeg, width, height) {
  const ascii = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let length = 0;
  function add(value) {
    const data = typeof value === 'string' ? ascii.encode(value) : value;
    chunks.push(data);
    length += data.length;
  }
  function object(body, stream) {
    const n = offsets.length;
    offsets.push(length);
    add(n + ' 0 obj\n<< ' + body);
    if (stream) {
      add(' /Length ' + stream.length + ' >>\nstream\n');
      add(stream);
      add('\nendstream');
    } else add(' >>');
    add('\nendobj\n');
  }
  add('%PDF-1.4\n%');
  add(new Uint8Array([226, 227, 207, 211, 10]));
  object('/Type /Catalog /Pages 2 0 R');
  object('/Type /Pages /Count 1 /Kids [3 0 R]');
  object(
    '/Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Sheet 4 0 R >> >> /Contents 5 0 R',
  );
  object(
    '/Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Width ' +
      width +
      ' /Height ' +
      height,
    jpeg,
  );
  object('', ascii.encode('q 841.89 0 0 595.28 0 0 cm /Sheet Do Q'));
  const start = length;
  add('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) add(String(offset).padStart(10, '0') + ' 00000 n \n');
  add('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + start + '\n%%EOF\n');
  return new Blob(chunks, { type: 'application/pdf' });
}

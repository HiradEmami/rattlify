// Writes into a PNG how many dots it has per inch. Without that, programs take a screen's 96, and a picture
// with 300 dots per inch comes out three times too big on paper.
import zlib from 'node:zlib';

const START = 33; // the signature and the first chunk (IHDR) always have this length

// A PNG is a row of chunks: length, name, data, checksum
function chunk(name, data) {
  const named = Buffer.concat([Buffer.from(name, 'latin1'), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(zlib.crc32(named));
  return Buffer.concat([length, named, checksum]);
}

export function withDotsPerInch(png, dotsPerInch) {
  const perMetre = Math.round(dotsPerInch / 0.0254);
  const size = Buffer.alloc(9);
  size.writeUInt32BE(perMetre, 0); // across
  size.writeUInt32BE(perMetre, 4); // down
  size[8] = 1; // the unit is a metre

  const chunks = [chunk('pHYs', size)];
  // Shops ask which colours a picture has: the normal ones of a screen
  if (!png.includes('sRGB')) chunks.unshift(chunk('sRGB', Buffer.from([0])));
  return Buffer.concat([png.subarray(0, START), ...chunks, png.subarray(START)]);
}

// Looks at the finished prints, dot by dot: for tests/prints.mjs. It reads PNGs itself, and PDFs with Poppler.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { ROOT } from '../../src/shared/site.mjs';
import { poppler } from '../../src/prints/poppler.mjs';

const TRUECOLOUR = 2;
const TRUECOLOUR_WITH_ALPHA = 6;

// A PNG as { width, height, bytes, pixels }, with 3 or 4 bytes for each dot
function readPng(file) {
  const png = fs.readFileSync(file);
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  const [depth, colours] = [png[24], png[25]];
  if (depth !== 8 || ![TRUECOLOUR, TRUECOLOUR_WITH_ALPHA].includes(colours)) {
    throw new Error(`${file} is another kind of PNG`);
  }
  const bytes = colours === TRUECOLOUR ? 3 : 4;
  const lines = zlib.inflateSync(Buffer.concat(chunksNamed(png, 'IDAT')));
  return { width, height, bytes, pixels: unfilter(lines, width * bytes, height, bytes) };
}

function chunksNamed(png, wanted) {
  const found = [];
  let at = 8; // after the signature
  while (at < png.length) {
    const length = png.readUInt32BE(at);
    const name = png.toString('latin1', at + 4, at + 8);
    if (name === wanted) found.push(png.subarray(at + 8, at + 8 + length));
    at += length + 12;
  }
  return found;
}

// A PNG stores how much a byte differs from its neighbours. The first byte of a line says from which:
// 0 none, 1 left, 2 above, 3 the average of both, 4 the one of left, above and the corner that is closest (Paeth)
function unfilter(lines, length, height, bytes) {
  const pixels = Buffer.alloc(length * height);
  for (let y = 0; y < height; y++) {
    const start = y * (length + 1);
    const filter = lines[start];
    const row = y * length;
    for (let x = 0; x < length; x++) {
      const left = x >= bytes ? pixels[row + x - bytes] : 0;
      const above = y ? pixels[row + x - length] : 0;
      let guess = 0;
      if (filter === 1) guess = left;
      else if (filter === 2) guess = above;
      else if (filter === 3) guess = (left + above) >> 1;
      else if (filter === 4) guess = closest(left, above, x >= bytes && y ? pixels[row + x - length - bytes] : 0);
      pixels[row + x] = lines[start + 1 + x] + guess;
    }
  }
  return pixels;
}

function closest(left, above, corner) {
  const target = left + above - corner;
  const toLeft = Math.abs(target - left);
  const toAbove = Math.abs(target - above);
  const toCorner = Math.abs(target - corner);
  if (toLeft <= toAbove && toLeft <= toCorner) return left;
  return toAbove <= toCorner ? above : corner;
}

// The first page of a PDF in the same form. part: { x, y, width, height }, in dots, if you don't want all of it
function readPdf(file, dotsPerInch, part) {
  const picture = path.join(ROOT, '.work', `prints-test-${process.pid}`);
  const only = part ? ['-x', part.x, '-y', part.y, '-W', part.width, '-H', part.height] : [];
  fs.mkdirSync(path.dirname(picture), { recursive: true });
  poppler('pdftoppm', ['-q', '-r', dotsPerInch, '-f', 1, '-l', 1, '-singlefile', ...only, file, picture]);
  const ppm = fs.readFileSync(`${picture}.ppm`);
  fs.rmSync(`${picture}.ppm`);
  const [, width, height] = ppm
    .toString('latin1', 0, 40)
    .match(/P6\s+(\d+)\s+(\d+)/)
    .map(Number);
  return { width, height, bytes: 3, pixels: ppm.subarray(ppm.length - width * height * 3) };
}

// The colours of code in the cheat sheet, and the two greens of the box behind a promise (bright and dark)
const CODE_COLOURS = [
  { name: 'green', red: 0x6f, green: 0xe3, blue: 0xa8 },
  { name: 'box', red: 0x18, green: 0x46, blue: 0x42 },
  { name: 'box', red: 0x11, green: 0x43, blue: 0x39 },
  { name: 'lilac', red: 0xc9, green: 0xb3, blue: 0xd6 },
];

// How many dots have them: { green: 120, box: 4000, lilac: 90 }. Of a PNG, every third line is enough.
export function countCodeColours(file) {
  const isPng = file.endsWith('.png');
  const { width, height, bytes, pixels } = isPng ? readPng(file) : readPdf(file, 200);
  const found = { green: 0, box: 0, lilac: 0 };
  for (let y = 0; y < height; y += isPng ? 3 : 1) {
    const end = (y + 1) * width * bytes;
    for (let at = y * width * bytes; at < end; at += bytes) {
      for (const { name, red, green, blue } of CODE_COLOURS) {
        const distance =
          Math.abs(pixels[at] - red) + Math.abs(pixels[at + 1] - green) + Math.abs(pixels[at + 2] - blue);
        if (distance < 5) found[name]++;
      }
    }
  }
  return found;
}

// How much of each edge is white, in percent: { left: 0, right: 0, top: 1.2, bottom: 0 }. White there would mean that
// the colours don't reach the edge of the paper. A picture is looked at to its last dot, a PDF in a strip at each side.
export const whiteAtEdges = (file) => (file.endsWith('.png') ? edgesOfPicture(readPng(file)) : edgesOfPaper(file));

const isWhite = (pixels, at) => pixels[at] > 250 && pixels[at + 1] > 250 && pixels[at + 2] > 250;

// The share of white dots in a part of a picture
function whiteIn({ width, bytes, pixels }, left, top, right, bottom) {
  let white = 0;
  for (let y = top; y < bottom; y++) {
    for (let x = left; x < right; x++) white += isWhite(pixels, (y * width + x) * bytes);
  }
  return (white / (right - left) / (bottom - top)) * 100;
}

function edgesOfPicture(picture) {
  const { width, height } = picture;
  return {
    left: whiteIn(picture, 0, 0, 1, height),
    right: whiteIn(picture, width - 1, 0, width, height),
    top: whiteIn(picture, 0, 0, width, 1),
    bottom: whiteIn(picture, 0, height - 1, width, height),
  };
}

function edgesOfPaper(file) {
  const DOTS = 600; // per inch
  const DEEP = 8; // dots. The outermost one doesn't count: it can be half outside the page.
  const points = poppler('pdfinfo', [file]).match(/Page size: +([\d.]+) x ([\d.]+)/);
  const [width, height] = points.slice(1).map((value) => Math.ceil((value / 72) * DOTS));
  const strip = (x, y, width, height) => readPdf(file, DOTS, { x, y, width, height });
  return {
    left: whiteIn(strip(0, 0, DEEP, height), 1, 0, DEEP, height),
    right: whiteIn(strip(width - DEEP, 0, DEEP, height), 0, 0, DEEP - 1, height),
    top: whiteIn(strip(0, 0, width, DEEP), 0, 1, width, DEEP),
    bottom: whiteIn(strip(0, height - DEEP, width, DEEP), 0, 0, width, DEEP - 1),
  };
}

// All words of a PDF
export function textOf(file) {
  const raw = poppler('pdftotext', ['-enc', 'UTF-8', '-raw', file, '-'], 'latin1');
  // Some versions of pdftotext write a letter such as 𝓁 as two halves. This puts them together again.
  const HALVES = /\xed([\xa0-\xaf])([\x80-\xbf])\xed([\xb0-\xbf])([\x80-\xbf])/g;
  const whole = raw.replace(HALVES, (_, ...bytes) => {
    const [a, b, c, d] = bytes.slice(0, 4).map((byte) => byte.charCodeAt(0) & 0x3f);
    const letter = String.fromCharCode(0xd000 | (a << 6) | b, 0xd000 | (c << 6) | d);
    return Buffer.from(letter, 'utf8').toString('latin1');
  });
  return Buffer.from(whole, 'latin1').toString('utf8');
}

// Does a file tell something about the computer it was made on? Its folders, a server of its own, or its owner's name
export function tellsAboutComputer(file) {
  const raw = fs.readFileSync(file, 'latin1');
  if (/(Users|home)[\\/]|localhost|file:\/\/|HeadlessChrome/i.test(raw)) return true;
  const owner = os.userInfo().username.toLowerCase();
  return owner.length > 4 && raw.toLowerCase().includes(owner); // a short name can be there by chance
}

// Poppler reads PDFs: pdftoppm makes pictures of their pages, pdftotext and pdfinfo say what is in them.
// Only the small pictures of the A4 sheets and the tests need it.
import { execFileSync } from 'node:child_process';

const HOW_TO_GET_IT = `It belongs to Poppler, which is free. Install it, open a new terminal and try again:
  Windows          winget install oschwartz10612.Poppler
  macOS            brew install poppler
  Debian, Ubuntu   sudo apt install poppler-utils`;

// poppler('pdfinfo', ['some.pdf']) gives back what the program says, as text in the encoding you name
export function poppler(program, args, encoding = 'utf8') {
  try {
    return execFileSync(program, args.map(String), { encoding, maxBuffer: 2 ** 28 });
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error(`The program ${program} was not found. ${HOW_TO_GET_IT}`);
    throw error;
  }
}

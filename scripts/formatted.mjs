// Writes a generated file the way Prettier would, so that npm run format:check has nothing to say about it and the
// same data always gives the same bytes.
import fs from 'node:fs';
import path from 'node:path';
import prettier from 'prettier';

// content is text, or data that becomes JSON
export async function formatted(file, content) {
  const text = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
  const options = await prettier.resolveConfig(file);
  return prettier.format(text, { ...options, filepath: file });
}

export async function writeFormatted(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, await formatted(file, content));
}

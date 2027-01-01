// A small web server for the site: npm start, then open http://localhost:4173
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SITE } from '../src/shared/site.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

// base: the site can also stand in a folder, as on GitHub Pages. /blank is an empty page, for tests.
export function startServer({ root = SITE, port = 0, base = '/' } = {}) {
  const server = http.createServer((request, response) => {
    const asked = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    if (asked === '/blank') {
      response.writeHead(200, { 'content-type': TYPES['.html'] });
      return response.end('<!DOCTYPE html><title>blank</title>');
    }
    let file = asked.startsWith(base) ? path.join(root, asked.slice(base.length)) : '';
    if (asked.endsWith('/')) file = path.join(file, 'index.html');
    if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      response.writeHead(404, { 'content-type': 'text/plain' });
      return response.end('There is no such page.');
    }
    response.writeHead(200, {
      'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((done) =>
    server.listen(port, '127.0.0.1', () =>
      done({
        url: `http://127.0.0.1:${server.address().port}${base}`,
        close: () =>
          new Promise((resolve) => {
            server.close(resolve);
            // End keep-alive connections too, including in-flight requests.
            server.closeAllConnections();
          }),
      }),
    ),
  );
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await startServer({ port: +(process.env.PORT || 4173) });
  console.log(`http://localhost:${process.env.PORT || 4173}`);
}

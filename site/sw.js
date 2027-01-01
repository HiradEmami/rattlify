// Both the manager and the worker resolve paths from the deployment root.
// Cache Storage is shared by every GitHub Pages project on the same origin.
function shelfAt(root) {
  const prefix = 'rattlify.offline.v1:' + root.href + ':';
  const address = new URL('offline/current', root).href;
  const catalog = new URL('offline/catalog.json', root).href;
  const owns = (key) => typeof key === 'string' && key.startsWith(prefix + 'kit-');
  const read = async () => {
    // CacheStorage lists caches in creation order. The newest one may
    // still be downloading. Only the final write makes a copy readable.
    for (const key of (await caches.keys()).reverse()) {
      if (!owns(key)) continue;
      const response = await caches.match(address, { cacheName: key });
      if (!response) continue;
      const state = await response.json();
      if (state.key === key) return state;
    }
    return null;
  };
  return { root, prefix, address, catalog, owns, read };
}

const shelf = shelfAt(new URL(self.registration.scope));
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

async function saved(url) {
  const current = await shelf.read();
  if (!current) return;
  const path = url.pathname.slice(shelf.root.pathname.length);
  const target = !path || path.endsWith('/') ? path + 'index.html' : path;
  if (target !== 'offline/catalog.json' && !Object.hasOwn(current.entries, target)) return;
  const resource = new URL(target, shelf.root);
  const hit = await caches.match(resource, { cacheName: current.key });
  if (hit) return hit;
  // An update in another tab can retire the kit between read and match.
  const newer = await shelf.read();
  if (newer && newer.key !== current.key) return caches.match(resource, { cacheName: newer.key });
}

async function serve(request, url) {
  // A live page can immediately announce a newer kit. Never overwrite the
  // saved edition just because somebody visited one page while online.
  const hub = new URL('offline/index.html', shelf.root);
  // The fallback is already a second navigation. Serve the saved manager
  // directly instead of waiting for the same unavailable network twice.
  if (request.mode === 'navigate' && url.pathname === hub.pathname && url.search === '?missing=1') {
    const manager = await saved(hub).catch(() => null);
    if (manager) return manager;
  }
  let response;
  try {
    response = await fetch(request, { signal: AbortSignal.timeout(4500) });
    if (response.status < 500) return response;
  } catch {}
  const cached = await saved(url).catch(() => null);
  if (cached) return cached;
  if (response) return response;
  if (request.mode === 'navigate' && url.pathname !== hub.pathname && (await saved(hub).catch(() => null))) {
    hub.search = '?missing=1';
    return Response.redirect(hub.href, 302);
  }
  return Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || (request.mode !== 'navigate' && request.cache === 'no-store')) return;
  const url = new URL(request.url);
  if (url.origin !== shelf.root.origin || !url.pathname.startsWith(shelf.root.pathname)) return;
  if (
    request.mode !== 'navigate' &&
    !/\.(?:html|webp|pdf|png|webmanifest)$/.test(url.pathname) &&
    url.href !== shelf.catalog
  )
    return;
  event.respondWith(serve(request, url));
});

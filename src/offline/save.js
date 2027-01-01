// A failed, cancelled or interrupted transfer must not replace the last
// working copy. A single metadata write commits the entire staged kit.
async function register() {
  const url = new URL('sw.js', shelf.root);
  const workers = await navigator.serviceWorker.getRegistrations();
  const existing = workers.find((w) => w.scope === shelf.root.href);
  if (existing && [existing.active, existing.installing, existing.waiting].some((w) => w && w.scriptURL !== url.href))
    throw Error('scope');
  const reg = await navigator.serviceWorker.register(url, { scope: shelf.root.href, updateViaCache: 'none' });
  const ready = () => reg.active?.state === 'activated' && navigator.serviceWorker.controller?.scriptURL === url.href;
  for (let i = 0; i < 150 && !ready(); i++) await new Promise((r) => setTimeout(r, 100));
  if (!ready()) throw Error('worker');
}
async function cleanup(keep) {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => shelf.owns(k) && k !== keep).map((k) => caches.delete(k)));
}
async function locked(work) {
  return navigator.locks.request(shelf.prefix, { ifAvailable: true }, (lock) => {
    if (!lock) throw Error('busy');
    return work();
  });
}
async function removeKit() {
  return locked(async () => {
    await cleanup();
    const reg = await navigator.serviceWorker.getRegistration(shelf.root);
    const script = new URL('sw.js', shelf.root).href;
    if (reg?.scope === shelf.root.href && reg.active?.scriptURL === script) await reg.unregister();
  });
}
async function contents(response, file) {
  if (!response?.ok || response.status !== 200 || response.redirected) throw Error('missing');
  const data = await response.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const hash = Array.from(digest, (b) => b.toString(16).padStart(2, '0')).join('');
  if (data.byteLength !== file.size || hash !== file.hash) throw Error('changed');
  return new Response(data, {
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Length': String(data.byteLength),
    },
  });
}
async function saveKit(catalog, selection, controller, progress) {
  return locked(async () => {
    const { signal } = controller;
    const old = await shelf.read();
    const previous = old ? await caches.open(old.key) : null;
    await cleanup(old?.key);
    await register();
    signal.throwIfAborted();
    const key = shelf.prefix + 'kit-' + crypto.randomUUID();
    const cache = await caches.open(key);
    let bytes = 0;
    const queue = Object.keys(selection.entries);
    const load = async () => {
      while (queue.length) {
        signal.throwIfAborted();
        const name = queue.shift(),
          url = new URL(name, shelf.root),
          file = catalog.files[name];
        let response;
        if (old?.entries[name] === file.hash) {
          const hit = await previous.match(url);
          if (hit) response = await contents(hit, file).catch(() => null);
        }
        if (!response) {
          const combined = AbortSignal.any([signal, AbortSignal.timeout(60000)]);
          const download = await fetch(url, {
            cache: 'no-store',
            credentials: 'omit',
            redirect: 'error',
            signal: combined,
          });
          response = await contents(download, file);
        }
        signal.throwIfAborted();
        await cache.put(url, response);
        bytes += file.size;
        progress(bytes, selection.size);
      }
    };
    try {
      const jobs = Array.from({ length: 4 }, () =>
        load().catch((error) => {
          controller.abort(error);
          throw error;
        }),
      );
      await Promise.allSettled(jobs);
      signal.throwIfAborted();
      const keys = await cache.keys();
      if (keys.length !== Object.keys(selection.entries).length) throw Error('incomplete');
      await cache.put(shelf.catalog, Response.json(catalog));
      const state = { ...selection, key, updated: Date.now() };
      signal.throwIfAborted();
      await cache.put(shelf.address, Response.json(state));
      await cleanup(key).catch(() => {});
      return state;
    } catch (error) {
      await caches.delete(key);
      throw error;
    }
  });
}

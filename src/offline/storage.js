// Both the manager and the worker resolve paths from the deployment root.
// Cache Storage is shared by every GitHub Pages project on the same origin.
export function shelfAt(root) {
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

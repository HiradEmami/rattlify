// Selecting a language adds its own pages to the shared English fallback.
// Compare the selected resources, so an unrelated translation cannot make
// the reader's saved edition look out of date.
export function plan(catalog, languages, prints) {
  if (catalog.schema !== 1 || !catalog.packs?.en) throw Error('catalog');
  const chosen = Object.keys(catalog.packs).filter((l) => l === 'en' || languages.includes(l));
  const paths = new Set([...chosen.flatMap((l) => catalog.packs[l]), ...(prints ? catalog.prints : [])]);
  let size = 0;
  const entries = {};
  for (const path of paths) {
    const file = catalog.files[path];
    if (
      !/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:html|png|pdf|webp|webmanifest)$/.test(path) ||
      !/^[0-9a-f]{64}$/.test(file.hash) ||
      !Number.isSafeInteger(file.size) ||
      file.size <= 0
    )
      throw Error('catalog');
    entries[path] = file.hash;
    size += file.size;
  }
  return { languages: chosen, prints, size, entries };
}
export function matches(a, b) {
  return (
    !!a &&
    !!b &&
    Object.keys(a.entries).length === Object.keys(b.entries).length &&
    Object.keys(b.entries).every((p) => a.entries[p] === b.entries[p])
  );
}

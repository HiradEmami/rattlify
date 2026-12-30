import { maxLength } from './engine.js';
export const isImport = (mode) => mode === 'mutation' || mode === 'museum' || mode === 'duel';
// Use a URL fragment only when a learner chooses to share. No account or network service.
export function encode({ mode, a, b, code }) {
  const bytes = new TextEncoder().encode(code);
  const payload = btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
  return '#p1/' + [mode, a, b, payload].join('/');
}
export function decode(hash, catalog) {
  if (hash.length > 7400) return null;
  const starter = /^#v1\/([a-z]+)\/(\d{1,3})\/(\d{1,3})\/0$/.exec(hash);
  if (
    starter &&
    !isImport(starter[1]) &&
    Object.hasOwn(catalog, starter[1]) &&
    Number(starter[2]) <= 255 &&
    Number(starter[3]) <= 255
  ) {
    return { mode: starter[1], a: Number(starter[2]), b: Number(starter[3]), code: catalog[starter[1]].code };
  }
  const m = /^#p1\/([a-z]+)\/(\d{1,3})\/(\d{1,3})\/([A-Za-z0-9_-]*)$/.exec(hash);
  if (!m || (!isImport(m[1]) && !Object.hasOwn(catalog, m[1])) || Number(m[2]) > 255 || Number(m[3]) > 255) return null;
  try {
    const bytes = Uint8Array.from(atob(m[4].replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
    const code = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    if (code.length > maxLength || /[\0\r]/.test(code)) return null;
    const state = { mode: m[1], a: Number(m[2]), b: Number(m[3]), code };
    return encode(state) === hash ? state : null;
  } catch {
    return null;
  }
}

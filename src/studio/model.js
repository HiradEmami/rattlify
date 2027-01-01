// The order is part of the shared link format. Append new choices, never reorder them.
export const slots = ['color', 'hat', 'mood', 'outfit', 'prop', 'scene'];
export const counts = [8, 6, 6, 6, 6, 6];
export const avatarKey = 'rattlify.studio.v1';
export const original = counts.map(() => 0);
export const encodeLook = (look) => '#ra1-' + look.join('');
export function decodeLook(code) {
  if (typeof code !== 'string' || !/^#ra1-[0-7][0-5]{5}$/.test(code)) return null;
  return Array.from(code.slice(5), Number);
}
export function readLook() {
  try {
    return decodeLook(localStorage.getItem(avatarKey));
  } catch {
    return null;
  }
}
export function shuffleLook(current) {
  const look = counts.map((n) => Math.floor(Math.random() * n));
  if (encodeLook(look) === encodeLook(current)) look[0] = (look[0] + 1) % counts[0];
  return look;
}

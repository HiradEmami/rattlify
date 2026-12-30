import { badgeArt } from '../shared/stickers.mjs';

// The final card spans both columns of the activities grid.
export function passportLink(to, text) {
  return `<a class="break-game passport-link" href="${to('passport')}">${badgeArt('passport')}<span><strong>${text.title}</strong>${text.description}</span><b>${text.open}</b></a>`;
}

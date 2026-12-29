import { booklet } from './scene.mjs';

// Sits just below the activities grid, spanning both columns.
export function passportLink(to, text) {
  return `<a class="break-game passport-link" href="${to('passport')}"><span><strong>${booklet()} ${text.title}</strong>${text.description}</span><b>${text.open}</b></a>`;
}

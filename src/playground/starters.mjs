import { listings } from '../xray/sources.mjs';
import { examples } from '../xray/model.js';

// Each suggestion is a visible, reversible change to a starter, never an edit to a learner's draft.
const changes = {
  guard: ['< 256', '≤ 256'],
  plain: ['u8 {', 'u8\n    requires { score + bonus < 256 }\n{'],
  checked: ['Option<u8>', 'u8', 'checked_add', 'wrapping_add'],
  wrap: ['u8 {', 'u8\n    ensures { result ≡ score + bonus }\n{'],
  strict: ['\n{', '\n    ensures { (total ≤ limit) → (result ≡ true) }\n{'],
  inclusive: ['total <= limit', 'total < limit'],
  halves: ['u8 {', 'u8\n    ensures { result ≡ (a + b) / 2 }\n{'],
  sum: ['    (a + b) / 2', '    a / 2 + b / 2'],
  repair: [' + (a % 2 + b % 2) / 2', ''],
};
export function starters() {
  const sources = listings();
  const catalog = {};
  for (const [group, config] of Object.entries(examples)) {
    for (const mode of config.modes) {
      const { name, code } = sources[mode];
      const edits = changes[mode];
      let change = code;
      for (let i = 0; i < edits.length; i += 2) {
        if (!change.includes(edits[i])) throw new Error('Review playground edit for ' + mode);
        change = change.replace(edits[i], edits[i + 1]);
      }
      const [a, b] = mode === 'guard' ? config.edge : config.witness;
      catalog[mode] = { group, name, code, change, a, b };
    }
  }
  return catalog;
}

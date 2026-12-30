// Only lesson goals from this browser count. A shared link or a Passport
// snapshot cannot grant course credit.
export function graduation(ids, saved, last) {
  const closed = new Set(Array.isArray(saved) ? saved : []);
  const open = ids.filter((id) => !closed.has(id));
  return {
    done: ids.length - open.length,
    total: ids.length,
    earned: ids.length > 0 && open.length === 0,
    next: open.includes(last) ? last : open[0],
  };
}

export function displayName(value) {
  // Keep accents and joining marks, including ZWNJ in Persian names.
  return value
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '')
    .trim()
    .replace(/\s+/gu, ' ')
    .normalize('NFC');
}
export function canIssue(status, name) {
  return status.earned && name.length <= 90 && /[\p{L}\p{N}]/u.test(name);
}

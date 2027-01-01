// The reports document the events. All functions and example inputs below are
// original teaching models for the Playground interpreter.
export const exhibits = [
  {
    id: 'ariane',
    year: 1996,
    source: 'https://docenti.ing.unipi.it/~a009435/issw/extra/esa-x-1819eng.pdf#page=8',
    min: 0,
    max: 100,
    step: 1,
    start: 68,
    code: [
      `fn pack(extra: u64) -> u64
    ensures { result ≤ 32767 }
{ 32700 + extra }`,
      `fn pack(extra: u64) -> u64
    requires { 32700 + extra ≤ 32767 }
    ensures { result ≤ 32767 }
{ 32700 + extra }`,
    ],
  },
  {
    id: 'mars',
    year: 1999,
    source: 'https://discovery.larc.nasa.gov/discovery/PDF_FILES/MCO_report_2.pdf#page=16',
    min: 0,
    max: 200,
    step: 20,
    start: 20,
    code: [
      `fn to_metric(lbf_s: u64) -> u64
    ensures { result ≡ lbf_s * 445 / 100 }
{ lbf_s }`,
      `fn to_metric(lbf_s: u64) -> u64
    ensures { result ≡ lbf_s * 445 / 100 }
{ lbf_s * 445 / 100 }`,
    ],
  },
  {
    id: 'azure',
    year: 2012,
    source: 'https://azure.microsoft.com/en-us/blog/summary-of-windows-azure-service-disruption-on-feb-29th-2012/',
    min: 1,
    max: 29,
    step: 1,
    start: 29,
    code: [
      `fn next_feb(day: u8) -> u8
    requires { 1 ≤ day ∧ day ≤ 29 }
    ensures { 1 ≤ result ∧ result ≤ 28 }
{ day }`,
      `fn next_feb(day: u8) -> u8
    requires { 1 ≤ day ∧ day ≤ 29 }
    ensures { 1 ≤ result ∧ result ≤ 28 }
{ if day == 29 { 28 } else { day } }`,
    ],
  },
  {
    id: 's3',
    year: 2017,
    source: 'https://aws.amazon.com/message/41926/',
    min: 0,
    max: 12,
    step: 1,
    start: 9,
    code: [
      `fn remaining(remove: u8) -> u8
    requires { remove ≤ 12 }
    ensures { result ≥ 4 }
{ 12 - remove }`,
      `fn remaining(remove: u8) -> u8
    requires { remove + 4 ≤ 12 }
    ensures { result ≥ 4 }
{ 12 - remove }`,
    ],
  },
];
export function initial(item) {
  return { id: item.id, value: item.start, fixed: false };
}
export function shareHash({ id, value, fixed }) {
  return '#b1/' + id + '/' + value + '/' + Number(fixed);
}
export function readHash(hash) {
  const parts = /^#b1\/([a-z0-9]+)\/(0|[1-9]\d{0,2})\/([01])$/.exec(hash);
  if (!parts) return null;
  const [, id, num, flag] = parts;
  const item = exhibits.find((e) => e.id === id);
  const value = Number(num);
  if (!item || value < item.min || value > item.max || (value - item.min) % item.step !== 0) return null;
  return { id, value, fixed: flag === '1' };
}

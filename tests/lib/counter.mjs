// Counts what is right and prints what is wrong
export function counter(name) {
  let good = 0;
  let bad = 0;
  const is = (what, ok, saw = '') => {
    if (ok) return good++;
    bad++;
    console.log(`FAIL ${name}: ${what}`, typeof saw === 'string' ? saw : JSON.stringify(saw));
  };
  const end = () => {
    console.log(`${name}: ${good} ok, ${bad} not ok`);
    process.exitCode = bad ? 1 : 0;
  };
  return { is, end };
}

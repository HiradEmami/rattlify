export const start = 'add-bonus-plain';

// A passing case can contain a command that failed. Upstream error tests have a
// third shape: the test command itself passed while checking compiler diagnostics.
export function kind(run) {
  if (run.steps.some((step) => step.expected === 'fail')) return 'refusal';
  if (run.source) return 'upstream';
  if (run.steps.some((step) => step.check === 'run')) return 'run';
  if (run.tool === 'antt') return 'check';
  return 'proof';
}

export function searchText(run, words) {
  return [
    run.id,
    words.names[run.id],
    words.summaries?.[run.id],
    words.tools[run.tool],
    words.kinds[kind(run)],
    run.about,
    ...run.claims.flatMap((c) => [c.id, c.what, c.origin?.path]),
    ...run.files.flatMap((file) => [file.path, file.code]),
    ...run.steps.flatMap((step) => [step.check, step.command, step.stdout, ...(step.said ?? [])]),
  ]
    .join(' ')
    .toLowerCase();
}

export function matches(run, text, query, tool, category) {
  return (
    (!tool || run.tool === tool) &&
    (!category || kind(run) === category) &&
    query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((part) => text.includes(part))
  );
}

export function replay(run) {
  const home = run.tool === 'rust' ? '' : 'RATTLE_HOME=/path/to/rattle ';
  return home + 'npm run verify:samples -- ' + run.id;
}

const $ = (selector) => document.querySelector(selector);
const put = (selector, text) => ($(selector).textContent = text);
const element = (tag, text, cls) => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const link = (text, href) => {
  const a = element('a', text);
  a.href = href;
  return a;
};
const upstream = (path, lines) => {
  const type = path.endsWith('/') ? 'tree' : 'blob';
  const range = lines ? '#L' + lines[0].replace('-', '-L') : '';
  return archive.repository + '/' + type + '/' + archive.revision + '/' + path + range;
};
const { cases, tools, revision } = archive;
const entries = [...document.querySelectorAll('[data-case]')];
const search = cases.map((run) => searchText(run, T));
const mobile = matchMedia('(max-width: 800px)');
let current;
let visible;

// Colour just the tokens. Adding the newlines as text keeps copying lossless.
function listing(code, ranges) {
  const root = $('#source');
  root.replaceChildren();
  // The course marks a gap between consecutive upstream ranges with one ellipsis line.
  const numbers = ranges?.flatMap((range, part) => {
    const [first, last] = range.split('-').map(Number);
    const block = Array.from({ length: last - first + 1 }, (_, i) => first + i);
    return part ? ['…', ...block] : block;
  });
  const tokens =
    /\/\/.*|->|"(?:[^"\\]|\\.)*"|\b(?:pub|fn|let|mut|if|else|use|from|return|while|for|in|struct|match|impl|enum|trait|type|mod|loop|as|true|false)\b|\b(?:requires|ensures|invariant|measure|ghost|result)\b|\b(?:[iu]\d+|usize|bool|char|\d+)\b|\b\w+(?=\()/g;
  const lines = code.split('\n');
  lines.forEach((line, n) => {
    if (n) root.append('\n');
    if (!line && n === lines.length - 1) return;
    const row = element('span', '', 'line');
    row.dataset.line = numbers?.[n] ?? n + 1;
    let pos = 0;
    for (const { 0: word, index } of line.matchAll(tokens)) {
      const cls = word.startsWith('//')
        ? 'comment'
        : word === '->'
          ? 'operator'
          : /^(requires|ensures|invariant|measure|ghost|result)$/.test(word)
            ? 'contract'
            : /^("|[iu]\d|usize|bool|char|\d)/.test(word)
              ? 'value'
              : line[index + word.length] === '('
                ? 'call'
                : 'keyword';
      row.append(line.slice(pos, index), element('span', word, cls));
      pos = index + word.length;
    }
    row.append(line.slice(pos));
    root.append(row);
  });
}

function showFile() {
  const file = current.files[$('#file').selectedIndex];
  put('#position', current.files.length > 1 ? $('#file').selectedIndex + 1 + ' / ' + current.files.length : '');
  const copy = file.madeOf === 'copy';
  $('#copy-file').hidden = copy;
  $('.editor pre').hidden = copy;
  $('#copy-note').hidden = !copy;
  $('#path-note').hidden = !/\{(?:rattle|antt)\}/.test(file.code);
  listing(file.code ?? '', file.lines);
  const origin = [T.file[file.madeOf], ...(file.samples ?? [])];
  if (file.lines) origin.push(file.path + ' · ' + file.lines.join(', '));
  if (copy) origin.push(file.of);
  put('#origin', origin.join(' · '));
  $('#full').hidden = !(file.lines || copy);
  if (!$('#full').hidden) $('#full').href = upstream(file.upstream ?? file.path, file.lines);
  else $('#full').removeAttribute('href');
}

function showSteps(run) {
  const root = $('#steps');
  root.replaceChildren();
  for (const step of run.steps) {
    const row = element('section', '', 'step');
    const header = element('div', '', 'step-head');
    const status = element('span', '', 'outcome');
    status.append(
      element('span', T.expected + ' ' + T.outcome[step.expected]),
      element('strong', T.actual + ' ' + T.outcome[step.outcome]),
    );
    header.append(element('h4', T.checks[step.check]), status);
    row.append(header, element('code', step.command));
    const output = (title, text) => {
      const pre = element('pre', text);
      pre.dir = 'ltr';
      row.append(element('strong', title), pre);
    };
    if (step.said) output(T.diagnostics, step.said.join('\n'));
    if (step.stdout !== undefined) output(step.result === 'pass' ? T.output : T.expectedOutput, step.stdout);
    if (step.wrong) output(T.fail, step.wrong.join('\n'));
    if (step.says || step.never) {
      const details = element('details', '');
      details.append(element('summary', T.constraints));
      if (step.says) details.append(element('b', T.says), element('pre', step.says.join('\n')));
      if (step.never) details.append(element('b', T.never), element('pre', step.never.join('\n')));
      row.append(details);
    }
    root.append(row);
  }
}

function evidence(run) {
  const about = $('#about');
  const note = T.summaries?.[run.id];
  about.textContent = note ?? run.about;
  if (note) {
    about.removeAttribute('lang');
    about.removeAttribute('dir');
  } else {
    about.lang = 'en';
    about.dir = 'ltr';
  }
  const claims = $('#claims');
  claims.replaceChildren();
  if (run.claims.length) claims.append(element('h4', T.samples));
  else claims.append(element('p', T.noSample));
  if (run.id.startsWith('bridge-')) claims.append(link(T.bridge, T.bridgeLink));
  for (const { id, lesson, what, origin, hash } of run.claims) {
    const item = element('div', '', 'claim');
    const finding = element('span', what ?? T.unverified);
    if (what) finding.lang = 'en';
    item.append(link(id, T.learn + '#' + lesson), finding);
    if (origin) {
      for (const lines of origin.lines) item.append(link(origin.path + ' · ' + lines, upstream(origin.path, [lines])));
    }
    item.append(element('code', 'SHA-256 ' + hash));
    claims.append(item);
  }
  for (const [id, changes] of Object.entries(run.replace ?? {}))
    for (const [before, after] of Object.entries(changes))
      claims.append(element('p', T.replacement(id, before, after)));
  const sources = $('#sources');
  sources.replaceChildren();
  if (run.source) {
    sources.append(element('h4', T.upstreamSource));
    for (const path of run.source) sources.append(link(path, upstream(path)));
  }
  const terms = $('#hashes');
  terms.replaceChildren();
  const term = (title, value) => {
    const dd = element('dd', '');
    dd.append(value);
    terms.append(element('dt', title), dd);
  };
  if (run.tool === 'rust') term(T.tools.rust, tools.rustc);
  else {
    term(T.revision, link(revision, archive.repository + '/commit/' + revision));
    term(T.tools[run.tool], tools[run.tool]);
    if (run.tool === 'rattle') term('Bazel', tools.bazel);
  }
  term(T.definition, 'SHA-256 ' + run.definition);
  $('#definition').href = T.verification + 'cases/' + run.id + '/case.json';
  $('#report').href = T.report + '#' + run.id;
}

function render(run) {
  current = run;
  const passed = run.result === 'pass';
  const name = T.names[run.id] ?? run.id;
  document.title = name + ' · ' + T.title;
  put('#name', name);
  put('#case-id', run.id);
  put('#verdict b', passed ? T.pass : T.fail);
  $('#verdict').dataset.result = run.result;
  put('#identity', run.tool === 'rust' ? tools.rustc.split(' (')[0] : T.tools[run.tool] + ' ' + revision.slice(0, 7));
  put('#summary span', T.kind[kind(run)]);
  const errorTest = run.claims.some((claim) => claim.what === 'printed by the compiler in its own test');
  const explanation = [
    passed && kind(run) === 'refusal' && T.refused,
    passed && errorTest && T.refusedTest,
    run.source && T.upstream,
  ]
    .filter(Boolean)
    .join(' ');
  put('#explain', explanation);
  $('#explain').hidden = !explanation;
  $('#file').replaceChildren(
    ...run.files.map((file, index) => {
      const title = file.lines ? file.path.split('/').pop() + ' · ' + file.samples[0] : file.path;
      return new Option(title, String(index));
    }),
  );
  showFile();
  showSteps(run);
  put('#setup', run.tool === 'rust' ? T.rustSetup : run.tool === 'antt' ? T.anttSetup : T.setup);
  put('#replay', replay(run));
  evidence(run);
}

function activeRow() {
  const list = $('#cases');
  const entry = list.querySelector('[aria-current]');
  if (!entry || !list.clientHeight) return;
  const gap = entry.offsetTop - list.scrollTop;
  if (gap < 0 || gap + entry.offsetHeight > list.clientHeight)
    list.scrollTop = entry.offsetTop - (list.clientHeight - entry.offsetHeight) / 2;
}

function expand(open) {
  $('#browse').setAttribute('aria-expanded', String(open));
  $('#cases').classList.toggle('open', open);
  if (open) activeRow();
}
function update(run) {
  $('#empty').hidden = !!run;
  $('article').hidden = !run;
  $('#share').hidden = !run;
  $('#browse').disabled = !run;
  $('#previous').disabled = $('#next').disabled = visible.length < 2;
  for (const entry of entries) {
    const active = entry.dataset.case === run?.id;
    if (active) entry.setAttribute('aria-current', 'true');
    else entry.removeAttribute('aria-current');
    entry.tabIndex = active ? 0 : -1;
  }
  if (run && current !== run) render(run);
  activeRow();
}

function filter() {
  visible = cases.filter((run, i) => {
    const show = matches(run, search[i], $('#query').value, $('#tool').value, $('#kind').value);
    entries[i].hidden = !show;
    return show;
  });
  put('#count', T.count(visible.length));
}

function reset() {
  $('#query').value = $('#tool').value = $('#kind').value = '';
  filter();
}

function searchCases() {
  $('#bad').hidden = true;
  filter();
  const run = visible.includes(current) ? current : visible[0];
  if (run && run !== current) history.replaceState(null, '', '#' + run.id);
  expand(mobile.matches && !!run);
  update(run);
  if (!mobile.matches && run && $('article').getBoundingClientRect().top < 0) $('article').scrollIntoView();
}

function load() {
  const id = location.hash.slice(1) || start;
  const run = cases.find((item) => item.id === id);
  $('#bad').hidden = !!run;
  if (!visible?.includes(run)) reset();
  update(run ?? cases.find((item) => item.id === start) ?? cases[0]);
}

function choose(id) {
  if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  load();
  expand(false);
  const top = $('article').getBoundingClientRect().top;
  if (mobile.matches || top < 0 || top > innerHeight / 2) $('article').scrollIntoView();
}
$('#query').oninput = $('#tool').onchange = $('#kind').onchange = searchCases;
$('#clear').onclick = $('#reset').onclick = () => {
  reset();
  update(current);
  $('#bad').hidden = true;
  $('#query').focus();
};
$('#browse').onclick = () => expand(!$('#cases').classList.contains('open'));
$('#file').onchange = showFile;
$('#previous').onclick = () => choose(visible[(visible.indexOf(current) + visible.length - 1) % visible.length].id);
$('#next').onclick = () => choose(visible[(visible.indexOf(current) + 1) % visible.length].id);
$('#cases').onclick = (event) => {
  const a = event.target.closest('a');
  if (!a || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  choose(a.dataset.case);
  if (mobile.matches || event.detail === 0) $('#name').focus({ preventScroll: true });
};
$('aside').onkeydown = (event) => {
  if (event.target === $('#query') && event.key === 'Enter' && visible.length) {
    choose(current.id);
    $('#name').focus({ preventScroll: true });
    return;
  }
  const rows = entries.filter((entry) => !entry.hidden);
  if (event.key === 'Escape') expand(false);
  const index = rows.indexOf(event.target);
  if (index < 0 && !(event.target === $('#query') && event.key === 'ArrowDown')) return;
  const target = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: rows.length - 1 }[event.key];
  if (target === undefined || !rows.length) return;
  event.preventDefault();
  expand(true);
  rows[(target + rows.length) % rows.length].focus();
};

$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try {
    localStorage.setItem('learn-rattle.theme', JSON.stringify(root.dataset.theme));
  } catch {}
};
function sheet(title, text, note) {
  put('#sheet-title', title);
  put('#notice', note);
  put('#copy span', T.copy);
  $('#link').value = text;
  if (!$('#sheet').open) $('#sheet').showModal();
  $('#link').select();
}
async function copy(button, text) {
  try {
    await navigator.clipboard.writeText(text);
    const label = button.querySelector('span');
    label.textContent = T.copied;
    button.classList.add('copied');
    setTimeout(() => {
      label.textContent = T.copy;
      button.classList.remove('copied');
    }, 1600);
  } catch {
    sheet(button.getAttribute('aria-label') ?? T.copy, text, T.fallback);
  }
}
$('#copy-file').onclick = (e) => copy(e.currentTarget, $('#source').textContent);
$('#copy-command').onclick = (e) => copy(e.currentTarget, $('#replay').textContent);
$('#copy').onclick = (e) => copy(e.currentTarget, $('#link').value);
$('#share').onclick = () => {
  const page = location.protocol === 'file:' ? T.address : location.href.split(/[?#]/)[0];
  sheet(T.share, page + '#' + current.id, T.shareNote);
};
const picker = $('.picker');
if (picker) {
  picker.ontoggle = () => {
    for (const a of picker.querySelectorAll('a'))
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + '#' + current.id);
  };
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  });
}
window.addEventListener('hashchange', load);
mobile.addEventListener('change', () => {
  expand(false);
  activeRow();
});
$('main').hidden = false;
load();

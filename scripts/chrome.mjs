// Starts a Chrome without a window and talks to it. The tests and all scripts that draw use it.
// It needs Chrome, Chromium or Edge on this computer. If it isn't found, name it: CHROME=/path/to/chrome npm test
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../src/shared/site.mjs';

export const wait = (ms) => new Promise((done) => setTimeout(done, ms));

const PLACES = {
  win32: [
    ...['ProgramFiles', 'ProgramFiles(x86)', 'LOCALAPPDATA'].map(
      (v) => `${process.env[v]}/Google/Chrome/Application/chrome.exe`,
    ),
    `${process.env['ProgramFiles(x86)']}/Microsoft/Edge/Application/msedge.exe`,
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ],
  linux: ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'],
};
export function findChrome() {
  const found = [process.env.CHROME, ...(PLACES[process.platform] ?? PLACES.linux)].find((p) => p && fs.existsSync(p));
  if (!found) throw new Error('Chrome was not found. Say where it is: CHROME=/path/to/chrome');
  return found;
}

// Chrome lets go of its last files a moment after it has ended, so this tries for a few seconds.
// If they still can't go, that is no reason for a test to fail: the next run with this name removes them.
async function removeFolder(dir) {
  try {
    await fs.promises.rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  } catch (error) {
    console.warn(`The files of a test browser are still there: ${dir} (${error.code})`);
  }
}

// profile: a name of your own. Two runs at the same time need two names.
// Its files are in .work/chrome/ while it is open, and close() removes them.
export async function openChrome({ profile, width = 1360, height = 850, args = [] }) {
  const dir = path.join(ROOT, '.work', 'chrome', profile);
  const portFile = path.join(dir, 'DevToolsActivePort');
  await removeFolder(dir); // left behind by a run that broke off
  fs.mkdirSync(dir, { recursive: true });
  fs.rmSync(portFile, { force: true });
  const chrome = spawn(
    findChrome(),
    [
      '--headless=new',
      '--remote-debugging-port=0',
      '--no-first-run',
      '--disable-gpu',
      '--disable-sync',
      '--disable-extensions',
      '--disable-ipc-flooding-protection',
      ...(process.platform === 'linux' && process.env.CI ? ['--no-sandbox'] : []),
      ...args,
      `--user-data-dir=${dir}`,
      `--window-size=${width},${height}`,
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  const ended = new Promise((done) => chrome.once('exit', done));
  const stop = async () => {
    chrome.kill(); // does nothing if it has ended already
    await Promise.race([ended, wait(5000)]);
    await removeFolder(dir);
  };

  let target;
  for (let i = 0; i < 200 && !target; i++) {
    await wait(100);
    try {
      const port = fs.readFileSync(portFile, 'utf8').split('\n')[0];
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      target = list.find((t) => t.type === 'page');
    } catch {} // it is still starting
  }
  if (!target) {
    await stop();
    throw new Error('Chrome did not start');
  }

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((done) => (socket.onopen = done));
  const open = new Map();
  const listeners = [];
  const logs = []; // what the page wrote to its console, and its mistakes
  let id = 0;
  const cdp = (method, params = {}) =>
    new Promise((done, failed) => {
      open.set(++id, [done, failed]);
      socket.send(JSON.stringify({ id, method, params }));
    });
  socket.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) {
      const [done, failed] = open.get(m.id);
      open.delete(m.id);
      return m.error ? failed(new Error(m.error.message)) : done(m.result);
    }
    if (m.method === 'Runtime.exceptionThrown') {
      const { exception, text } = m.params.exceptionDetails;
      logs.push('EXCEPTION ' + (exception?.description || text));
    } else if (m.method === 'Runtime.consoleAPICalled') {
      logs.push(m.params.type + ' ' + m.params.args.map((a) => a.value ?? a.description).join(' '));
    } else if (m.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true });
    for (const listener of listeners) listener(m);
  };
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Network.enable');

  // JavaScript in the page. Its value comes back, also if it is a promise.
  const run = async (expression, options = {}) => {
    const r = await cdp('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
      userGesture: true,
      ...options,
    });
    if (!r.exceptionDetails) return r.result.value;
    const { exception, text } = r.exceptionDetails;
    throw new Error(`${exception?.description || text}\n  in ${expression.slice(0, 300)}`);
  };
  const photo = async (options = {}) =>
    Buffer.from((await cdp('Page.captureScreenshot', { format: 'png', ...options })).data, 'base64');
  const close = async () => {
    await Promise.race([cdp('Browser.close').catch(() => {}), wait(1000)]);
    await Promise.race([ended, wait(1000)]);
    await stop();
  };
  return { cdp, run, photo, logs, wait, close, listen: (f) => listeners.push(f) };
}

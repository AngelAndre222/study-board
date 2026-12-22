// Shared by the browser tests: loads one engine file the way a board does, with a fixed clock,
// a fixed random source, aff.json beside the engine, and a stand-in for the claude.ai database.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');

// Engines are identified by content. Version labels are not reliable: seven commits all say v1.8.1.
const ENGINES = {
  'v1.9.0': { file: 'test/fixtures/board-v1.9.0.js', commit: '2179893e8c97b735074ad01ce0732e6ef144cf16', sha: 'ed57c63557628be909413ba351633ee7cc284d11afe4b94c4454b9e33a4b3618' },
  'v1.11.0': { file: 'test/fixtures/board-v1.11.0.js', commit: '9727311350fb28b02cd81caac023d384b8cd4c06', sha: '4a02ba0b8b90d6f8d9ebb4462a5b8d3dd0b1979635fdf0b9e8f3af7b77425080' },
  current: { file: 'board.js' },
};
function engines() {
  const out = {}, seen = {};
  for (const name in ENGINES) {
    const E = ENGINES[name], js = read(E.file), h = sha(js);
    if (E.sha && E.sha !== h) throw new Error(`${E.file} is not commit ${E.commit}: sha256 ${h}`);
    if (seen[h]) throw new Error(`${name} and ${seen[h]} are the same file, so comparing them proves nothing`);
    seen[h] = name;
    out[name] = js;
  }
  return out;
}

async function open(browser, js, opts = {}) {
  const context = await browser.newContext({ viewport: { width: opts.width || 390, height: 844 }, colorScheme: opts.scheme || 'dark', deviceScaleFactor: opts.scale || 1 });
  await context.route('**/*', (r) => {
    const p = new URL(r.request().url()).pathname;
    if (p === '/board.js') return r.fulfill({ contentType: 'text/javascript', body: js });
    if (p === '/aff.json') return r.fulfill({ contentType: 'application/json', body: read('aff.json') });
    // the host page has its own light look, as a chat widget can
    return r.fulfill({ contentType: 'text/html', body: '<!doctype html><meta charset="utf-8"><style>:root{--surface-2:#fff;--border:#ccc;--text-primary:#111;--text-danger:#b00}body{margin:12px;font-family:serif;background:#fff}button{background:#fff;border:1px solid #999;color:#000;font:14px serif}</style><body><div id="sb"></div>' });
  });
  await context.addInitScript(({ docs, local }) => {
    Date.now = () => 1766300000000;
    Math.random = () => 0.3;
    const later = window.setTimeout;
    window.setTimeout = (f, ms, ...a) => later(f, ms === 800 ? 0 : ms, ...a); // the save delay
    window.LOG = [];
    window.DOCS = docs || {};
    for (const k in local || {}) localStorage.setItem(k, local[k]);
    window.sendPrompt = (t) => LOG.push('send ' + t);
    window.claude = { use: async (n) => (n === 'user' ? { id: async () => 'u1' } : { doc: (p) => ({
      get: async () => ({ exists: p in DOCS, data: () => structuredClone(DOCS[p]) }),
      set: async (v) => { DOCS[p] = structuredClone(v); },
    }) }) };
  }, { docs: opts.docs, local: opts.local });
  const page = await context.newPage();
  page.problems = [];
  page.on('pageerror', (e) => page.problems.push(e.message));
  await page.goto('http://board.test/');
  await page.addScriptTag({ url: 'http://board.test/board.js' });
  return page;
}
// Starts a board and waits for its affirmations and saved progress.
async function start(page, board, extra = {}) {
  const got = page.waitForResponse('**/aff.json');
  await page.evaluate(([D, x]) => { Object.assign(D, x); D.onPart = (r) => LOG.push('part ' + JSON.stringify(r)); window.D = D; SB(D); }, [board, extra]);
  await (await got).finished();
  await page.evaluate(() => new Promise((r) => setTimeout(r, 30)));
}
const type = async (page, v) => { await page.fill('#sbin', v); await page.press('#sbin', 'Enter'); };
const tap = (page, sel) => page.click(sel);
const keys = async (page, s) => { for (const k of s) await page.click(`[data-k="${k}"]`); };

// Runs jobs four at a time.
async function all(jobs) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < jobs.length) { const n = i++; out[n] = await jobs[n](); } }));
  return out;
}
module.exports = { chromium, root, read, engines, ENGINES, open, start, type, tap, keys, all };

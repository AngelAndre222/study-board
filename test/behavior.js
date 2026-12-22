// Plays the same boards and the same actions through three engines and compares everything a learner
// or a host page could notice, apart from looks. Pairs: v1.9.0 to current, and v1.11.0 to current.
const { chromium, read, engines, open, start, type, tap, all } = require('./browser');
const { boards } = require('./boards');
const { makeAll } = require('./saves');
const SEEDS = 12, ACTIONS = 150;
const fail = [];

// One random but repeatable session. Returns a line per action.
async function play(browser, js, name, seed) {
  const page = await open(browser, js);
  await start(page, boards[name]);
  const log = await page.evaluate(async ([seed, ACTIONS]) => {
    let s = seed;
    const R = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return (s >> 8) % n; };
    const pool = [];
    D.parts.forEach((x) => x.fs.forEach((F) => { if (F.t === 'c') { pool.push(...F.a, ...F.a, ...F.a, ...Object.keys(F.wr || {}), ...Object.keys(F.al || {}), F.a[0].slice(0, -1), 'zzz', ''); (F.b || []).forEach((z) => pool.push(...z.a, ...z.a)); } }));
    const id = (e) => e.id || ['data-a', 'data-k', 'data-o', 'data-g'].map((k) => (e.hasAttribute(k) ? k + '=' + e.getAttribute(k) : '')).join('');
    // v1.11.2 removed the Log my results button, so older engines must not tap it either
    const id2 = (e) => id(e) && id(e) !== 'data-a=log';
    const pick = (a) => a[R(a.length)];
    const own = () => JSON.stringify(Object.fromEntries(Object.keys(localStorage).sort().map((k) => [k, localStorage.getItem(k)])));
    for (let i = 0; i < ACTIONS; i++) {
      const els = [...document.querySelectorAll('#main button:not(:disabled),#nav button,#bk,#nx')].filter(id2).map((e) => [id(e), e]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
      const main = els.filter((x) => !/^data-g|^(bk|nx)$|wipe/.test(x[0]));
      const rare = els.filter((x) => /^data-a=(bd|pcs|cb|rev|clue)$/.test(x[0]));
      const input = document.querySelector('#sbin');
      if (input && R(3)) {
        input.value = pick(pool);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
        LOG.push('type');
      } else {
        const x = rare.length && !R(3) ? pick(rare) : pick(R(12) && main.length ? main : els);
        x[1].click();
        LOG.push('tap ' + x[0]);
      }
      const fb = document.querySelector('.fb'), now = document.querySelector('#sbin');
      LOG.push(JSON.stringify({
        saved: own(), buttons: els.map((x) => x[0]), message: fb ? fb.textContent.slice(2) : '', stage: document.querySelector('#stg').textContent, note: document.querySelector('#note').textContent,
        clues: [...document.querySelectorAll('.clue')].map((c) => c.textContent), pieces: [...document.querySelectorAll('.pcs .pc')].map((c) => c.textContent),
        value: now ? now.value : '', focus: document.activeElement.id || '', nav: [...document.querySelectorAll('#nav button')].map((b) => b.textContent),
      }));
    }
    await new Promise((r) => setTimeout(r, 60));
    LOG.push('database ' + JSON.stringify(DOCS));
    return LOG;
  }, [seed * 7919, ACTIONS]);
  const out = log.concat(page.problems.map((e) => 'page error ' + e));
  await page.context().close();
  return out;
}
const firstDiff = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) return i; return -1; };
const sessions = (list, seeds) => list.flatMap((n) => Array.from({ length: seeds }, (_, i) => [n, i + 1]));

(async () => {
  const E = engines(), names = Object.keys(boards), browser = await chromium.launch();

  // 1. Same actions, same results, saves, callbacks and messages.
  const S = sessions(names, SEEDS), runs = {};
  for (const e in E) runs[e] = await all(S.map(([n, seed]) => () => play(browser, E[e], n, seed)));
  for (const old of ['v1.9.0', 'v1.11.0']) {
    let bad = 0;
    S.forEach(([n, seed], i) => {
      const k = firstDiff(runs[old][i], runs.current[i]);
      if (k >= 0 && !bad++) fail.push(`${old} and current differ on ${n}, seed ${seed}\n    old ${String(runs[old][i][k]).slice(0, 600)}\n    new ${String(runs.current[i][k]).slice(0, 600)}`);
    });
    console.log(`${old} vs current: ${S.length} sessions, ${S.length * ACTIONS} actions, ${bad} sessions differ`);
  }
  const flat = runs.current.flat(), count = (re) => flat.filter((l) => re.test(l)).length;
  const seen = { 'onPart calls': count(/^part /), 'typed tries': count(/^type$/), 'clues opened': count(/^tap data-a=clue$/), 'keypad taps': count(/^tap data-k/), 'comeback rounds': count(/^tap data-a=cb$/), 'photo messages sent': count(/^send /) };
  console.log('covered: ' + Object.entries(seen).map(([k, v]) => `${v} ${k}`).join(', '));
  for (const k in seen) if (!seen[k]) fail.push(`the sessions never reached: ${k}`);
  if (count(/^page error/)) fail.push('page errors: ' + flat.find((l) => /^page error/.test(l)));

  // 2. The comparison must notice deliberate faults.
  const FAULTS = {
    'a miss counts twice': ['U.m=(U.m||0)+1;s.miss++', 'U.m=(U.m||0)+1;s.miss+=2'],
    'onPart reports the wrong clue count': ['misses:Math.max(m,s.miss||0),clues:c', 'misses:Math.max(m,s.miss||0),clues:c+1'],
    'a clue opens without a try': ['if((U.sc||0)<need)', 'if(false)'],
    'saved position is off by one': ['function snap(){return{c:cur,', 'function snap(){return{c:cur+1,'],
  };
  for (const name in FAULTS) {
    const f = FAULTS[name];
    if (!E.current.includes(f[0])) { fail.push(`fault "${name}" no longer fits board.js, update the test`); continue; }
    const js = E.current.split(f[0]).join(f[1]);
    const F = sessions(['spanish', 'japanese'], 2);
    const got = await all(F.map(([n, seed]) => () => play(browser, js, n, seed)));
    const caught = F.some(([n, seed], i) => firstDiff(got[i], runs.current[S.findIndex((x) => x[0] === n && x[1] === seed)]) >= 0);
    console.log(`fault "${name}": ${caught ? 'caught' : 'MISSED'}`);
    if (!caught) fail.push(`fault "${name}" was not caught`);
  }

  // 3. Saved progress opens in the other engine, from the browser copy and from the database.
  const saves = JSON.parse(read('test/fixtures/saves.json'));
  if (JSON.stringify(await makeAll(browser)) !== JSON.stringify(saves)) fail.push('saves.json is not what the engines write now; if that is intended, run node test/saves.js');
  let opened = 0;
  for (const by of ['v1.9.0', 'current']) for (const n in saves[by]) for (const from of ['local', 'db']) {
    const save = saves[by][n][from], other = by === 'current' ? 'v1.9.0' : 'current';
    const s = Object.values(save.s);
    if (!s.some((x) => x.miss) || !s.some((x) => (x.fc || []).some(Boolean)) || !s.some((x) => x.done)) fail.push(`the ${by} ${n} save needs a miss, a clue and a finished part`);
    const views = [];
    for (const e of [by, other]) {
      const page = await open(browser, E[e], from === 'local' ? { local: { [n]: JSON.stringify(save) } } : { docs: { ['data/users/u1/' + n]: save } });
      await start(page, boards[n]);
      // tapping the current part writes the restored state back out
      views.push(await page.evaluate(async (k) => {
        const text = () => [document.querySelector('#stg').textContent, ...[...document.querySelectorAll('#nav button')].map((b) => b.textContent)];
        const first = text();
        document.querySelector('#nav button.cur').click();
        const state = JSON.parse(localStorage.getItem(k));
        [...document.querySelectorAll('#nav button')].pop().click();
        return { first, state, summary: text(), log: !!document.querySelector('[data-a=log]') };
      }, n));
      await page.context().close();
    }
    const [a, b] = views, now = by === 'current' ? a : b;
    if (now.log) fail.push('the Log my results button is back');
    delete a.log; delete b.log;
    opened++;
    if (JSON.stringify(a) !== JSON.stringify(b)) fail.push(`a ${by} ${n} save (${from}) opens differently in ${other}`);
    if (b.state.c !== save.c) fail.push(`${n}: position ${b.state.c}, saved ${save.c}`);
    for (const id in save.s) for (const f of ['f', 'done', 'miss', 'fc', 'fm', 'nt', 'cb']) {
      const was = JSON.stringify(save.s[id][f] ?? (/^(fc|fm|nt)$/.test(f) ? [] : 0)), now = JSON.stringify(b.state.s[id][f] ?? (/^(fc|fm|nt)$/.test(f) ? [] : 0));
      if (was !== now) fail.push(`a ${by} ${n} save (${from}) lost ${id}.${f} in ${other}: ${was} became ${now}`);
    }
  }
  console.log(`saved progress: ${opened} saves opened in the opposite engine`);

  await browser.close();
  if (fail.length) { console.error('\nFAILED\n  ' + fail.join('\n  ')); process.exit(1); }
  console.log('behavior ok');
})().catch((e) => { console.error(e); process.exit(1); });

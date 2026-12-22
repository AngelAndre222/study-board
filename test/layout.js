// Opens real board screens at five widths and checks overflow, tap size, rendered contrast and state colors.
//   node test/layout.js            check
//   node test/layout.js --shots D  also save screenshots of each screen at 390 and 1280 into folder D
const path = require('path');
const { chromium, engines, open, start, type, tap, keys, all } = require('./browser');
const { boards, sheet } = require('./boards');
const WIDTHS = [320, 390, 768, 1000, 1280];
const at = process.argv.indexOf('--shots'), dir = at > 0 ? process.argv[at + 1] : '';
const fail = [];
const C = { slate: 'rgb(166, 184, 204)', green: 'rgb(145, 182, 160)', amber: 'rgb(201, 173, 123)', red: 'rgb(217, 133, 128)', bg: 'rgb(23, 25, 30)' };
const JA = { s1: 'rgb(133, 183, 235)', s4: 'rgb(240, 153, 123)', s2: 'rgb(93, 202, 165)', s3: 'rgb(175, 169, 236)', s6: 'rgb(250, 199, 117)' };
const NAMES = { s1: 'stem', s4: 'connector', s2: 'negative', s3: 'exception', s6: 'past' };

const SCREENS = {
  'spanish-clue': ['spanish', async (p) => { await tap(p, '[data-a=clue]'); }],
  'spanish-miss': ['spanish', async (p) => { await tap(p, '[data-a=clue]'); await type(p, 'tomo un cafe'); }],
  'spanish-right': ['spanish', async (p) => { await type(p, 'tomé un café'); }],
  'spanish-teach-back': ['spanish', async (p) => { await tap(p, '[data-g="2"]'); }],
  'spanish-summary': ['spanish', async (p) => { await type(p, 'zzzz'); await type(p, 'tomé un café'); await tap(p, '[data-g="4"]'); }],
  'japanese-start': ['japanese', async (p) => { await tap(p, '[data-a=clue]'); }],
  'japanese-pieces': ['japanese', async (p) => { for (const v of ['aaaa', 'bbbb', 'kowa', 'ku', 'na', 'katta', 'xx']) await type(p, v); }],
  'japanese-right': ['japanese', async (p) => { await type(p, 'kowakunakattadesu'); await tap(p, '[data-a=deep]'); }],
  'chemistry-prompt': ['chemistry', async (p) => { await tap(p, '[data-a=chk]'); }],
  'chemistry-miss': ['chemistry', async (p) => { await keys(p, '5'); await tap(p, '[data-a=chk]'); }],
  'chemistry-power': ['chemistry', async (p) => { await keys(p, '2'); await tap(p, '[data-a=chk]'); await keys(p, '3'); await tap(p, '[data-a=slot]'); }],
  'older-hint': ['legacy', async (p) => { await tap(p, '[data-o="0"]'); }],
  'sheet': [null, async () => {}],
};
async function show(browser, js, board, opts) {
  const p = await open(browser, js, opts);
  if (board) await start(p, board);
  else await p.evaluate((d) => SS(d), sheet);
  return p;
}
const rest = (p) => p.waitForTimeout(220); // longer than the color transitions

// Runs in the page: what is wrong with this screen.
function audit() {
  const out = [], nums = (s) => s.match(/[\d.]+/g).map(Number);
  const lum = (c) => { const v = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const behind = (e) => { for (let q = e; q; q = q.parentElement) { const b = nums(getComputedStyle(q).backgroundColor); if (b[3] !== 0) return b; } return [255, 255, 255]; };
  if (document.documentElement.scrollWidth > innerWidth) out.push(`overflow: ${document.documentElement.scrollWidth} in ${innerWidth}`);
  let texts = 0;
  document.querySelectorAll('.board *').forEach((e) => {
    if (!e.offsetWidth || ![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) return;
    texts++;
    const r = ratio(nums(getComputedStyle(e).color), behind(e));
    if (r < 4.5) out.push(`contrast ${r.toFixed(2)}: ${e.textContent.slice(0, 40)}`);
  });
  document.querySelectorAll('.board button,.board input,.board summary').forEach((e) => {
    const h = e.getBoundingClientRect();
    if (h.width && (h.height < 44 || h.width < 44)) out.push(`small target ${Math.round(h.width)}x${Math.round(h.height)}: ${e.textContent}`);
  });
  return { out, texts };
}

(async () => {
  const E = engines(), browser = await chromium.launch(), jobs = [];
  let texts = 0;
  for (const w of WIDTHS) for (const name in SCREENS) jobs.push(async () => {
    const [b, go] = SCREENS[name];
    const p = await show(browser, E.current, b && boards[b], { width: w, scale: dir ? 2 : 1 });
    await go(p); await rest(p);
    const r = await p.evaluate(audit);
    texts += r.texts;
    r.out.concat(p.problems).forEach((x) => fail.push(`${name} at ${w}: ${x}`));
    if (dir && (w === 390 || w === 1280)) await p.screenshot({ path: path.join(dir, `${name}-${w}.png`), fullPage: true });
    await p.context().close();
  });
  await all(jobs);
  console.log(`layout: ${Object.keys(SCREENS).length} screens at ${WIDTHS.join(', ')} px, ${texts} pieces of text measured`);

  let states = 0;
  const is = (what, got, want) => { states++; if (got !== want) fail.push(`${what}: ${got}, expected ${want}`); };
  const css = (p, sel, prop) => p.$eval(sel, (e, k) => getComputedStyle(e)[k], prop);

  // Answer field: slate on focus, red after a miss, slate again once typing resumes.
  let p = await show(browser, E.current, boards.spanish);
  await p.focus('#sbin'); await rest(p);
  is('focused field', await css(p, '#sbin', 'borderTopColor'), C.slate);
  await tap(p, '[data-a=clue]'); await rest(p);
  is('clue button', await css(p, '[data-a=clue]', 'color'), C.amber);
  is('clue label', await css(p, '.clue>b', 'color'), C.amber);
  is('clue edge', await css(p, '.clue', 'borderLeftColor'), C.amber);
  await type(p, 'tomo un cafe'); await rest(p);
  is('field after a miss', await css(p, '#sbin', 'borderTopColor'), C.red);
  is('feedback after a miss', await css(p, '.fb.no', 'borderTopColor'), C.red);
  await p.focus('#sbin'); await p.keyboard.type('t'); await rest(p);
  is('field when typing again', await css(p, '#sbin', 'borderTopColor'), C.slate);
  await type(p, 'tomé un café'); await rest(p);
  is('finished part', await css(p, '.finish', 'borderTopColor'), C.green);
  await p.context().close();
  // Prompts are help, not mistakes.
  p = await show(browser, E.current, boards.chemistry);
  await tap(p, '[data-a=chk]'); await rest(p);
  is('prompt text', await css(p, '.err', 'color'), C.amber);
  is('prompt box', await css(p, '.fb.tip', 'borderTopColor'), C.amber);
  await p.context().close();
  // The older single hint.
  p = await show(browser, E.current, boards.legacy);
  await tap(p, '[data-o="0"]'); await rest(p);
  is('older hint label', await css(p, '.hint .lab', 'color'), C.amber);
  await tap(p, '[data-g="0"]'); await tap(p, '[data-a=deep]'); await rest(p);
  is('Go deeper stays neutral', await css(p, '.hint .lab', 'color'), 'rgb(181, 186, 195)');
  await p.context().close();

  // Japanese grammar colors, in kana and romaji, and the same in v1.9.0's dark mode.
  for (const e of ['current', 'v1.9.0']) {
    p = await show(browser, E[e], boards.japanese);
    for (const k in JA) for (const kind of ['kana', 'romaji']) is(`${e} ${NAMES[k]} ${kind}`, await css(p, `.${kind} .${k}`, 'color'), JA[k]);
    await p.context().close();
  }
  p = await show(browser, E.current, null);
  for (const k in JA) is(`sheet ${NAMES[k]} romaji`, await css(p, `.jn .${k}`, 'color'), JA[k]);
  await p.context().close();
  // Smaller-step pieces take the color of the grammar word in their label.
  p = await show(browser, E.current, boards.japanese);
  await SCREENS['japanese-pieces'][1](p); await rest(p);
  is('piece colors', (await p.$$eval('.pcs .pc', (l) => l.map((e) => getComputedStyle(e).color))).join(' '), [JA.s1, JA.s4, JA.s2, JA.s6].join(' '));
  await p.context().close();

  // sub picks or turns off the subject look, and boards are dark even on a light page.
  p = await open(browser, E.current, { scheme: 'light' });
  await start(p, { ...boards.japanese, sub: '' });
  is("sub:'' turns Japanese styling off", await p.$eval('.board', (e) => e.className), 'board exam');
  is("sub:'' piece color", await css(p, '.kana .s1', 'color'), C.slate);
  is('background on a light page', await css(p, '.board', 'backgroundColor'), C.bg);
  await p.context().close();
  p = await show(browser, E.current, boards.legacy);
  is('older board has no subject look', await p.$eval('.board', (e) => e.className), 'board exam');
  await p.context().close();

  console.log(`states: ${states} colors and states checked`);
  await browser.close();
  if (fail.length) { console.error('\nFAILED\n  ' + fail.join('\n  ')); process.exit(1); }
  console.log('layout ok');
})().catch((e) => { console.error(e); process.exit(1); });

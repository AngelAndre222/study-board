// Real saved progress, made by playing a fixed sequence through an engine. Never written by hand.
//   node test/saves.js   rewrites test/fixtures/saves.json from v1.9.0 and the current engine
const fs = require('fs');
const path = require('path');
const { chromium, root, engines, open, start, type, tap, keys } = require('./browser');
const { boards } = require('./boards');

// Each sequence leaves a finished part, at least one miss and one clue, and a part in progress.
const PLAY = {
  spanish: async (p) => {
    await type(p, 'zzzz'); await tap(p, '[data-a=clue]'); await type(p, 'tomé un café');
    await tap(p, '[data-a=next]'); await type(p, 'estoy leyendo un libro');
  },
  japanese: async (p) => {
    await tap(p, '[data-a=clue]'); await type(p, 'aaaa'); await type(p, 'bbbb');
    for (const v of ['kowa', 'ku', 'xx', 'na', 'katta', 'desu', 'kowakunakattadesu']) await type(p, v);
    await tap(p, '[data-a=next]'); await type(p, 'o'); await tap(p, '[data-a=clue]');
  },
  chemistry: async (p) => {
    await keys(p, '5'); await tap(p, '[data-a=chk]'); await tap(p, '[data-a=clue]');
    await keys(p, '2'); await tap(p, '[data-a=chk]'); await tap(p, '#nx');
    await keys(p, '7'); await tap(p, '[data-a=chk]'); await tap(p, '[data-g="0"]');
  },
};
async function make(browser, js, name) {
  const page = await open(browser, js);
  await start(page, boards[name]);
  await PLAY[name](page);
  await page.evaluate(() => new Promise((r) => setTimeout(r, 30)));
  const out = await page.evaluate((k) => ({ local: JSON.parse(localStorage.getItem(k)), db: DOCS['data/users/u1/' + k] }), name);
  if (page.problems.length) throw new Error(page.problems.join('; '));
  await page.context().close();
  return out;
}
async function makeAll(browser) {
  const E = engines(), out = {};
  for (const [label, js] of [['v1.9.0', E['v1.9.0']], ['current', E.current]]) {
    out[label] = {};
    for (const name in PLAY) out[label][name] = await make(browser, js, name);
  }
  return out;
}
module.exports = { makeAll };
if (require.main === module) (async () => {
  const b = await chromium.launch();
  fs.writeFileSync(path.join(root, 'test/fixtures/saves.json'), JSON.stringify(await makeAll(b), null, 1) + '\n');
  await b.close();
})();

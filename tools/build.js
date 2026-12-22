// Copies board.css into board.js, so one script tag still carries the whole engine.
// Usage: node tools/build.js          write board.js
//        node tools/build.js --check  fail if board.js is out of date
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const file = path.join(root, 'board.js');
const css = fs.readFileSync(path.join(root, 'board.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s+/gm, '')
  .trim();
const js = fs.readFileSync(file, 'utf8');
const line = /^var CSS=.*$/m;
if (!line.test(js)) throw new Error('board.js has no "var CSS=" line');
const out = js.replace(line, () => 'var CSS=' + JSON.stringify(css) + ';');
if (process.argv.includes('--check')) {
  if (out !== js) throw new Error('board.js is out of date with board.css: run node tools/build.js');
} else {
  fs.writeFileSync(file, out);
}

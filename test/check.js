// Fails the push if board.js has a syntax error, its styles are behind board.css, or aff.json is malformed.
const fs = require('fs');
new Function(fs.readFileSync('board.js', 'utf8'));
require('child_process').execFileSync(process.execPath, ['tools/build.js', '--check'], { stdio: 'inherit' });
const a = JSON.parse(fs.readFileSync('aff.json', 'utf8'));
if (!Array.isArray(a.L) || a.L.length !== 1000) throw new Error('aff.json L must have 1000 lines');
if (new Set(a.L).size !== a.L.length) throw new Error('aff.json L has duplicates');
if (!Array.isArray(a.G) || !a.G.length) throw new Error('aff.json G is empty');
console.log('engine ok, ' + a.L.length + ' affirmations');

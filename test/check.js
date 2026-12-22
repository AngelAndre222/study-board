// Quick checks, no browser: syntax, styles in sync, affirmations, pinned colors, defined tokens, contrast.
const fs = require('fs');
new Function(fs.readFileSync('board.js', 'utf8'));
require('child_process').execFileSync(process.execPath, ['tools/build.js', '--check'], { stdio: 'inherit' });
const a = JSON.parse(fs.readFileSync('aff.json', 'utf8'));
if (!Array.isArray(a.L) || a.L.length !== 1000) throw new Error('aff.json L must have 1000 lines');
if (new Set(a.L).size !== a.L.length) throw new Error('aff.json L has duplicates');
if (!Array.isArray(a.G) || !a.G.length) throw new Error('aff.json G is empty');
console.log('engine ok, ' + a.L.length + ' affirmations');

const css = fs.readFileSync('board.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const fail = [];

// Every declaration of a token inside the first rule that matches a selector.
function tokens(selector) {
  const at = css.indexOf(selector + '{');
  if (at < 0) throw new Error('board.css has no rule for ' + selector);
  const body = css.slice(at + selector.length + 1, css.indexOf('}', at));
  return Object.fromEntries([...body.matchAll(/(--[\w-]+)\s*:\s*([^;}]+)/g)].map((m) => [m[1], m[2].trim()]));
}
const base = tokens('.board');
const ja = tokens('.board.sb-ja');

// 1. Colors that must never drift.
const PINNED = {
  '--sb-bg': '#17191E', '--sb-surface': '#22252C', '--sb-raised': '#2C3039', '--sb-field': '#111317',
  '--sb-accent': '#A6B8CC', '--sb-warm': '#B7AA98',
  '--sb-positive': '#91B6A0', '--sb-caution': '#C9AD7B', '--sb-error': '#D98580',
};
// Japanese grammar: stem, negative, exception, connector, past; then the two extra piece colors.
const PINNED_JA = {
  '--c1': '#85B7EB', '--c2': '#5DCAA5', '--c3': '#AFA9EC', '--c4': '#F0997B', '--c6': '#FAC775',
  '--c5': '#ED93B1', '--c7': '#97C459',
};
for (const [got, want, where] of [[base, PINNED, '.board'], [ja, PINNED_JA, '.board.sb-ja']]) {
  for (const k in want) if (got[k] !== want[k]) fail.push(`${where} ${k} is ${got[k]}, expected ${want[k]}`);
}
// A pinned token may only be set once, so a later rule cannot quietly replace it.
for (const k in PINNED) {
  const n = (css.match(new RegExp(k + '\\s*:', 'g')) || []).length;
  if (n !== 1) fail.push(`${k} is set ${n} times`);
}

// 2. Every token in use is defined.
const defined = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
for (const m of css.matchAll(/var\(\s*(--[\w-]+)/g)) if (!defined.has(m[1])) fail.push(`${m[1]} is used but never defined`);

// 3. Text contrast, WCAG AA (4.5:1).
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (x, y) => { const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p); return (hi + 0.05) / (lo + 0.05); };
const PANELS = ['--sb-bg', '--sb-surface', '--sb-raised'];
const PAIRS = [
  ...['--sb-text', '--sb-text-2', '--sb-accent', '--sb-warm', '--sb-positive', '--sb-caution', '--sb-error'].map((t) => [t, PANELS]),
  ['--sb-muted', ['--sb-bg', '--sb-surface', '--sb-field']],
  ['--sb-text', ['--sb-field', '--sb-ok-bg', '--sb-no-bg', '--sb-tip-bg']],
  ['--sb-caution', ['--sb-tip-bg']], ['--sb-error', ['--sb-no-bg']], ['--sb-positive', ['--sb-ok-bg']],
  ['--sb-bg', ['--sb-accent', '--sb-accent-hover']],
];
let pairs = 0, low = [99, ''];
const pair = (name, fg, bgName) => {
  const r = ratio(fg, base[bgName]);
  pairs++;
  if (r < low[0]) low = [r, `${name} on ${bgName}`];
  if (!(r >= 4.5)) fail.push(`${name} on ${bgName} is ${r.toFixed(2)}:1, needs 4.5:1`);
};
for (const [t, bgs] of PAIRS) for (const b of bgs) pair(t, base[t], b);
for (const k in PINNED_JA) for (const b of PANELS) pair('Japanese ' + k, ja[k], b);

if (fail.length) throw new Error('style checks failed:\n  ' + fail.join('\n  '));
console.log(`styles ok, ${Object.keys(PINNED).length + Object.keys(PINNED_JA).length} pinned colors, ${pairs} contrast pairs, lowest ${low[0].toFixed(2)}:1 (${low[1]})`);

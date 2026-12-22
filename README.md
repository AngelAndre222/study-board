# study-board

A small engine for color-coded, self-checking study boards that render inside a chat widget.

- `board.js` adds the board styles, defines the drawing helpers `fr`, `mol`, `rad`, and `r1`, and defines `SB(data)`, which builds an answer board inside `<div id="sb">`.
- `board.css` is the source of the styles. `node tools/build.js` copies it into `board.js`, so a board still loads one script. Read-only boards can also link it directly.

Load it through jsDelivr, pinned to a commit so it never changes under a board:

```html
<div id="sb"></div>
<script src="https://cdn.jsdelivr.net/gh/OWNER/study-board@COMMIT/board.js"></script>
<script>SB({ key: 'demo', title: 'Demo', parts: [ /* … */ ] });</script>
```

A pinned commit never changes. An update ships as a new commit, and boards switch to it by changing the commit in the URL. `window.SB.version` names the release (v1.11.2).

Do not use that label to identify older files. Seven commits, from `4721855` to `2179893`, all say v1.8.1. Compare the commit or the file's SHA-256 instead.

This repository holds only the engine. No problems, answer keys, or personal data belong here.

## Visual design system (v1.11.0)

Styling is separate from teaching logic: every color, size and state lives in `board.css`, and `board.js` only puts class names on the page. To change the look, edit `board.css`, run `node tools/build.js`, and commit both files. The check fails if they differ.

- **Tokens** sit at the top of `board.css` (`--sb-*`): the palette, spacing, corner radius, tap size and font. The older names that board content uses (`--surface-2`, `--text-secondary`, `--c1` to `--c7`) point to them. Boards are always dark, whatever the host page uses.
- **Color meaning**: surfaces are neutral graphite. Slate blue marks the main action, progress and the current step. Warm stone is a quiet accent for objectives and teach-back labels. Green is a correct answer. Amber is help: clues, prompts such as "Tap a number first", and parts that needed help. Red is a wrong answer, on the feedback box and the answer field. An icon or a word always goes with the color.
- **Step numbers** show state, not a subject color: slate for the current step, muted for a finished one. `s1` to `s7` inside board content stay slate, stone or neutral, except on Japanese boards.
- **Subject variants** share one layout. `sub:'es'` or `sub:'ja'` on `SB` or `SS` picks one, and `sub:''` turns it off. Without `sub`, kana anywhere in the board means Japanese, and a title or placeholder with "español" or "Spanish" means Spanish.
- **Japanese grammar colors** come first on Japanese boards: `s1` stem, `s4` connector, `s2` negative, `s3` exception, `s6` past. The values are fixed: stem `#85B7EB`, connector `#F0997B`, negative `#5DCAA5`, exception `#AFA9EC`, past `#FAC775`. Smaller-step pieces take their color from the grammar word in their label.

- **Contrast**: text meets WCAG AA (4.5:1) on every panel it is used on.
- **Always dark**: since v1.11.0 a board no longer follows the page's light mode.
- **Before a host page adopts a new version**: if the page has its own `#sb` style rules, look at a board on a phone and a computer first. Those rules can clash with these.

New optional fields, all shown as text in the board's own words:

- `obj` on `SB` or `SS`: the objective, one line under the title.
- `tb:1` on a written (`w`) step: adds a teach-back prompt. A string replaces the default wording.

The summary lists every part with how it went (solo, misses, clues, comes back). It never shows an answer, so a comeback try stays cold.

## Results

The summary shows how each part went. To record results, a host page sets `onPart`, which the engine calls with a part's result each time one is finished. The Log my results button was removed in v1.11.2.

## Clue ladder (v1.5.0)

A typed-answer step guides without giving the answer away:

```js
{t:'c', l:'Step 1: Type the particle after かんじ', a:['ga'], k:'が',
 c:['The job of the word, as a question', 'A memory hook or a solved example', 'Two choices'],
 wr:{o:'Feedback for this wrong answer'}, al:{wa:'Also right, with this note'}, y:'One-sentence why'}
```

- `a` accepted answers. Romaji or kana both match: long vowels (ō, ou, oo), ei/ee, wo/o, and the particles ha/wa and he/e are treated as the same, and `x` accepts none. `cs:1` makes the match exact and case-sensitive, for formulas.
- `c` clues from vague to specific. For typed (`c`) and keypad (`n`) steps the engine adds the answer as the last clue, which still has to be typed in. Clue 1 is open from the start; every later clue opens only after a try. Written (`w`) steps can carry clues too, without the try rule.
- A part that needed the final clues comes back from the summary as a comeback round: one cold try, with clue 1 opening only after a try.
- `wr` and `al` are optional. `k` is how the answer is shown (kana); `ph` (on the step or the board) sets the placeholder.
- `aff:'chakra'` shows the seven chakra gates in order, one per finished part. Key wording ("This matches the key", "Compare with the key") appears only when the board sets `kl`.

## Affirmations

`aff.json` holds the affirmation lines (`L`, 1000 lines; `G`, growth lines after a fixed miss). `board.js` fetches it from the same pinned commit and shows the lines in a fixed order, remembering its place in the browser, so a line comes back only after all 1000 have been shown. If the file cannot load, the engine falls back to a smaller built-in set.

## Short form (v1.4.0)

Every byte of a board is written by the model, so the engine fills in what it can. All older boards still work.

- `key`, `start`, `done`, and `photo` are optional. A missing `key` is made from the title and part ids.
- A part's `q` can be plain text; the engine wraps it. `pt: 4` adds the label line `1a · 4 pts`.
- `d` can be `[method, twin]`, `[method, twin, memorize]`, or a twin string. The old `[method, steps, memorize, twin]` still works.
- A field's `l` can be the question itself, so `r` is only needed for an extra instruction.

## Static boards

`SS(data)` builds a read-only board in `<div id="sb">` from a list of blocks: `{q, l}` box, `{s, y, w, k, c}` numbered step (title, why, work, key label, color), `{row, jn}` piece row, `{pt, a}` put it together, `{turn}` your turn, `{h}` raw HTML. Options: `t` title, `aff` affirmation in the first box, `more` the two ask-again buttons, `nokey` hides the color key.

## Checks

The engine needs no install. The tests do:

```
npm ci
npx playwright install chromium
npm test
```

GitHub Actions runs them on every push, in two jobs.

- **`check`** (`npm run test:quick`): syntax, `board.js` in sync with `board.css`, `aff.json`, pinned color values, undefined style tokens, and contrast.
- **`behavior`** (`npm run test:browser`): two browser tests.
  - `test/behavior.js` plays the same actions through v1.9.0, v1.11.0 and the current engine, and compares messages, clues, saved progress, database writes and `onPart` results. It then breaks the engine on purpose four ways and fails if a fault goes unnoticed. It also opens real saves from v1.9.0 and the current engine in each other.
  - `test/layout.js` opens 13 screens at 320, 390, 768, 1000 and 1280 px and checks overflow, tap size, contrast, and state and grammar colors. `--shots FOLDER` also saves screenshots.

`test/fixtures/` holds frozen copies of v1.9.0 and v1.11.0, checked by SHA-256, and `saves.json`, which `node test/saves.js` makes by playing boards. An intended behavior change means updating the frozen engine it is compared with, in the same commit, and saying why.

The browser tests use Chromium only, so check iPhone Safari by hand.

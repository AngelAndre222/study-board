# study-board

A small engine for color-coded, self-checking study boards that render inside a chat widget.

- `board.js` adds the board styles, defines the drawing helpers `fr`, `mol`, `rad`, and `r1`, and defines `SB(data)`, which builds an answer board inside `<div id="sb">`.
- `board.css` holds the same styles, for read-only boards that link them.

Load it through jsDelivr, pinned to a commit so it never changes under a board:

```html
<div id="sb"></div>
<script src="https://cdn.jsdelivr.net/gh/OWNER/study-board@COMMIT/board.js"></script>
<script>SB({ key: 'demo', title: 'Demo', parts: [ /* … */ ] });</script>
```

A pinned commit never changes. An update ships as a new commit, and boards switch to it by changing the commit in the URL. `window.SB.version` names the release (v1.5.0).

This repository holds only the engine. No problems, answer keys, or personal data belong here.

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

`test/check.js` runs on every push (GitHub Actions) and fails if `board.js` has a syntax error or `aff.json` is malformed.

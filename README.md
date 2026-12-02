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

A pinned commit never changes. An update ships as a new commit, and boards switch to it by changing the commit in the URL.

This repository holds only the engine. No problems, answer keys, or personal data belong here.

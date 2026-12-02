# study-board

A small engine for color-coded, self-checking study boards that render inside a chat widget.

- `board.js` adds the board styles, defines the drawing helpers `fr`, `mol`, `rad`, and `r1`, and defines `SB(data)`, which builds an answer board inside `<div id="sb">`.
- `board.css` holds the same styles, for read-only boards that link them.

Load it pinned to a release tag through jsDelivr:

```html
<div id="sb"></div>
<script src="https://cdn.jsdelivr.net/gh/OWNER/study-board@v1.0.0/board.js"></script>
<script>SB({ key: 'demo', title: 'Demo', parts: [ /* … */ ] });</script>
```

Releases are immutable: a change ships as a new tag, and boards switch to it by changing the version in the URL.

This repository holds only the engine. No problems, answer keys, or personal data belong here.

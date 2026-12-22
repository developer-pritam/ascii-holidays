# ASCII holidays

Three small pages from my reels. Plain HTML, CSS and JavaScript: no build step, no libraries.

| Folder | What it does |
|---|---|
| [`christmas-tree`](christmas-tree) | A program shaped like a Christmas tree. It types itself out character by character, then lights up its own source code. Every letter `o` in the code is a light. |
| [`new-year-2027`](new-year-2027) | Counts down to midnight on your clock, blows up 2026 and builds 2027 from the pieces. |
| [`snow-globe`](snow-globe) | A snow globe made of text. Click it to shake it, then watch what is inside. |

## Run it

Download the repo (**Code → Download ZIP**), unzip it, and open any `index.html` in your browser.

## Put a name on it

Add `#` and a name to the end of the address and press Enter:

```
christmas-tree/index.html#Mom
new-year-2027/index.html#Emma
snow-globe/index.html#Sam
```

The tree says "Merry Christmas, Mom", and so on. If you host the page, you can send that link to someone.

## How the tree works

The page reads its own `<script>`, then types each character back at the same row and column. A character turns green once the light reaches its row, and every `o` gets a colour and a glow.

`readable.js` is the same program with normal formatting. Edit that file, then run `node shape.mjs` to fold it back into a tree. The script only moves whitespace and adds `/*ooo*/` comments, so the program itself does not change.

## How the other two work

`ascii.js` draws a normal canvas scene at a very small size (120 × 63 pixels), then types one character for each pixel. Bright pixels get heavy characters like `@`, dark ones get a dot. `script.js` draws the scene, and every frame depends only on the time.

Made by [@developerpritam](https://www.instagram.com/developerpritam/)

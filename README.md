# ASCII holidays

Small pages from my reels. Plain HTML, CSS and JavaScript: no build step, no libraries.

## Black hole

[`grand/black-hole`](grand/black-hole) opens on its own source code, then a black hole eats it. The letters become the glowing disc, the hole collapses, and they come back as a galaxy that spells a name. One file, no libraries.

- **Feed it anything:** paste text into the page with Ctrl+V (Cmd+V on a Mac). A bad email works well.
- **Put a name on it:** add `#` and a name to the end of the address, like `index.html#Emma`, and press Enter.
- **Watch it again:** click.

It needs a browser with WebGL 2, which is any recent one. For every pixel, the page walks a ray of light backwards from the camera and bends it a little at each step, the way gravity does. That is why the far side of the disc shows up above the hole.

## Drone shows

Thousands of glowing dots take off from a city at night, form a ball, then fly into a picture. Each show is one file.

| Folder | What the drones draw |
|---|---|
| [`drone-show/your-photo`](drone-show/your-photo) | **You.** Click the page and pick a photo. It stays on your computer. A close-up works best, and a PNG with the background removed looks even better |
| [`drone-show/christmas-tree`](drone-show/christmas-tree) | A turning Christmas tree with blinking lights |
| [`drone-show/new-year-2027`](drone-show/new-year-2027) | 2026, which bursts at midnight and comes back as 2027 |
| [`drone-show/snow-globe`](drone-show/snow-globe) | A snow globe that gets a good shake |

Download the repo (**Code → Download ZIP**), unzip it, and open an `index.html` on a computer. Click to watch it again (or, in `your-photo`, to pick a photo). Add a name to the end of the address, like `index.html#Mom`, and the drones spell it.

To draw something else, write a function that returns `[x, y, z, hue, saturation, light]` for drone `i` at time `t`, and put it in `STAGES`.

## ASCII pages

| Folder | What it does |
|---|---|
| [`christmas-tree`](christmas-tree) | A program shaped like a Christmas tree. It types itself out character by character, then lights up its own source code. Every letter `o` in the code is a light. |
| [`new-year-2027`](new-year-2027) | Counts down to midnight on your clock, blows up 2026 and builds 2027 from the pieces. |
| [`snow-globe`](snow-globe) | A snow globe made of text. Click it to shake it, then watch what is inside. |

## Run it

Same as above: download, unzip, and open any `index.html` in your browser.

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

// Folds readable.js into a Christmas tree and writes index.html.   node shape.mjs
// It only moves whitespace between tokens and adds /*ooo*/ comments, so the program stays the same.
import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync(new URL('readable.js', import.meta.url), 'utf8').replace(/^\/\/.*$/gm, '');
const tokens = src.match(/"(?:[^"\\]|\\.)*"|[A-Za-z_$][\w$]*|\d+(?:\.\d+)?|=>|===?|&&|\|\||\+=|<=|>=|\.\.\.|[^\s]/g);
const word = (c) => /[\w$]/.test(c);
const glue = (a, b) => (a && word(a.at(-1)) && word(b[0]) ? ' ' : '');
const size = (row) => row.reduce((n, t, i) => n + glue(row[i - 1], t).length + t.length, 0);

// Fit tokens from `at` into exactly `width` characters, or say it can't be done.
function fill(at, width) {
  let n = 0;
  while (at + n < tokens.length && size(tokens.slice(at, at + n + 1)) <= width) n++;
  for (; n >= 0; n--) {
    const row = tokens.slice(at, at + n), spare = width - size(row);
    if (spare >= 4) {
      const bulbs = '/*' + 'o'.repeat(spare - 4) + '*/', ends = [...row.keys()].filter((i) => i && row[i - 1] !== '/'); // never make a "//"
      const mid = ends[ends.length >> 1] ?? row.length;
      const left = row.slice(0, mid), right = row.slice(mid);
      return { n, text: join(left) + bulbs + join(right) };
    }
    if (spare === 0 || (row.length > 1 && spare <= row.length - 1)) return { n, text: join(row, spare) };
  }
  return null;
}
function join(row, extra = 0) {
  const step = extra ? (row.length - 1) / extra : 0, gaps = new Set(Array.from({ length: extra }, (_, k) => 1 + Math.floor(k * step)));
  return row.map((t, i) => (i ? glue(row[i - 1], t) : '') + (gaps.has(i) ? ' ' : '') + t).join('');
}

// Three tiers and a trunk. Grow the tiers until the whole program fits above the trunk.
const odd = (n) => 2 * Math.round((n - 1) / 2) + 1;
const tier = (from, to, rows) => Array.from({ length: rows }, (_, i) => odd(from + ((to - from) * i) / (rows - 1)));
const MAX = 67;
let best = null;
for (let rows = 24; rows < 60 && !best; rows++) {
  const a = Math.round(rows * 0.3), b = Math.round(rows * 0.33);
  const widths = [...tier(1, 35, a), ...tier(17, 53, b), ...tier(27, MAX, rows - a - b)];
  let at = 0; const out = [];
  for (const w of widths) {
    if (w < 4) { out.push(';'.repeat(w)); continue; }
    const r = fill(at, w); if (!r) break;
    at += r.n; out.push(r.text);
  }
  if (at === tokens.length && out.length === widths.length) best = out;
}
if (!best) throw new Error('the program does not fit the tree');
for (let i = 0; i < 4; i++) best.push('/*=====*/');
const tree = best.map((r) => ' '.repeat((MAX - r.length) / 2) + r).join('\n');

writeFileSync(new URL('tree.js', import.meta.url), tree + '\n');
writeFileSync(new URL('index.html', import.meta.url), `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>This code is a Christmas tree</title>
<style>body{margin:0;background:#05070f;display:grid;place-items:center;min-height:100vh}canvas{max-width:100vw;max-height:100vh}</style>
<body>
<script>
${tree}
</script>
`);
console.log(tree + `\n\n${best.length} rows, ${tokens.length} tokens`);

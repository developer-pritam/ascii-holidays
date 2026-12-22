// 2026 counts down, blows up and comes back as 2027.
// time 0 = three seconds to midnight, time 3 = midnight.
const W = 960, H = 760, MIDNIGHT = 3;

// Where the dots of a word sit: write it on a hidden canvas and keep the filled pixels.
function dotsOf(word) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = 330;
  const g = c.getContext("2d");
  g.font = '800 370px "JetBrains Mono", monospace';
  g.textAlign = "center";
  g.fillText(word, W / 2, 300);
  const px = g.getImageData(0, 0, W, 330).data, dots = [];
  for (let y = 0; y < 330; y += 7)
    for (let x = 0; x < W; x += 7)
      if (px[(y * W + x) * 4 + 3] > 120) dots.push([x, y + 130]);
  return dots.sort((a, b) => rand(a[0] * 3 + a[1]) - rand(b[0] * 3 + b[1]));
}
let old, next;

//#blast
function digits(g, s) {
  const t = clamp((s - MIDNIGHT) / 2.6);
  for (let i = 0; i < next.length; i++) {
    const a = old[i % old.length], b = next[i];
    const way = rand(i) * 6.283, far = rand(i + 9);
    const wave = Math.sin(Math.PI * t ** 0.45);
    const push = wave * far * 620;
    const go = smooth(t * 1.6 - 0.6);
    const x = a[0] + (b[0] - a[0]) * go;
    const y = a[1] + (b[1] - a[1]) * go;
    g.fillStyle = heat(i, s, t);
    g.fillRect(x + Math.cos(way) * push,
      y + Math.sin(way) * push * 0.8, 8, 8);
  }
}
//#end

function heat(i, s, t) {
  if (t <= 0) {
    const tick = 1 - (s % 1), hot = clamp(s / MIDNIGHT) * 0.5 + tick * 0.35;
    return `hsl(${205 - 30 * hot},85%,${52 + 26 * hot + 8 * Math.sin(s * 9 + i)}%)`;
  }
  if (t < 1) return `hsl(${18 + rand(i) * 36},100%,${60 + 34 * (1 - t) + 6 * Math.sin(i + s * 20)}%)`;
  const wave = Math.sin(s * 3 - next[i][0] / 90);
  return `hsl(${44 + wave * 5},100%,${62 + 14 * wave + 24 * clamp(1 - (s - MIDNIGHT - 2.6) * 2)}%)`;
}

// [launch time, x, height it bursts at, colour, size]
const SHOW = [
  [5.4, 200, 170, 350, 1], [5.9, 770, 150, 190, 1.1], [6.6, 480, 90, 45, 1],
  [7.3, 130, 260, 280, 0.9], [7.7, 850, 240, 130, 1], [8.3, 330, 110, 200, 1.1],
  [8.8, 660, 120, 330, 1.1], [9.4, 170, 150, 50, 1.2], [9.7, 800, 130, 280, 1.2],
  [10.2, 480, 80, 350, 1.3], [10.6, 260, 200, 130, 1.1], [10.9, 720, 190, 200, 1.1],
  [11.3, 120, 130, 330, 1.2], [11.5, 860, 120, 45, 1.2], [11.8, 480, 100, 190, 1.5],
  [12.2, 280, 120, 280, 1.2], [12.4, 690, 110, 350, 1.2], [12.8, 480, 90, 45, 1.6],
];
const RISE = 0.7;

//#firework
function firework(g, s, [start, x, top, hue, size]) {
  const t = s - start - RISE;
  if (t < 0) return rocket(g, x, top, 1 + t / RISE);
  for (let i = 0; i < 480 && t < 2.2; i++) {
    const age = Math.max(0, t - (i % 6) * 0.035);
    const way = Math.floor(i / 6) / 80 * 6.283;
    const speed = i % 12 < 6 ? 240 : 150;
    const drag = (1 - Math.exp(-2.6 * age)) * speed;
    const fall = 60 * age * age;
    g.globalAlpha = clamp(1.3 - t / 1.5 - (i % 6) / 9);
    g.fillStyle = `hsl(${hue + (i % 12 < 6 ? 0 : 35)},100%,
      ${clamp(96 - t * 40, 62, 96)}%)`;
    g.fillRect(x + Math.cos(way) * drag * size,
      top + Math.sin(way) * drag * size + fall, 9, 10);
  }
}
//#end

function rocket(g, x, top, up) {
  if (up < 0) return;
  const y = H - 120 - (H - 120 - top) * (1 - (1 - up) ** 2);
  for (let i = 0; i < 7; i++) {
    g.globalAlpha = 1 - i / 7;
    g.fillStyle = "#ffe9b0";
    g.fillRect(x - 3, y + i * 13, 7, 13);
  }
  g.globalAlpha = 1;
}

function flash(s) {
  let f = 1.2 * Math.exp(-3 * Math.abs(s - MIDNIGHT - 0.05)) * (s > MIDNIGHT ? 1 : 0);
  for (const [start] of SHOW) if (s > start + RISE) f += 0.5 * Math.exp(-4 * (s - start - RISE));
  return clamp(f);
}

function city(g, s) {
  const f = flash(s);
  for (let i = 0; i < 17; i++) {
    const x = i * 58 - 10, h = 60 + rand(i + 40) * 120;
    g.fillStyle = `rgb(${16 + 60 * f},${22 + 50 * f},${46 + 60 * f})`;
    g.fillRect(x, H - h, 54, h);
    for (let k = 0; k < 18; k++) {
      const wx = x + 8 + (k % 3) * 15, wy = H - h + 14 + Math.floor(k / 3) * 24;
      if (rand(i * 31 + k) < 0.5 || wy > H) continue;
      g.fillStyle = rand(i + k + Math.floor(s * 0.7 + rand(k))) < 0.1 ? "#6b5a34" : "#e8b75a";
      g.fillRect(wx, wy, 8, 11);
    }
  }
}

function scene(g, s) {
  old = old || dotsOf("2026");
  next = next || dotsOf("2027");
  const f = flash(s);
  g.fillStyle = `rgb(${6 + 34 * f},${9 + 26 * f},${24 + 46 * f})`;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    g.globalAlpha = 0.25 + 0.3 * Math.sin(s * 2 + i * 7);
    g.fillStyle = "#9fb8e8";
    g.fillRect(rand(i) * W, rand(i + 200) * (H - 160), 6, 6);
  }
  g.globalAlpha = 1;
  city(g, s);
  digits(g, s);
  for (const f of SHOW) firework(g, s, f);
  g.globalAlpha = 1;
}

function over(g, s) {
  const left = MIDNIGHT - s;
  const two = (n) => String(Math.floor(n)).padStart(2, "0");
  let line = "";
  if (left > 86400) line = `${Math.floor(left / 86400)}d ` + [left / 3600 % 24, left / 60 % 60, left % 60].map(two).join(":");
  else if (left > 10) line = [left / 3600, left / 60 % 60, left % 60].map(two).join(":");
  else if (left > 0) line = String(Math.ceil(left));
  else line = `Happy New Year, ${nameInLink() || "World"}`.slice(0, Math.max(0, Math.floor((s - 6) * 16)));
  if (!line) return;
  const big = left > 0 && left <= 10;
  g.font = `800 ${big ? 120 + 40 * (1 - (s % 1)) : 50}px "JetBrains Mono", monospace`;
  g.lineWidth = 14;
  g.lineJoin = "round";
  g.strokeStyle = "#05070f";
  g.strokeText(line, W / 2, 548);
  g.fillStyle = "#fff";
  g.fillText(line, W / 2, 548);
}

const print = ascii(document.querySelector("canvas"), { width: W, height: H, cell: [8, 12], scene, over });

// The picture types itself in first: slowly, then faster.
const BUILD = 3.4;
const building = (t) => 0.03 + 0.97 * clamp(t / BUILD) ** 1.7;

// Live: a real countdown to midnight where you are. Click to see the show early.
let clicked = null;
addEventListener("click", () => (clicked = performance.now()));
const opened = performance.now();
const midnight = new Date(2027, 0, 1);
function loop() {
  let s = MIDNIGHT - (midnight - Date.now()) / 1000;
  if (clicked !== null) s = (performance.now() - clicked) / 1000;
  if (s > 15) s = 6.5 + ((s - 6.5) % 8);
  print(s, building((performance.now() - opened) / 1000));
  requestAnimationFrame(loop);
}
document.fonts.ready.then(() => requestAnimationFrame(loop));

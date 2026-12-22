// A snow globe you can shake. There is a smaller snow globe inside it.
const W = 960, H = 760, CX = 480, CY = 340, R = 300, SHAKE = 0.3;
const MINI = 0.125, MINI_X = 479, MINI_Y = 492;   // the small globe on the village square
const ZOOM_FROM = 9.3, END = 13.3;

const HOUSES = [ // x, ground, width, height, wall colour, when the lights come on
  [300, 500, 84, 66, "#a8543c", 3.4], [392, 474, 70, 60, "#4f7a8c", 3.8],
  [566, 474, 72, 64, "#8a5a86", 4.2], [654, 500, 88, 70, "#b0803a", 4.6],
  [240, 480, 54, 50, "#55795a", 5], [718, 478, 54, 50, "#9a4a4a", 5.4],
];
const ground = (x) => 500 + 26 * Math.cos((x - CX) / 95) - 18;

//#snow
function snow(g, s) {
  const t = Math.max(0, s - SHAKE);
  const up = smooth(t / 0.9);
  const spin = 7 * (1 - Math.exp(-0.5 * t));
  for (let i = 0; i < 420; i++) {
    const r = Math.sqrt(rand(i)) * R * 0.94;
    const way = rand(i + 7) * 6.283
      + spin * (1.5 - r / R);
    const x = CX + Math.cos(way) * r;
    const speed = 16 + 26 * rand(i + 3);
    const fall = Math.max(0, t - 1.5) ** 1.4 * speed;
    const y = CY + Math.sin(way) * r + fall;
    const rest = 520 + rand(i + 1) * 90;
    g.fillStyle = "#f4f8ff";
    const lift = (Math.min(y, rest) - rest) * up;
    g.fillRect(x, rest + lift, 6, 7);
  }
}
//#end

//#lights
function house(g, s, [x, y, w, h, wall, on]) {
  const lit = clamp((s - on) * 5);
  const flick = lit * (1 + Math.sin(s * 9 + x) / 12);
  g.fillStyle = wall;
  g.fillRect(x - w / 2, y - h, w, h);
  roof(g, x, y - h, w);
  g.fillStyle = `hsl(42,100%,${12 + 54 * flick}%)`;
  const top = y - h * 0.68, ww = w * 0.24;
  g.fillRect(x - w * 0.32, top, ww, h * 0.36);
  g.fillRect(x + w * 0.1, top, ww, h * 0.36);
}
//#end

function roof(g, x, y, w) {
  g.fillStyle = "#e9f1ff";
  g.beginPath();
  g.moveTo(x - w * 0.64, y + 4);
  g.lineTo(x, y - w * 0.52);
  g.lineTo(x + w * 0.64, y + 4);
  g.fill();
}

function pine(g, s, x, y, size) {
  g.fillStyle = "#2f8a52";
  for (let i = 0; i < 3; i++) {
    const w = size * (0.42 + i * 0.16), top = y - size * (1.7 - i * 0.42);
    g.beginPath();
    g.moveTo(x, top);
    g.lineTo(x - w, top + size * 0.72);
    g.lineTo(x + w, top + size * 0.72);
    g.fill();
  }
  const lit = clamp((s - 5.9) * 3);
  for (let i = 0; i < 12; i++) {
    const k = rand(i + 60), wide = size * 0.5 * k;
    g.fillStyle = `hsla(${i * 83},100%,68%,${lit * (0.6 + 0.4 * Math.sin(s * 5 + i * 2))})`;
    g.fillRect(x + (rand(i + 80) - 0.5) * 2 * wide - 4, y - size * (1.5 - 1.3 * k), 8, 9);
  }
  g.fillStyle = `rgba(255,220,110,${lit})`;
  g.fillRect(x - 7, y - size * 1.8, 14, 16);
}

function globe(g, s, depth) {
  const quake = smooth((s - 0.05) * 5) * smooth((1.9 - s) * 1.6);
  g.save();
  g.translate(CX, CY + R);
  g.rotate(Math.sin(s * 21) * 0.075 * quake);
  g.translate(-CX + Math.sin(s * 17) * 26 * quake, -CY - R);

  g.fillStyle = "#7a4326";                        // the wooden base
  g.beginPath();
  g.moveTo(CX - 190, CY + 255);
  g.lineTo(CX + 190, CY + 255);
  g.lineTo(CX + 250, CY + 385);
  g.lineTo(CX - 250, CY + 385);
  g.fill();
  g.fillStyle = "#c58a4a";
  g.fillRect(CX - 215, CY + 268, 430, 16);

  g.save();                                       // everything inside the glass
  g.beginPath();
  g.arc(CX, CY, R, 0, 7);
  g.clip();
  const sky = g.createLinearGradient(0, CY - R, 0, CY + R);
  sky.addColorStop(0, "#0d1a44");
  sky.addColorStop(1, "#35508c");
  g.fillStyle = sky;
  g.fillRect(CX - R, CY - R, R * 2, R * 2);
  g.fillStyle = "#fff3c4";
  g.beginPath();
  g.arc(CX + 130, CY - 170, 34, 0, 7);
  g.fill();
  g.fillStyle = "#c3d2ee";
  g.beginPath();
  g.moveTo(CX - R, CY + R);
  for (let x = CX - R; x <= CX + R; x += 10) g.lineTo(x, ground(x) - 34);
  g.lineTo(CX + R, CY + R);
  g.fill();
  pine(g, s, 345, 482, 62);
  pine(g, s, 612, 482, 66);
  for (const h of [...HOUSES].sort((a, b) => a[1] - b[1])) house(g, s, h);
  g.fillStyle = "#dce7fb";
  g.fillRect(CX - R, 530, R * 2, 200);
  g.beginPath();
  g.ellipse(CX, 540, R, 34, 0, 0, 7);
  g.fill();
  snow(g, s);
  if (depth > 0) small(g, s, depth);
  g.restore();

  g.strokeStyle = "#a9c8ff";                      // the glass
  g.lineWidth = 9;
  g.beginPath();
  g.arc(CX, CY, R, 0, 7);
  g.stroke();
  g.strokeStyle = "rgba(255,255,255,.75)";
  g.lineWidth = 12;
  g.beginPath();
  g.arc(CX, CY, R - 34, 3.5, 4.3);
  g.stroke();
  g.restore();
}

//#inside
// the same globe again, drawn inside itself
function small(g, s, depth) {
  g.save();
  g.translate(MINI_X, MINI_Y);
  g.scale(MINI, MINI);
  g.translate(-CX, -CY);
  room(g, smooth((s - END + 1.6) / 1.4));
  globe(g, 0, depth - 1);
  g.restore();
}
//#end

function room(g, alpha) {
  g.globalAlpha *= alpha;
  g.fillStyle = "#070b18";
  g.fillRect(-300, -300, W + 600, H + 600);
  g.globalAlpha = 1;
}

//#zoom
function scene(g, s) {
  const u = smooth((s - ZOOM_FROM) / 4);
  const zoom = (1 / MINI) ** u;
  // the one point that stays still during the zoom
  const fx = (MINI_X - MINI * CX) / (1 - MINI);
  const fy = (MINI_Y - MINI * CY) / (1 - MINI);
  g.translate(fx, fy);
  g.scale(zoom, zoom);
  g.translate(-fx, -fy);
  room(g, 1);
  globe(g, s, 2);
}
//#end

function over(g, s) {
  const show = smooth((s - 6.5) * 3) * smooth((ZOOM_FROM + 0.3 - s) * 4);
  if (show <= 0) return;
  g.globalAlpha = show;
  g.font = '800 34px "JetBrains Mono", monospace';
  g.lineWidth = 12;
  g.lineJoin = "round";
  g.strokeStyle = "#05070f";
  const line = `Let it snow, ${nameInLink() || "everyone"}`;
  g.strokeText(line, CX, CY + 345);
  g.fillStyle = "#fff";
  g.fillText(line, CX, CY + 345);
  g.globalAlpha = 1;
}

const print = ascii(document.querySelector("canvas"), { width: W, height: H, cell: [8, 12], scene, over });

// The globe types itself in first (slowly, then faster), and un-types itself after the zoom.
const BUILD = 4, ERASE = 0.7;
const building = (t) => 0.03 + 0.97 * clamp(t / BUILD) ** 1.7 * clamp((BUILD + END + ERASE - t) / ERASE);
const play = (t) => print(clamp(t - BUILD, 0, END), building(t));

// Live: click, tap or shake your phone to shake the globe.
let began = null;
const shake = () => (began = performance.now() - BUILD * 1000);
addEventListener("click", shake);
addEventListener("devicemotion", (e) => {
  const a = e.acceleration;
  if (a && Math.hypot(a.x, a.y, a.z) > 14) shake();
});
function loop(now) {
  began = began ?? now;
  play(((now - began) / 1000) % (BUILD + END + ERASE));
  requestAnimationFrame(loop);
}
document.fonts.ready.then(() => requestAnimationFrame(loop));

// Draws a normal canvas scene very small, then prints every pixel as a character.
const RAMP = " .,:;-~=+*oxX#%@";

function ascii(out, { width, height, cell: [cw, ch], scene, over }) {
  const cols = Math.floor(width / cw), rows = Math.floor(height / ch);
  out.width = width;
  out.height = height;
  const ink = out.getContext("2d");
  const tiny = document.createElement("canvas");
  tiny.width = cols;
  tiny.height = rows;
  const pen = tiny.getContext("2d", { willReadFrequently: true });

  return (time) => {
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.globalAlpha = 1;
    pen.clearRect(0, 0, cols, rows);
    pen.setTransform(cols / width, 0, 0, rows / height, 0, 0);
    pen.save();
    scene(pen, time);
    pen.restore();
    const px = pen.getImageData(0, 0, cols, rows).data;

    ink.globalAlpha = 1;
    ink.fillStyle = "#05070f";
    ink.fillRect(0, 0, width, height);
    // a soft copy of the picture underneath, so the characters glow
    ink.globalAlpha = 0.42;
    ink.filter = "blur(9px)";
    ink.drawImage(tiny, 0, 0, width, height);
    ink.filter = "none";
    ink.globalAlpha = 1;

    ink.font = `700 ${ch * 1.08}px "JetBrains Mono", monospace`;
    ink.textAlign = "center";
    ink.textBaseline = "middle";
    //#print
    for (let i = 0; i < cols * rows; i++) {
      const [r, g, b] = px.subarray(i * 4, i * 4 + 3);
      const light = Math.max(r, g, b) / 255;
      const char = RAMP[Math.round(light ** 0.7 * 15)];
      if (char === " ") continue;
      const k = 0.45 + 0.55 / Math.max(light, 0.3);
      ink.fillStyle = `rgb(${r * k},${g * k},${b * k})`;
      ink.fillText(char, (i % cols + 0.5) * cw,
        (Math.floor(i / cols) + 0.5) * ch);
    }
    //#end
    if (over) over(ink, time);
  };
}

// The same number for the same input, every time: Math.random() without the surprise.
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const smooth = (v) => ((v = clamp(v)), v * v * (3 - 2 * v));
const nameInLink = () => decodeURIComponent(location.hash.slice(1));

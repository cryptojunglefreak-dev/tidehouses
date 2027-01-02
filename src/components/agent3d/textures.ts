import { CanvasTexture, DataTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from "three";

/** Small procedural textures, drawn when the agent loads — nothing extra to download. */

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Tileable height field (0…1) → normal map. */
function normals(h: Float32Array, n: number, strength: number) {
  const d = new Uint8Array(n * n * 4);
  const at = (x: number, y: number) => h[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dx = (at(x - 1, y) - at(x + 1, y)) * strength;
      const dy = (at(x, y - 1) - at(x, y + 1)) * strength;
      const l = 1 / Math.hypot(dx, dy, 1);
      d.set([(dx * l * 0.5 + 0.5) * 255, (dy * l * 0.5 + 0.5) * 255, (l * 0.5 + 0.5) * 255, 255], (y * n + x) * 4);
    }
  const t = new DataTexture(d, n, n);
  t.magFilter = LinearFilter;
  t.minFilter = LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

/** Tone-on-tone leaves and scrolls, like the jacquard of the shirt. */
export function floralNormals() {
  const n = 512;
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, n, n);
  g.strokeStyle = "#fff";
  g.lineCap = "round";
  const rnd = seeded(7);
  const frond = (x: number, y: number, a: number, len: number, bend: number) => {
    let px = x;
    let py = y;
    for (let i = 0; i < 26; i++) {
      const u = i / 26;
      a += bend * (0.4 + u * 1.5);
      const nx = px + Math.cos(a) * (len / 26);
      const ny = py + Math.sin(a) * (len / 26);
      g.lineWidth = 3.2 * (1 - u) + 1;
      g.beginPath();
      g.moveTo(px, py);
      g.lineTo(nx, ny);
      g.stroke();
      if (i % 3 === 1 && i > 2) {
        for (const s of [-1, 1]) {
          const la = a + s * 0.85;
          const ll = len * 0.24 * (1 - u * 0.75);
          g.lineWidth = 2.1;
          g.beginPath();
          g.moveTo(nx, ny);
          g.quadraticCurveTo(nx + Math.cos(la) * ll * 0.6, ny + Math.sin(la) * ll * 0.6, nx + Math.cos(la - s * 0.5) * ll, ny + Math.sin(la - s * 0.5) * ll);
          g.stroke();
        }
      }
      px = nx;
      py = ny;
    }
  };
  for (let k = 0; k < 15; k++) {
    const x = rnd() * n;
    const y = rnd() * n;
    const a = rnd() * 6.28;
    const len = 150 + rnd() * 110;
    const bend = (rnd() < 0.5 ? -1 : 1) * (0.05 + rnd() * 0.07);
    for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) frond(x + ox, y + oy, a, len, bend);
  }
  const px = g.getImageData(0, 0, n, n).data;
  const h = new Float32Array(n * n);
  for (let i = 0; i < n * n; i++) h[i] = px[i * 4] / 255;
  return normals(soften(h, n, 2), n, 2.1);
}

function soften(h: Float32Array, n: number, times: number) {
  for (let t = 0; t < times; t++) {
    const o = h.slice();
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        let s = 0;
        for (const [a, b, w] of [[0, 0, 4], [1, 0, 2], [-1, 0, 2], [0, 1, 2], [0, -1, 2], [1, 1, 1], [-1, 1, 1], [1, -1, 1], [-1, -1, 1]]) s += o[((y + b + n) % n) * n + ((x + a + n) % n)] * w;
        h[y * n + x] = s / 16;
      }
  }
  return h;
}

function noise(n: number, cells: number, seed: number) {
  const r = seeded(seed);
  const g = Float32Array.from({ length: cells * cells }, () => r());
  const out = new Float32Array(n * n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const u = (x / n) * cells;
      const v = (y / n) * cells;
      const i = Math.floor(u);
      const j = Math.floor(v);
      const f = u - i;
      const k = v - j;
      const a = f * f * (3 - 2 * f);
      const b = k * k * (3 - 2 * k);
      const q = (X: number, Y: number) => g[(Y % cells) * cells + (X % cells)];
      out[y * n + x] = (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
    }
  return out;
}

export function fabricNormals() {
  const n = 128;
  const a = noise(n, 16, 3);
  const h = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] = 0.5 + 0.5 * Math.sin(((x + y) / n) * Math.PI * 2 * 20) * 0.5 + a[y * n + x] * 0.5;
  return normals(h, n, 0.9);
}

export function grainNormals() {
  const n = 128;
  return normals(noise(n, 48, 11), n, 0.8);
}

export function woodColor() {
  const n = 256;
  const a = noise(n, 5, 21);
  const b = noise(n, 32, 22);
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!;
  const im = g.createImageData(n, n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const warp = a[((y >> 2) % n) * n + x] * 1.6;
      const ring = 0.5 + 0.5 * Math.sin((x / n) * Math.PI * 2 * 9 + warp * 3);
      const fine = b[((y >> 4) % n) * n + x];
      const v = 0.90 + 0.05 * ring + 0.05 * fine;
      const i = (y * n + x) * 4;
      im.data[i] = 226 * v;
      im.data[i + 1] = 176 * v * (0.97 + 0.03 * ring);
      im.data[i + 2] = 124 * v * (0.93 + 0.07 * ring);
      im.data[i + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

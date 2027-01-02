import type { Locale } from "@/i18n/config";

/** What he asks on his tablet, in the visitor's language. */
const questions: Record<Locale, string[]> = {
  pl: ["Widok na morze czy basen?", "Ile sypialni?", "Blisko plaży?"],
  en: ["Sea view or pool?", "How many bedrooms?", "Close to the beach?"],
  de: ["Meerblick oder Pool?", "Wie viele Zimmer?", "Nah am Strand?"],
  ru: ["Вид на море или бассейн?", "Сколько спален?", "Рядом с пляжем?"],
  he: ["נוף לים או בריכה?", "כמה חדרי שינה?", "קרוב לחוף?"],
  th: ["วิวทะเลหรือสระ?", "กี่ห้องนอน?", "ใกล้ชายหาด?"],
  zh: ["海景还是泳池？", "几间卧室？", "靠近海滩？"],
};

export type Card = { kind: "ask"; i: number } | { kind: "photo"; src: string } | { kind: "think" } | { kind: "idea" };

const W = 256;
const H = 432;
const cache = new Map<string, HTMLImageElement>();

function photo(src: string) {
  let im = cache.get(src);
  if (!im) {
    im = new Image();
    im.decoding = "async";
    im.src = src;
    cache.set(src, im);
  }
  return im;
}

function pill(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** The picture on the agent's tablet: a small canvas that becomes a texture of the 3D model. */
export class Tablet {
  readonly canvas = document.createElement("canvas");
  private g: CanvasRenderingContext2D;
  private card: Card = { kind: "ask", i: 0 };
  private prev: Card | null = null;
  private since = 0;
  private drawnAt = -1;
  private settled = false;

  constructor(public lang: Locale = "pl") {
    this.canvas.width = W;
    this.canvas.height = H;
    this.g = this.canvas.getContext("2d")!;
    this.paint(this.card, 0);
  }

  show(card: Card, t: number) {
    if (JSON.stringify(card) === JSON.stringify(this.card)) return;
    if (card.kind === "photo") photo(card.src);
    this.prev = this.card;
    this.card = card;
    this.since = t;
    this.settled = false;
  }

  /** Redraws when something on the screen moves (at most ~20×/s). Returns true if the texture must be updated. */
  tick(t: number) {
    if (t - this.drawnAt < 0.05 && t > this.drawnAt) return false;
    const u = Math.min(1, (t - this.since) / 0.45);
    const waiting = this.card.kind === "photo" && !photo(this.card.src).complete;
    const moving = this.card.kind !== "photo";
    if (this.settled && !moving) return false;
    this.drawnAt = t;
    const g = this.g;
    const e = 1 - Math.pow(1 - u, 3);
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (u < 1 && this.prev) {
      g.save();
      g.translate(-W * e, 0);
      this.paint(this.prev, t);
      g.restore();
      g.save();
      g.translate(W * (1 - e), 0);
      this.paint(this.card, t);
      g.restore();
    } else {
      this.paint(this.card, t);
      this.settled = !waiting;
    }
    return true;
  }

  private back(a: string, b: string) {
    const f = this.g.createLinearGradient(0, 0, W * 0.4, H);
    f.addColorStop(0, a);
    f.addColorStop(1, b);
    this.g.fillStyle = f;
    this.g.fillRect(0, 0, W, H);
  }

  private paint(c: Card, t: number) {
    const g = this.g;
    g.save();
    g.beginPath();
    g.rect(0, 0, W, H);
    g.clip();
    if (c.kind === "photo") {
      const im = photo(c.src);
      this.back("#1d6b80", "#0f4657");
      if (im.complete && im.naturalWidth) {
        const k = Math.max(W / im.naturalWidth, H / im.naturalHeight);
        const w = im.naturalWidth * k;
        const h = im.naturalHeight * k;
        g.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
        const f = g.createLinearGradient(0, H * 0.6, 0, H);
        f.addColorStop(0, "rgba(8,34,44,0)");
        f.addColorStop(1, "rgba(8,34,44,.72)");
        g.fillStyle = f;
        g.fillRect(0, H * 0.6, W, H * 0.4);
        this.heart(W / 2, H - 52, 25);
      }
    } else if (c.kind === "think") {
      this.back("#1b6479", "#0f4252");
      for (let i = 0; i < 3; i++) {
        const b = Math.max(0, Math.sin(t * 5 - i * 0.8));
        g.fillStyle = `rgba(255,255,255,${0.45 + 0.55 * b})`;
        g.beginPath();
        g.arc(W / 2 + (i - 1) * 62, H / 2 - b * 26, 21, 0, 7);
        g.fill();
      }
    } else if (c.kind === "idea") {
      this.back("#f6c75f", "#ef9d3e");
      this.bulb(W / 2, H * 0.45, 1 + 0.05 * Math.sin(t * 6), t);
    } else {
      this.back("#17596c", "#0e4050");
      const q = questions[this.lang] ?? questions.en;
      g.fillStyle = "#fff";
      g.direction = this.lang === "he" ? "rtl" : "ltr";
      g.textAlign = "start";
      g.textBaseline = "alphabetic";
      const size = 37;
      g.font = `600 ${size}px Geist, "Geist Fallback", system-ui, sans-serif`;
      const x = this.lang === "he" ? W - 26 : 26;
      this.wrap(q[c.i % q.length], W - 50).forEach((l, i) => g.fillText(l, x, 74 + i * (size + 7)));
      g.fillStyle = "#f4f7f7";
      pill(g, 24, 212, W - 48, 44, 22);
      g.fill();
      g.strokeStyle = "#1a7286";
      g.lineWidth = 4;
      g.beginPath();
      g.arc(48, 232, 8, 0, 7);
      g.moveTo(54, 238);
      g.lineTo(60, 244);
      g.stroke();
      if (Math.sin(t * 6) > 0) {
        g.fillStyle = "#1a7286";
        g.fillRect(72, 222, 3, 24);
      }
      const on = Math.floor(t / 1.1) % 4;
      for (let i = 0; i < 4; i++) {
        const X = 24 + (i % 2) * 108;
        const Y = 278 + Math.floor(i / 2) * 68;
        g.fillStyle = i === on ? "#35a9ba" : "#257a8d";
        pill(g, X, Y, 100, 60, 15);
        g.fill();
        g.save();
        g.translate(X + 50, Y + 30);
        this.icon(i);
        g.restore();
      }
    }
    g.restore();
  }

  private wrap(s: string, max: number) {
    const g = this.g;
    const cjk = this.lang === "zh" || this.lang === "th";
    const parts = cjk ? Array.from(s) : s.split(" ");
    const out: string[] = [];
    let line = "";
    for (const p of parts) {
      const next = line ? line + (cjk ? "" : " ") + p : p;
      if (g.measureText(next).width > max && line) {
        out.push(line);
        line = p;
      } else line = next;
    }
    out.push(line);
    return out.slice(0, 3);
  }

  /** wave, palm, bed, pin */
  private icon(i: number) {
    const g = this.g;
    g.strokeStyle = g.fillStyle = "#fff";
    g.lineWidth = 5;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    if (i === 0) {
      for (const y of [-8, 8]) {
        g.moveTo(-26, y);
        g.bezierCurveTo(-15, y - 13, -11, y + 13, 0, y);
        g.bezierCurveTo(11, y - 13, 15, y + 13, 26, y);
      }
      g.stroke();
    } else if (i === 1) {
      g.moveTo(-3, 21);
      g.quadraticCurveTo(4, 2, 1, -8);
      g.moveTo(1, -8);
      g.quadraticCurveTo(-14, -20, -23, -5);
      g.moveTo(1, -8);
      g.quadraticCurveTo(14, -22, 24, -6);
      g.moveTo(1, -8);
      g.quadraticCurveTo(-8, -4, -12, 8);
      g.moveTo(1, -8);
      g.quadraticCurveTo(11, -3, 14, 8);
      g.stroke();
    } else if (i === 2) {
      g.moveTo(-25, -14);
      g.lineTo(-25, 17);
      g.moveTo(-25, 8);
      g.lineTo(25, 8);
      g.lineTo(25, 17);
      g.stroke();
      pill(g, -20, -5, 15, 10, 4);
      g.fill();
      pill(g, -1, -7, 26, 13, 5);
      g.fill();
    } else {
      g.moveTo(0, 21);
      g.bezierCurveTo(-22, -2, -15, -20, 0, -20);
      g.bezierCurveTo(15, -20, 22, -2, 0, 21);
      g.fill();
      g.fillStyle = "#257a8d";
      g.beginPath();
      g.arc(0, -6, 5.5, 0, 7);
      g.fill();
    }
  }

  private heart(x: number, y: number, r: number) {
    const g = this.g;
    g.fillStyle = "#fff";
    g.beginPath();
    g.moveTo(x, y + r * 0.95);
    g.bezierCurveTo(x - r * 1.7, y - r * 0.15, x - r * 0.85, y - r * 1.25, x, y - r * 0.38);
    g.bezierCurveTo(x + r * 0.85, y - r * 1.25, x + r * 1.7, y - r * 0.15, x, y + r * 0.95);
    g.fill();
  }

  private bulb(x: number, y: number, k: number, t: number) {
    const g = this.g;
    g.save();
    g.translate(x, y);
    g.scale(k, k);
    g.strokeStyle = "rgba(255,255,255,.9)";
    g.lineWidth = 9;
    g.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (1 + i / 6);
      const r = 82 + 5 * Math.sin(t * 7 + i);
      g.beginPath();
      g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      g.lineTo(Math.cos(a) * (r + 21), Math.sin(a) * (r + 21));
      g.stroke();
    }
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(0, 0, 58, Math.PI * 0.8, Math.PI * 2.2);
    g.quadraticCurveTo(30, 56, 27, 74);
    g.lineTo(-27, 74);
    g.quadraticCurveTo(-30, 56, -47, 34);
    g.fill();
    g.fillStyle = "#0f4657";
    pill(g, -24, 84, 48, 11, 5);
    g.fill();
    pill(g, -18, 100, 36, 11, 5);
    g.fill();
    g.restore();
  }
}

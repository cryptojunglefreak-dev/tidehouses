import type { Locale } from "@/i18n/config";
import type { AgentRig, Pose } from "./rig";
import type { Card, Tablet } from "./tablet";

/**
 * One 3D agent for the whole site. The engine (three.js), the model and its textures are fetched once,
 * after the page has loaded and the browser is idle, so they never delay the first view. Both places
 * that show him (the hero and the rest of the page) draw through this single WebGL context into their
 * own 2D canvas; until it is ready — or without WebGL — they show a still picture of him.
 */
interface Stage {
  rig: AgentRig;
  tablet: Tablet;
}
let stage: Stage | null = null;
let loading: Promise<Stage | null> | null = null;

const idle = () =>
  new Promise<void>((done) => {
    const go = () => ("requestIdleCallback" in window ? window.requestIdleCallback(() => done(), { timeout: 1500 }) : setTimeout(done, 250));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
  });

export function loadStage(lang: Locale) {
  loading ??= (async () => {
    await idle();
    const net = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (net?.saveData) return null;
    try {
      const [{ AgentRig }, { Tablet }, model] = await Promise.all([import("./rig"), import("./tablet"), import("./agent.model.json")]);
      const tablet = new Tablet(lang);
      const data = ("default" in model ? model.default : model) as unknown as ConstructorParameters<typeof AgentRig>[0];
      stage = { rig: new AgentRig(data, tablet.canvas), tablet };
      return stage;
    } catch {
      return null; // no WebGL: the still picture stays
    }
  })();
  return loading;
}

/** Draws the agent into one host's canvas. */
export class FigureView {
  private g: CanvasRenderingContext2D | null;
  private shown = false;
  private slow = 0;
  private frames = 0;
  private cost = 0;
  private skip = 0;
  private ratio: number;
  private gone = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private still: HTMLElement | null,
    /** CSS size of the canvas at the largest scale it is shown at. */
    private width: number,
    private height: number,
    lang: Locale,
  ) {
    this.g = canvas.getContext("2d");
    this.ratio = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    void loadStage(lang).then((s) => {
      if (s) s.tablet.lang = lang;
    });
  }

  get ready() {
    return this.shown;
  }

  tablet(card: Card, t: number) {
    stage?.tablet.show(card, t);
  }

  /** `calm`: nothing much moves, half the frame rate is enough. */
  draw(pose: Pose, calm: boolean) {
    if (!stage || !this.g || this.gone) return;
    if (this.shown && (calm || this.slow > 2) && this.skip++ % (this.slow > 2 ? 3 : 2)) return;
    const { rig, tablet } = stage;
    if (rig.lost) {
      // the browser dropped the 3D context: back to the still picture
      this.gone = true;
      this.canvas.style.opacity = "0";
      if (this.still) this.still.style.opacity = "1";
      return;
    }
    const t0 = performance.now();
    if (tablet.tick(pose.t)) rig.refreshTablet();
    const w = Math.round(this.width * this.ratio);
    const h = Math.round(this.height * this.ratio);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    rig.apply(pose);
    rig.render(w, h);
    this.g.clearRect(0, 0, w, h);
    this.g.drawImage(rig.canvas, 0, 0);
    if (!this.shown) {
      this.shown = true;
      this.canvas.style.opacity = "1";
      if (this.still) this.still.style.opacity = "0";
    }
    // a weak graphics chip (judged on a running average, not one hiccup): fewer pixels first, then fewer frames
    this.frames++;
    if (this.frames > 10) this.cost += (performance.now() - t0 - this.cost) * 0.06;
    if (this.cost > 20 && this.slow < 3 && this.frames > 60) {
      this.slow++;
      this.frames = 10;
      this.cost = 0;
      if (this.slow === 1) this.ratio = Math.min(this.ratio, 1.25);
      if (this.slow === 2) {
        this.ratio = 1;
        rig.lite();
      }
    }
  }
}

/** Yaw for walking along a screen-space velocity: sideways in three-quarter view, down = towards the viewer. */
export function yawFor(vx: number, vy: number) {
  const a = Math.atan2(vx, vy);
  const m = Math.abs(a);
  return Math.sign(a) * (m <= Math.PI / 2 ? m * 0.7 : 1.1 + (m - Math.PI / 2) * 0.72);
}

import type { RefObject } from "react";

/**
 * "Mr. Koh Villa", the site's 3D agent: a teal faceted head, white shirt and tie, a wooden house on one
 * palm and a tablet in the other hand. The model is built in Blender (tools/agent3d), rendered live with
 * three.js (components/agent3d). This file holds his size on the page and the element he is drawn in;
 * HouseAgent walks him around the hero chat, ScrollCompanion down the rest of the page.
 */

/** Height of the top of his head above his feet, in px at scale 1. */
export const HEAD_PX = 300;
const PX = HEAD_PX / 1.632; // px per model unit
/** The box he is drawn in at scale 1 (must match FRAME in agent3d/rig.ts). */
export const BASE_W = 1.12 * PX;
export const BASE_H = 1.86 * PX;
/** His feet inside that box. */
export const ANCHOR_X = 0.5;
export const ANCHOR_Y = 1 - 0.1 / 1.86;
/** Half the width of the figure itself, tablet included, at scale 1. */
export const HALF_W = 0.46 * PX;
/** px per step at scale 1 (STEP in agent3d/rig.ts). */
export const STEP_PX = 0.425 * PX;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const approach = (v: number, target: number, k: number, dt: number) => v + (target - v) * (1 - Math.exp(-k * dt));

export function AgentFigure({ canvas, still }: { canvas: RefObject<HTMLCanvasElement | null>; still: RefObject<HTMLImageElement | null> }) {
  return (
    <>
      {/* shown until the 3D figure is ready (and for good without WebGL); decorative, hence the empty alt */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={still} src="/images/agent/agent-still.webp" alt="" width={412} height={684} decoding="async" className="absolute inset-0 h-full w-full" />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
    </>
  );
}

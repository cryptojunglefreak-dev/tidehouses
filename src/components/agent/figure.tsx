"use client";

import { useRef } from "react";

/**
 * "Mr. Koh Villa", the site's little agent: the drawing and its pose. The head is our logo mark
 * (the roof sits on top like a hat); a white palm-print shirt, navy trousers. Used by the agent
 * that walks around the hero chat (HouseAgent) and by the one that follows the reader down the
 * page (ScrollCompanion). Poses are written straight into SVG attributes from an animation loop.
 */

export const VB = { x: -30, y: -84, w: 290, h: 406 };
export const FOOT = { x: 92, y: 312 };
export const BASE_W = 200; // px at scale 1
export const BASE_H = (BASE_W * VB.h) / VB.w;
export const ANCHOR_X = (FOOT.x - VB.x) / VB.w;
export const ANCHOR_Y = (FOOT.y - VB.y) / VB.h;

export const INK = "#0B2A36";
export const TEAL = "#127083";
export const NAVY = "#1F3B52";
/** Degrees: front arm hanging down (0 = pointing straight ahead). */
export const ARM_HANG = 72;


/** Height of the top of his head above his feet, in px at scale 1. */
export const HEAD_PX = (299 * BASE_W) / VB.w;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const approach = (v: number, target: number, k: number, dt: number) => v + (target - v) * (1 - Math.exp(-k * dt));
export const backOut = (u: number) => {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
};

export function useAgentRig() {
  return {
    body: useRef<SVGGElement>(null),
    shadow: useRef<SVGEllipseElement>(null),
    legL: useRef<SVGGElement>(null),
    legR: useRef<SVGGElement>(null),
    armB: useRef<SVGGElement>(null),
    armF: useRef<SVGGElement>(null),
    finger: useRef<SVGRectElement>(null),
    head: useRef<SVGGElement>(null),
    eyes: useRef<SVGGElement>(null),
    pupilL: useRef<SVGCircleElement>(null),
    pupilR: useRef<SVGCircleElement>(null),
    mouth: useRef<SVGPathElement>(null),
    thought: useRef<SVGGElement>(null),
    c1: useRef<SVGCircleElement>(null),
    c2: useRef<SVGCircleElement>(null),
    c3: useRef<SVGGElement>(null),
    bulb: useRef<SVGGElement>(null),
    glow: useRef<SVGCircleElement>(null),
  };
}
export type AgentRig = ReturnType<typeof useAgentRig>;

export interface PoseState {
  phase: number;
  amp: number;
  clock: number;
  hop: number;
  armF: number;
  finger: number;
  tilt: number;
  lookX: number;
  lookY: number;
  smile: number;
  think: number;
  bulb: number;
  bulbStart: number;
  blinkUntil: number;
  /** Extra forward lean in degrees (running). */
  lean?: number;
}

const setT = (el: SVGElement | null, v: string) => el?.setAttribute("transform", v);

export function applyPose(r: AgentRig, st: PoseState) {
  const { phase, amp, clock, hop, armF, finger, tilt, lookX, lookY, smile, think, bulb, bulbStart, blinkUntil } = st;
  const swing = Math.sin(phase) * amp;
  const bob = -3.2 * Math.abs(Math.sin(phase)) * amp - 1.1 * (1 - amp) * (0.5 + 0.5 * Math.sin(clock / 700)) - 9 * Math.sin(Math.PI * clamp(1 - hop));
  const lean = 2.5 * amp + 1.4 * swing + (st.lean ?? 0);
  setT(r.body.current, `translate(0 ${bob.toFixed(2)}) rotate(${lean.toFixed(2)} ${FOOT.x} ${FOOT.y})`);
  r.shadow.current?.setAttribute("rx", (50 + bob * 0.8).toFixed(1));

  const legA = 18 * swing;
  const liftL = -6 * Math.max(0, Math.cos(phase)) * amp;
  const liftR = -6 * Math.max(0, -Math.cos(phase)) * amp;
  setT(r.legL.current, `translate(0 ${liftL.toFixed(2)}) rotate(${legA.toFixed(2)} 77 226)`);
  setT(r.legR.current, `translate(0 ${liftR.toFixed(2)}) rotate(${(-legA).toFixed(2)} 107 226)`);
  setT(r.armB.current, `rotate(${(-15 * swing).toFixed(2)} 60 134)`);
  setT(r.armF.current, `rotate(${armF.toFixed(2)} 122 134)`);
  r.finger.current?.setAttribute("opacity", finger.toFixed(2));

  const headTilt = tilt + 2 * Math.sin(phase + 0.6) * amp;
  setT(r.head.current, `rotate(${headTilt.toFixed(2)} 92 118)`);
  const blink = clock < blinkUntil ? 0.12 : 1;
  r.eyes.current?.querySelectorAll("ellipse").forEach((el) => el.setAttribute("transform", `translate(0 ${(31 * (1 - blink)).toFixed(2)}) scale(1 ${blink})`));
  r.pupilL.current?.setAttribute("cx", (23.6 + lookX).toFixed(2));
  r.pupilR.current?.setAttribute("cx", (40.6 + lookX).toFixed(2));
  [r.pupilL.current, r.pupilR.current].forEach((p) => {
    p?.setAttribute("cy", (31.4 + lookY).toFixed(2));
    p?.setAttribute("opacity", blink < 1 ? "0" : "1");
  });
  const curve = 44 + 9 * smile;
  r.mouth.current?.setAttribute("d", `M21.5 44 Q32 ${curve.toFixed(2)} 42.5 ${(44 - 1.2 * Math.max(0, -smile)).toFixed(2)}`);

  // thought clouds rise one after another
  const tt = think;
  const drift = -3 * Math.sin(clock / 500);
  r.c1.current?.setAttribute("opacity", clamp(tt * 3).toFixed(2));
  r.c2.current?.setAttribute("opacity", clamp(tt * 3 - 1).toFixed(2));
  r.c3.current?.setAttribute("opacity", clamp(tt * 3 - 2).toFixed(2));
  setT(r.thought.current, `translate(0 ${(drift - 8 * tt).toFixed(2)})`);

  // light bulb pops in with a little overshoot
  const pop = bulbStart >= 0 ? backOut(clamp((clock - bulbStart) / 420)) : 0;
  const bs = Math.max(0, Math.min(pop, 1.2)) * clamp(bulb * 1.4);
  setT(r.bulb.current, `translate(92 -46) scale(${bs.toFixed(3)})`);
  r.bulb.current?.setAttribute("opacity", clamp(bulb * 1.5).toFixed(2));
  r.glow.current?.setAttribute("opacity", (0.45 + 0.2 * Math.sin(clock / 160)).toFixed(2));
}

export function AgentSvg({ r, uid }: { r: AgentRig; uid: string }) {
  const palms = `ha-palms-${uid}`;
  const logo = `ha-logo-${uid}`;
  const glow = `ha-glow-${uid}`;
  return (
    <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} width={BASE_W} height={BASE_H} focusable="false" overflow="visible">
      <defs>
        <pattern id={palms} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="22" height="22" fill="#fff" />
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 17 Q6.6 12.5 8.2 9" stroke={TEAL} strokeWidth="1.1" />
            <path d="M8.2 9 Q5.6 7.6 3.4 9.4 M8.2 9 Q10.6 7.4 13 9 M8.2 9 Q7 6.4 5 5.6 M8.2 9 Q9.8 6.2 12 5.8" stroke="#2aa6b4" strokeWidth="1.15" />
            <path d="M17 6.5 Q17.4 4 18.4 2.5 M18.4 2.5 Q16.8 1.7 15.6 2.8 M18.4 2.5 Q20 1.6 21.4 2.6" stroke={TEAL} strokeWidth="0.9" />
          </g>
          <circle cx="15" cy="16" r="0.9" fill="#f6d7a4" />
        </pattern>
        <linearGradient id={logo} x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2aa6b4" />
          <stop offset="0.55" stopColor="#127083" />
          <stop offset="1" stopColor="#0a3a48" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#FFE27A" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFE27A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse ref={r.shadow} cx={FOOT.x} cy="314" rx="50" ry="6" fill={INK} opacity="0.2" />

      <g ref={r.body} strokeLinejoin="round" strokeLinecap="round">
        {/* legs */}
        <g ref={r.legL}>
          <path d="M65 222 L67 300 L89 300 L91 222 Z" fill={NAVY} stroke={INK} strokeWidth="1.8" />
          <path d="M60 307 Q62 298 76 298 L88 299 Q92 305 88 309 L64 310 Q59 310 60 307 Z" fill="#33251E" stroke={INK} strokeWidth="1.6" />
        </g>
        <g ref={r.legR}>
          <path d="M93 222 L95 300 L117 300 L119 222 Z" fill={NAVY} stroke={INK} strokeWidth="1.8" />
          <path d="M96 299 L108 298 Q122 298 124 307 Q125 310 120 310 L96 309 Q92 305 96 299 Z" fill="#33251E" stroke={INK} strokeWidth="1.6" />
        </g>

        {/* back arm */}
        <g ref={r.armB}>
          <path d="M60 134 Q50 168 51 204" fill="none" stroke={INK} strokeWidth="19" />
          <path d="M60 134 Q50 168 51 204" fill="none" stroke={`url(#${palms})`} strokeWidth="15.5" />
          <path d="M45.5 196 L56.5 198" stroke={INK} strokeWidth="1.2" opacity="0.6" />
          <circle cx="51" cy="210" r="8.5" fill="#fff" stroke={INK} strokeWidth="1.8" />
        </g>

        {/* white palm-print shirt, belt, collar and tie */}
        <path
          d="M56 132 Q58 122 72 120 L80 119 L92 124 L104 119 L112 120 Q126 122 128 132 L132 222 L52 222 Z"
          fill={`url(#${palms})`}
          stroke={INK}
          strokeWidth="1.8"
        />
        <path d="M92 168 L92 220" stroke={INK} strokeWidth="1.1" opacity="0.45" />
        {[180, 194, 208].map((y) => (
          <circle key={y} cx="94.5" cy={y} r="1.7" fill="#fff" stroke={INK} strokeWidth="0.9" />
        ))}
        <path d="M104 150 L119 150 L119 163 Q111.5 166 104 163 Z" fill="none" stroke={INK} strokeWidth="1.2" opacity="0.7" />
        <path d="M52 220 L132 220 L132 230 Q132 231 130 231 L54 231 Q52 231 52 229 Z" fill={NAVY} stroke={INK} strokeWidth="1.6" />
        <rect x="86" y="221.5" width="12" height="8" rx="1.5" fill="#E6C27A" stroke={INK} strokeWidth="1.1" />
        <path d="M88 124 L96 124 L95 131 L89 131 Z" fill="#0E4C5C" stroke={INK} strokeWidth="1.3" />
        <path d="M89 131 L95 131 L99 162 L92 170 L85 162 Z" fill="#0E4C5C" stroke={INK} strokeWidth="1.3" />
        <path d="M79 117.5 L91 125 L83 135 Z" fill="#fff" stroke={INK} strokeWidth="1.4" />
        <path d="M105 117.5 L93 125 L101 135 Z" fill="#fff" stroke={INK} strokeWidth="1.4" />

        {/* front arm: hangs and swings while walking, points at the chat when he stops */}
        <g ref={r.armF}>
          <path d="M122 134 Q150 152 192 150" fill="none" stroke={INK} strokeWidth="19" />
          <path d="M122 134 Q150 152 192 150" fill="none" stroke={`url(#${palms})`} strokeWidth="15.5" />
          <path d="M184 141 L186 159" stroke={INK} strokeWidth="1.3" opacity="0.6" />
          <circle cx="198" cy="150" r="8.5" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <rect ref={r.finger} x="202" y="145.5" width="15" height="6.5" rx="3.25" fill="#fff" stroke={INK} strokeWidth="1.6" opacity="0" />
          <path d="M193 154 Q198 158 204 155" fill="none" stroke={INK} strokeWidth="1.2" />
        </g>

        {/* head: the logo mark with its roof on top; the face is only eyes and one line */}
        <g ref={r.head}>
          <g transform="translate(49 30) scale(1.34)">
            <rect x="0" y="0" width="64" height="64" rx="15" fill={`url(#${logo})`} stroke={INK} strokeWidth="1.3" />
            <path d="M5 8 L32 -13 L59 8" fill="none" stroke={INK} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 8 L32 -13 L59 8" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
            <g ref={r.eyes}>
              <ellipse cx="23" cy="31" rx="4.3" ry="4.8" fill="#fff" />
              <ellipse cx="41" cy="31" rx="4.3" ry="4.8" fill="#fff" />
            </g>
            <circle ref={r.pupilL} cx="23.6" cy="31.4" r="2.3" fill={INK} />
            <circle ref={r.pupilR} cx="40.6" cy="31.4" r="2.3" fill={INK} />
            <path ref={r.mouth} d="M21.5 44 Q32 46 42.5 44" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </g>

        {/* thought clouds */}
        <g ref={r.thought}>
          <circle ref={r.c1} cx="140" cy="26" r="3.6" fill="#fff" stroke={INK} strokeWidth="1.2" opacity="0" />
          <circle ref={r.c2} cx="152" cy="10" r="5.6" fill="#fff" stroke={INK} strokeWidth="1.2" opacity="0" />
          <g ref={r.c3} opacity="0">
            <path
              d="M156 -18 Q152 -30 164 -32 Q168 -44 182 -40 Q194 -48 202 -36 Q214 -34 210 -22 Q216 -10 202 -8 Q194 2 182 -4 Q170 2 164 -8 Q152 -8 156 -18 Z"
              fill="#fff"
              stroke={INK}
              strokeWidth="1.4"
            />
            <circle cx="172" cy="-20" r="2.4" fill={TEAL} />
            <circle cx="183" cy="-20" r="2.4" fill={TEAL} />
            <circle cx="194" cy="-20" r="2.4" fill={TEAL} />
          </g>
        </g>

        {/* the idea: a light bulb that lights up */}
        <g ref={r.bulb} transform="translate(92 -46) scale(0)" opacity="0">
          <circle ref={r.glow} r="30" fill={`url(#${glow})`} />
          <g stroke="#FFD23F" strokeWidth="2.6" strokeLinecap="round">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line key={a} x1="0" y1="-21" x2="0" y2="-28" transform={`rotate(${a})`} />
            ))}
          </g>
          <path d="M-11 2 Q-15 -14 0 -16 Q15 -14 11 2 Q7 6 6 11 L-6 11 Q-7 6 -11 2 Z" fill="#FFE27A" stroke={INK} strokeWidth="1.5" />
          <path d="M-4 1 Q0 -6 4 1" fill="none" stroke="#E0A400" strokeWidth="1.3" />
          <rect x="-6" y="11" width="12" height="6" rx="1.5" fill="#B7C4CC" stroke={INK} strokeWidth="1.3" />
          <path d="M-6 14 L6 14" stroke={INK} strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}

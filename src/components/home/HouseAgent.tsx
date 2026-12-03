"use client";

import { useEffect, useId, useRef } from "react";

/**
 * "Mr. Tidehouses" — a small agent in a white palm-print shirt whose head is our logo mark
 * (the roof sits on top like a hat). The face is just two eyes and one line of a mouth that moves
 * between a calm and a smiling expression.
 *
 * He walks around the Tidehouses Agent chat: in front of it he is bigger, behind it smaller
 * (and hidden by the glass). Now and then he stops to point at the chat, thinks (little thought
 * clouds rise) and gets an idea (a light bulb lights up above him). On narrow screens he walks
 * along the top edge of the chat instead.
 *
 * Everything is driven by one requestAnimationFrame loop that writes SVG attributes directly
 * (no React re-renders). It pauses off-screen and in a hidden tab; with reduced motion he just
 * stands next to the chat.
 */

const VB = { x: -30, y: -84, w: 290, h: 406 };
const FOOT = { x: 92, y: 312 };
const BASE_W = 200; // px at scale 1
const BASE_H = (BASE_W * VB.h) / VB.w;
const ANCHOR_X = (FOOT.x - VB.x) / VB.w;
const ANCHOR_Y = (FOOT.y - VB.y) / VB.h;

const INK = "#0B2A36";
const TEAL = "#127083";
const NAVY = "#1F3B52";

const SPEED = 125; // px/s at scale 1
const STRIDE = 34; // px per step at scale 1
const ARM_HANG = 72; // degrees: front arm hanging down (0 = pointing straight ahead)

type Pt = { x: number; y: number; s: number };
type Act = "point" | "think" | "idea" | "smile";
type Step = { walk: Pt } | { act: Act; ms: number; face?: 1 | -1; aim?: number; say?: boolean };

/** The tour around the chat box (W × H), relative to the box's top-left corner. */
/** The gallery below the chat, relative to the chat box: its top edge and horizontal extent. */
type Ledge = { top: number; left: number; right: number };

/**
 * The tour, relative to the chat box (W × H). On wide screens he walks along the top edge of the chat,
 * steps down beside it, strolls along the top edge of the project gallery below (bigger — closer to
 * the viewer) and climbs back up on the other side. On narrow screens there is no room beside the
 * chat, so he stays on its top edge. He is always in front, never hidden.
 */
function buildRoute(W: number, H: number, wide: boolean, ledge?: Ledge): { start: Pt; steps: Step[] } {
  const aim = 50;
  if (!wide) {
    const s = W < 600 ? 0.38 : 0.5;
    const at = (f: number): Pt => ({ x: W * f, y: 3, s });
    return {
      start: at(0.13),
      steps: [
        { act: "point", ms: 4200, face: 1, aim, say: true },
        { act: "think", ms: 2600, face: 1 },
        { act: "idea", ms: 1700, face: 1 },
        { walk: at(0.5) },
        { act: "smile", ms: 4000, say: true },
        { walk: at(0.87) },
        { act: "point", ms: 4200, face: -1, aim, say: true },
        { act: "think", ms: 2400, face: -1 },
        { act: "idea", ms: 1600, face: -1 },
        { walk: at(0.66) },
        { act: "smile", ms: 4000, say: true },
        { walk: at(0.13) },
      ],
    };
  }
  const sTop = 0.6;
  const sSide = 0.76;
  const sLow = 0.92;
  const top = (x: number): Pt => ({ x, y: 3, s: sTop });
  const TL = top(W * 0.13);
  const TM = top(W * 0.5);
  const TR = top(W * 0.87);
  const TRc = top(W + 34);
  const TLc = top(-34);
  const SR = { x: W + 78, y: H - 2, s: sSide };
  const SL = { x: -78, y: H - 2, s: sSide };
  const steps: Step[] = [
    { act: "point", ms: 4200, face: 1, aim, say: true },
    { act: "think", ms: 2600, face: 1 },
    { act: "idea", ms: 1700, face: 1 },
    { walk: TM },
    { act: "smile", ms: 3800, say: true },
    { walk: TR },
    { walk: TRc },
    { walk: SR },
    { act: "point", ms: 3800, face: -1, say: true },
  ];
  if (ledge) {
    const y = ledge.top + 3;
    const GR = { x: Math.min(ledge.right - 90, W + 170), y, s: sLow };
    const GM = { x: W * 0.5, y, s: sLow };
    const GL = { x: Math.max(ledge.left + 90, -170), y, s: sLow };
    steps.push(
      { walk: GR },
      { act: "smile", ms: 3800, say: true },
      { walk: GM },
      { act: "think", ms: 2600 },
      { act: "idea", ms: 1700 },
      { walk: GL },
      { act: "smile", ms: 3600, say: true },
    );
  }
  steps.push({ walk: SL }, { act: "point", ms: 3800, face: 1, say: true }, { walk: TLc }, { walk: TL });
  return { start: TL, steps };
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const approach = (v: number, target: number, k: number, dt: number) => v + (target - v) * (1 - Math.exp(-k * dt));
const easeInOutSine = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);
const backOut = (u: number) => {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2);
};

/** Height of the top of his head above his feet, in px at scale 1. */
const HEAD_PX = (299 * BASE_W) / VB.w;

export function WalkingAgent({ messages = [] }: { messages?: readonly string[] }) {
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const msgs = useRef(messages);
  msgs.current = messages;
  const uid = useId().replace(/:/g, "");
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const r = {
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

  useEffect(() => {
    const host = wrap.current;
    const box = host?.parentElement;
    if (!host || !box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- state
    let W = 0;
    let H = 0;
    let wide = true;
    let route = buildRoute(1, 1, true);
    let stepIdx = 0;
    let stepT0 = 0;
    let from: Pt = { x: 0, y: 0, s: 1 };
    let walkDur = 1;
    const pos: Pt = { x: 0, y: 0, s: 1 };
    let facing = 1;
    let phase = 0;
    let amp = 0;
    let armF = ARM_HANG;
    let finger = 0;
    let smile = 0.2;
    let smileBurstUntil = 0;
    let nextSmileBurst = 4000;
    let think = 0;
    let bulb = 0;
    let bulbStart = -1;
    let hop = 0;
    let tilt = 0;
    let lookX = 0;
    let lookY = 0;
    let nextBlink = 1800;
    let blinkUntil = 0;
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let say = 0;
    let sayStart = -1;
    let sayText = "";
    let msgIdx = 0;
    let ledge: Ledge | undefined;
    let vpLeft = 0;
    let lastTyped = -1e9;
    const onType = () => {
      lastTyped = performance.now();
    };
    let vpWidth = 0;

    const setT = (el: SVGElement | null, v: string) => el?.setAttribute("transform", v);

    function layout() {
      const rect = box!.getBoundingClientRect();
      const nextWide = rect.left >= 210;
      const g = box!.closest("section")?.querySelector<HTMLElement>("[data-agent-ledge]")?.getBoundingClientRect();
      const nextLedge = g && g.width > 0 ? { top: g.top - rect.top, left: g.left - rect.left, right: g.right - rect.left } : undefined;
      vpLeft = rect.left;
      vpWidth = document.documentElement.clientWidth;
      const sameLedge = (nextLedge?.top ?? -1) === (ledge?.top ?? -1) || Math.abs((nextLedge?.top ?? 0) - (ledge?.top ?? 0)) < 2;
      if (Math.abs(rect.width - W) < 1 && Math.abs(rect.height - H) < 1 && nextWide === wide && sameLedge && W) return;
      // Only the height changed (the chat grows as answers appear, many times a second while one is being
      // written): keep walking and talking, just move the route's points. A full restart here froze him.
      if (W && Math.abs(rect.width - W) < 1 && nextWide === wide) {
        const next = buildRoute(rect.width, rect.height, wide, nextLedge);
        H = rect.height;
        ledge = nextLedge;
        if (next.steps.length === route.steps.length) {
          route = next;
          const step = route.steps[stepIdx];
          if ("walk" in step) {
            from = { ...pos };
            stepT0 = clock;
            const dist = Math.hypot(step.walk.x - from.x, step.walk.y - from.y);
            walkDur = Math.max(400, (dist / (SPEED * Math.sqrt((from.s + step.walk.s) / 2))) * 1000 * 1.1);
          }
          return;
        }
      }
      W = rect.width;
      H = rect.height;
      wide = nextWide;
      ledge = nextLedge;
      route = buildRoute(W, H, wide, ledge);
      msgIdx = 0;
      Object.assign(pos, route.start);
      stepIdx = 0;
      stepT0 = clock;
      facing = 1;
      beginStep();
    }

    function beginStep() {
      const step = route.steps[stepIdx];
      stepT0 = clock;
      if ("walk" in step) {
        from = { ...pos };
        const dist = Math.hypot(step.walk.x - from.x, step.walk.y - from.y);
        const avgS = (from.s + step.walk.s) / 2;
        walkDur = Math.max(700, (dist / (SPEED * Math.sqrt(avgS))) * 1000 * 1.1);
        if (Math.abs(step.walk.x - from.x) > 4) facing = step.walk.x > from.x ? 1 : -1;
      } else {
        if (step.face) facing = step.face;
        if (step.say && msgs.current.length) {
          sayText = msgs.current[msgIdx % msgs.current.length];
          msgIdx += 1;
          sayStart = clock;
          if (bubbleText.current) bubbleText.current.textContent = "";
        }
        if (step.act === "idea") {
          bulbStart = clock;
          hop = 1;
        }
      }
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.visibilityState !== "visible") return;
      clock += dt * 1000;
      if (!W) layout();

      const step = route.steps[stepIdx];
      let ampTarget = 0;
      let act: Act | null = null;
      let aim = -4;
      let speaking = false;

      if ("walk" in step) {
        const u = clamp((clock - stepT0) / walkDur);
        const e = easeInOutSine(u);
        const nx = from.x + (step.walk.x - from.x) * e;
        const ny = from.y + (step.walk.y - from.y) * e;
        const moved = Math.hypot(nx - pos.x, ny - pos.y);
        pos.x = nx;
        pos.y = ny;
        pos.s = from.s + (step.walk.s - from.s) * e;
        phase += (moved / (STRIDE * Math.sqrt(pos.s))) * Math.PI;
        ampTarget = clamp(1.5 * Math.sin(Math.PI * u));
        if (u >= 1) next();
      } else {
        act = step.act;
        aim = step.aim ?? -4;
        speaking = Boolean(step.say) && clock - stepT0 < step.ms - 350;
        // while someone is typing (not merely focused — on phones the field keeps focus) he waits
        const busy = performance.now() - lastTyped < 2500 && clock - stepT0 > step.ms * 0.5;
        if (!busy && clock - stepT0 >= step.ms) next();
      }

      // --- pose targets
      amp = approach(amp, ampTarget, 10, dt);
      const pointing = act === "point";
      const ideaNow = act === "idea";
      const thinking = act === "think";
      armF = approach(armF, pointing ? aim : ideaNow ? -58 : ARM_HANG + 14 * Math.sin(phase) * amp, pointing || ideaNow ? 7 : 12, dt);
      finger = approach(finger, pointing || ideaNow ? 1 : 0, 9, dt);
      think = approach(think, thinking ? 1 : 0, thinking ? 1.6 : 5, dt);
      bulb = approach(bulb, ideaNow ? 1 : 0, ideaNow ? 14 : 3.5, dt);
      tilt = approach(tilt, thinking ? -8 : 0, 4, dt);
      lookX = approach(lookX, thinking ? -0.8 : pointing ? 1.4 : ideaNow ? 0 : 0.9 * amp, 6, dt);
      lookY = approach(lookY, thinking ? -1.6 : ideaNow ? -1.2 : 0, 6, dt);

      if (clock > nextSmileBurst) {
        smileBurstUntil = clock + 1400;
        nextSmileBurst = clock + 5000 + Math.random() * 4000;
      }
      const smileTarget = ideaNow || act === "smile" ? 1 : thinking ? -0.15 : pointing ? 0.55 : clock < smileBurstUntil ? 0.9 : 0.2;
      smile = approach(smile, smileTarget, 6, dt);
      say = approach(say, speaking ? 1 : 0, speaking ? 9 : 12, dt);

      if (clock > nextBlink) {
        blinkUntil = clock + 140;
        nextBlink = clock + 2200 + Math.random() * 3000;
      }
      hop = approach(hop, 0, 5, dt);

      render();
    }

    function next() {
      stepIdx = (stepIdx + 1) % route.steps.length;
      beginStep();
    }

    /** Speech bubble above his head: types itself out, stays inside the chat's width, tail points at him. */
    function renderBubble() {
      const el = bubble.current;
      const txt = bubbleText.current;
      if (!el || !txt) return;
      if (say < 0.02) {
        el.style.opacity = "0";
        return;
      }
      const shown = reduce ? sayText.length : Math.min(sayText.length, Math.floor((clock - sayStart) / 28));
      if (txt.textContent !== sayText.slice(0, shown)) txt.textContent = sayText.slice(0, shown);
      // size from the full text so the bubble does not grow while typing
      const sizer = el.querySelector<HTMLElement>("[data-sizer]");
      if (sizer && sizer.textContent !== sayText) sizer.textContent = sayText;
      const bw = el.offsetWidth;
      const bh = el.offsetHeight;
      // keep the bubble on screen (wide: anywhere in the viewport; narrow: within the chat's width)
      const minX = wide ? 12 - vpLeft : -6;
      const maxX = wide ? vpWidth - vpLeft - bw - 12 : W - bw + 6;
      const left = clamp(pos.x - bw / 2, minX, Math.max(minX, maxX));
      const top = pos.y - HEAD_PX * pos.s - bh - 14;
      const pop = 0.86 + 0.14 * say;
      el.style.opacity = say.toFixed(3);
      el.style.transform = `translate(${left.toFixed(1)}px, ${(top + 6 * (1 - say)).toFixed(1)}px) scale(${pop.toFixed(3)})`;
      el.style.transformOrigin = `${(pos.x - left).toFixed(0)}px 100%`;
      if (tail.current) tail.current.style.left = `${clamp(pos.x - left, 18, bw - 18).toFixed(1)}px`;
    }

    function render() {
      host!.style.zIndex = "20";
      renderBubble();
      host!.style.transform = `translate(${pos.x - BASE_W * ANCHOR_X}px, ${pos.y - BASE_H * ANCHOR_Y}px) scale(${pos.s * facing}, ${pos.s})`;

      const swing = Math.sin(phase) * amp;
      const bob = -3.2 * Math.abs(Math.sin(phase)) * amp - 1.1 * (1 - amp) * (0.5 + 0.5 * Math.sin(clock / 700)) - 9 * Math.sin(Math.PI * clamp(1 - hop));
      const lean = 2.5 * amp + 1.4 * swing;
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

    const ro = new ResizeObserver(() => layout());
    box.addEventListener("input", onType);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = performance.now();
    });
    io.observe(box);
    const relayout = () => layout();
    window.addEventListener("load", relayout);
    const late = window.setTimeout(relayout, 1500);

    layout();
    if (reduce) {
      // stand still next to the chat, pointing at it
      armF = route.steps[0] && "act" in route.steps[0] ? (route.steps[0].aim ?? -4) : -4;
      finger = 1;
      smile = 0.6;
      if (msgs.current.length) {
        sayText = msgs.current[0];
        say = 1;
      }
      render();
      host.style.opacity = "1";
      return () => {
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("load", relayout);
        window.clearTimeout(late);
        box.removeEventListener("input", onType);
      };
    }
    host.style.opacity = "1";
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("load", relayout);
      window.clearTimeout(late);
      box.removeEventListener("input", onType);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const palms = `ha-palms-${uid}`;
  const logo = `ha-logo-${uid}`;
  const glow = `ha-glow-${uid}`;

  return (
    <>
    <div
      ref={bubble}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-30 w-max max-w-[min(15.5rem,calc(100vw-2.5rem))] opacity-0 will-change-transform"
    >
      <div className="relative rounded-[1.15rem] bg-white px-4 py-2.5 text-start text-[0.875rem] leading-snug font-[520] text-ink shadow-[0_14px_34px_-14px_rgb(11_42_54/0.55)] ring-1 ring-ink/[0.06] sm:text-[0.9375rem]">
        {/* invisible full text keeps the size steady while the visible text types itself */}
        <span data-sizer className="invisible block" />
        <span ref={bubbleText} className="absolute inset-x-4 top-2.5" />
        <span ref={tail} className="absolute -bottom-[7px] block h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-white ring-1 ring-ink/[0.06] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>
    </div>
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-500"
      style={{ width: BASE_W, height: BASE_H, transformOrigin: `${ANCHOR_X * 100}% ${ANCHOR_Y * 100}%` }}
    >
      <svg ref={svg} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} width={BASE_W} height={BASE_H} focusable="false" overflow="visible">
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
    </div>
    </>
  );
}

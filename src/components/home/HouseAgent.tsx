"use client";

import { useEffect, useRef } from "react";
import { AgentFigure, ANCHOR_X, ANCHOR_Y, approach, BASE_H, BASE_W, clamp, HALF_W, HEAD_PX, STEP_PX } from "@/components/agent/figure";
import { FigureView, yawFor } from "@/components/agent3d/stage";
import { useLang } from "@/i18n/LangProvider";

/**
 * The 3D agent walking around the Koh Villa Agent chat in the hero. Now and then he stops: holds out
 * his tablet, lifts the little house, thinks, gets an idea (both visible on the tablet), and says a line
 * in a speech bubble. On narrow screens he walks along the top edge of the chat only.
 *
 * One requestAnimationFrame loop moves him and poses the figure (no React re-renders). It pauses
 * off-screen and in a hidden tab; with reduced motion he walks more slowly, without hopping.
 */

const SPEED = 150; // px/s at scale 1

type Pt = { x: number; y: number; s: number };
type Act = "point" | "think" | "idea" | "smile";
type Step = { walk: Pt } | { act: Act; ms: number; face?: 1 | -1; say?: boolean };

/** The gallery below the chat, relative to the chat box: its top edge and horizontal extent. */
type Ledge = { top: number; left: number; right: number };

/**
 * The tour, relative to the chat box (W × H). On wide screens he stands big beside the chat, crosses its
 * top edge (smaller — farther away), steps down on the other side, strolls along the top edge of the
 * project gallery below and returns. On narrow screens there is no room beside the
 * chat, so he stays on its top edge. He is always in front, never hidden.
 */
function buildRoute(W: number, H: number, wide: boolean, ledge?: Ledge): { start: Pt; steps: Step[] } {
  if (!wide) {
    const s = W < 600 ? 0.4 : 0.5;
    const at = (f: number): Pt => ({ x: W * f, y: 3, s });
    return {
      start: at(0.13),
      steps: [
        { act: "point", ms: 4200, face: 1, say: true },
        { act: "think", ms: 2600, face: 1 },
        { act: "idea", ms: 1700, face: 1 },
        { walk: at(0.5) },
        { act: "smile", ms: 4000, say: true },
        { walk: at(0.87) },
        { act: "point", ms: 4200, face: -1, say: true },
        { act: "think", ms: 2400, face: -1 },
        { act: "idea", ms: 1600, face: -1 },
        { walk: at(0.66) },
        { act: "smile", ms: 4000, say: true },
        { walk: at(0.13) },
      ],
    };
  }
  const sTop = 0.5;
  const sBig = 0.86;
  const top = (x: number): Pt => ({ x, y: 3, s: sTop });
  const side = HALF_W * sBig + 14;
  const SL = { x: -side, y: H + 4, s: sBig };
  const SR = { x: W + side, y: H + 4, s: sBig };
  // he stops beside the chat, where there is room for him and his bubble; the top edge he only crosses
  const steps: Step[] = [
    { act: "point", ms: 4600, face: 1, say: true },
    { act: "think", ms: 2600, face: 1 },
    { act: "idea", ms: 1900, face: 1 },
    { act: "smile", ms: 3800, face: 1, say: true },
    { walk: top(-30) },
    { walk: top(W * 0.5) },
    { walk: top(W + 30) },
    { walk: SR },
    { act: "point", ms: 4600, face: -1, say: true },
  ];
  if (ledge) {
    const y = ledge.top + 3;
    const GR = { x: Math.min(ledge.right - 90, W + 170), y, s: sBig };
    const GM = { x: W * 0.5, y, s: sBig };
    const GL = { x: Math.max(ledge.left + 90, -170), y, s: sBig };
    steps.push({ walk: GR }, { act: "smile", ms: 3800, say: true }, { walk: GM }, { act: "think", ms: 2400 }, { act: "idea", ms: 1700 }, { walk: GL }, { walk: SL });
  } else {
    steps.push({ act: "think", ms: 2400, face: -1 }, { act: "idea", ms: 1700, face: -1 }, { walk: top(W + 30) }, { walk: top(-30) }, { walk: SL });
  }
  return { start: SL, steps };
}

/** Lids closing and opening over BLINK_MS. */
export const BLINK_MS = 190;
export const blinkAt = (clock: number, until: number) => (clock < until ? Math.sin(Math.PI * clamp(1 - (until - clock) / BLINK_MS)) : 0);

const easeInOutSine = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);


export function WalkingAgent({ messages = [] }: { messages?: readonly string[] }) {
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const msgs = useRef(messages);
  msgs.current = messages;
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const lang = useLang();


  useEffect(() => {
    const host = wrap.current;
    const box = host?.parentElement;
    if (!host || !box || !canvas.current) return;
    const view = new FigureView(canvas.current, still.current, BASE_W * 0.86, BASE_H * 0.86, lang);
    // With "reduce motion" on (common on iPhones) he still walks — the site owner wants him alive —
    // but slower, without the hop, and the bubble text appears at once instead of typing.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const calm = reduce ? 0.7 : 1;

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
    let yaw = 0;
    let show = 0;
    let offer = 0;
    let talk = 0;
    let smile = 0.6;
    let think = 0;
    let hop = 0;
    let lookX = 0;
    let lookY = 0;
    let vx = 0;
    let vy = 0;
    let card = 0;
    let mx = -1;
    let my = -1;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
    };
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
    let frames = 0;
    let ledge: Ledge | undefined;
    let vpLeft = 0;
    let boxTop = 0;
    let lastTyped = -1e9;
    const onType = () => {
      lastTyped = performance.now();
    };
    let vpWidth = 0;


    function layout() {
      const rect = box!.getBoundingClientRect();
      boxTop = rect.top;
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
            walkDur = Math.max(400, (dist / (SPEED * calm * Math.sqrt((from.s + step.walk.s) / 2))) * 1000 * 1.1);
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
        walkDur = Math.max(700, (dist / (SPEED * calm * Math.sqrt(avgS))) * 1000 * 1.1);
        if (Math.abs(step.walk.x - from.x) > 4) facing = step.walk.x > from.x ? 1 : -1;
      } else {
        if (step.face) facing = step.face;
        if (step.say && msgs.current.length) {
          sayText = msgs.current[msgIdx % msgs.current.length];
          msgIdx += 1;
          sayStart = clock;
          if (bubbleText.current) bubbleText.current.textContent = "";
        }
        if (step.act === "idea") hop = reduce ? 0 : 1;
        const t = clock / 1000;
        if (step.act === "idea" || step.act === "think") view.tablet({ kind: step.act }, t);
        else view.tablet({ kind: "ask", i: card++ }, t);
      }
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.visibilityState !== "visible") return;
      clock += dt * 1000;
      if (!W) layout();
      if (frames++ % 12 === 0) boxTop = box!.getBoundingClientRect().top;

      const step = route.steps[stepIdx];
      let ampTarget = 0;
      let act: Act | null = null;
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
        phase += (moved / (STEP_PX * pos.s)) * Math.PI;
        vx = step.walk.x - from.x;
        vy = step.walk.y - from.y;
        ampTarget = clamp(1.7 * Math.sin(Math.PI * u));
        if (u >= 1) next();
      } else {
        act = step.act;
        speaking = Boolean(step.say) && clock - stepT0 < step.ms - 350;
        // while someone is typing (not merely focused — on phones the field keeps focus) he waits
        const busy = performance.now() - lastTyped < 2500 && clock - stepT0 > step.ms * 0.5;
        if (!busy && clock - stepT0 >= step.ms) next();
      }

      // --- pose targets
      const walkingNow = "walk" in step;
      amp = approach(amp, ampTarget, 10, dt);
      const thinking = act === "think";
      const ideaNow = act === "idea";
      const typed = clock - sayStart < sayText.length * 28 + 500;
      yaw = approach(yaw, walkingNow ? yawFor(vx, vy) : facing * (act === "point" ? 0.3 : 0.12), walkingNow ? 5 : 6, dt);
      show = approach(show, act === "point" || ideaNow ? 1 : thinking ? 0.45 : 0, 5, dt);
      offer = approach(offer, act === "smile" ? 1 : 0, 4, dt);
      talk = approach(talk, speaking && typed ? 1 : 0, 9, dt);
      think = approach(think, thinking ? 1 : 0, 4, dt);
      smile = approach(smile, thinking ? 0.15 : walkingNow ? 0.7 : 1, 5, dt);
      // he looks at the visitor's cursor; at the tablet when it shows something; ahead when walking
      const hx = vpLeft + pos.x;
      const hy = boxTop + pos.y - HEAD_PX * pos.s * 0.85;
      const seeX = mx < 0 ? 0 : clamp((mx - hx) / 420, -1, 1);
      const seeY = mx < 0 ? 0 : clamp((hy - my) / 380, -1, 1);
      const aside = thinking || ideaNow;
      lookX = approach(lookX, clamp((aside ? 0.55 : walkingNow ? seeX * 0.4 : seeX) - yaw * 0.55, -1, 1), 5, dt);
      lookY = approach(lookY, aside ? (thinking ? 0.5 : -0.45) : walkingNow ? 0 : seeY, 5, dt);
      say = approach(say, speaking ? 1 : 0, speaking ? 9 : 12, dt);

      if (clock > nextBlink) {
        blinkUntil = clock + BLINK_MS;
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
      host!.style.transform = `translate(${pos.x - BASE_W * ANCHOR_X}px, ${pos.y - BASE_H * ANCHOR_Y}px) scale(${pos.s})`;
      view.draw(
        { t: clock / 1000, yaw, phase, walk: amp, lookX, lookY, smile, talk, blink: blinkAt(clock, blinkUntil), show, offer, think, hop },
        amp < 0.05 && talk < 0.05 && hop < 0.02,
      );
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
    window.addEventListener("pointermove", onPointer, { passive: true });
    const late = window.setTimeout(relayout, 1500);

    layout();
    host.style.opacity = "1";
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("load", relayout);
      window.removeEventListener("pointermove", onPointer);
      window.clearTimeout(late);
      box.removeEventListener("input", onType);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
    <div
      ref={bubble}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-30 w-max max-w-[min(12rem,calc(100vw-2.5rem))] opacity-0 will-change-transform sm:max-w-[15.5rem]"
    >
      <div className="relative rounded-[1rem] bg-white px-3 py-2 text-start text-[0.78125rem] leading-snug font-[520] text-ink shadow-[0_14px_34px_-14px_rgb(11_42_54/0.55)] ring-1 ring-ink/[0.06] sm:rounded-[1.15rem] sm:px-4 sm:py-2.5 sm:text-[0.9375rem]">
        {/* invisible full text keeps the size steady while the visible text types itself */}
        <span data-sizer className="invisible block" />
        <span ref={bubbleText} className="absolute inset-x-3 top-2 sm:inset-x-4 sm:top-2.5" />
        <span ref={tail} className="absolute -bottom-[7px] block h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-white ring-1 ring-ink/[0.06] [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>
    </div>
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-500"
      style={{ width: BASE_W, height: BASE_H, transformOrigin: `${ANCHOR_X * 100}% ${ANCHOR_Y * 100}%` }}
    >
      <AgentFigure canvas={canvas} still={still} />
    </div>
    </>
  );
}

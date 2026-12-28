"use client";

import { useEffect, useId, useRef } from "react";
import { AgentSvg, ANCHOR_X, ANCHOR_Y, applyPose, approach, ARM_HANG, BASE_H, BASE_W, backOut, clamp, HEAD_PX, useAgentRig } from "@/components/agent/figure";

/**
 * "Mr. Koh Villa" — a small agent in a white palm-print shirt whose head is our logo mark
 * (the roof sits on top like a hat). The face is just two eyes and one line of a mouth that moves
 * between a calm and a smiling expression.
 *
 * He walks around the Koh Villa Agent chat: in front of it he is bigger, behind it smaller
 * (and hidden by the glass). Now and then he stops to point at the chat, thinks (little thought
 * clouds rise) and gets an idea (a light bulb lights up above him). On narrow screens he walks
 * along the top edge of the chat instead.
 *
 * Everything is driven by one requestAnimationFrame loop that writes SVG attributes directly
 * (no React re-renders). It pauses off-screen and in a hidden tab; with reduced motion he walks
 * more slowly, without hopping.
 */

const SPEED = 125; // px/s at scale 1
const STRIDE = 34; // px per step at scale 1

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

const easeInOutSine = (u: number) => 0.5 - 0.5 * Math.cos(Math.PI * u);


export function WalkingAgent({ messages = [] }: { messages?: readonly string[] }) {
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const msgs = useRef(messages);
  msgs.current = messages;
  const uid = useId().replace(/:/g, "");
  const wrap = useRef<HTMLDivElement>(null);
  const r = useAgentRig();


  useEffect(() => {
    const host = wrap.current;
    const box = host?.parentElement;
    if (!host || !box) return;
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
        if (step.act === "idea") {
          bulbStart = clock;
          hop = reduce ? 0 : 1;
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

      applyPose(r, { phase, amp, clock, hop, armF, finger, tilt, lookX, lookY, smile, think, bulb, bulbStart, blinkUntil });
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
      <AgentSvg r={r} uid={uid} />
    </div>
    </>
  );
}

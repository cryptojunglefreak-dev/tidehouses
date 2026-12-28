"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  AgentSvg,
  ANCHOR_X,
  ANCHOR_Y,
  applyPose,
  approach,
  ARM_HANG,
  BASE_H,
  BASE_W,
  clamp,
  HEAD_PX,
  useAgentRig,
} from "@/components/agent/figure";
import { useRoutePath } from "@/lib/preview";

const HIDDEN_KEY = "kv-agent-hidden";
const STRIDE = 34;

/**
 * The same little agent as in the hero, following the reader down the page. When the hero chat
 * scrolls away he runs down to the bottom corner of the screen and shrinks. While the page scrolls
 * he runs alongside it; when it stops he turns to the content and says a tip about the section in
 * view. Tips come from the sections themselves (`data-guide-say`, a JSON array of strings), and the
 * island guide makes him talk about the place just chosen (`kv:guide-say` events).
 *
 * One requestAnimationFrame loop writes transforms directly (no re-renders). He can be hidden for
 * the rest of the visit. With reduced motion he does not run; the bubble text appears at once.
 */
export function ScrollCompanion({ label, hide, generic }: { label: string; hide: string; generic: string[] }) {
  const r = useAgentRig();
  const uid = useId().replace(/:/g, "");
  const wrap = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLSpanElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [hidden, setHidden] = useState(false);
  const path = useRoutePath();
  const genericRef = useRef(generic);
  genericRef.current = generic;
  const nextTip = useRef<() => void>(() => {});

  useEffect(() => {
    try {
      if (sessionStorage.getItem(HIDDEN_KEY) === "1") setHidden(true);
    } catch {
      /* storage can be unavailable */
    }
  }, []);

  useEffect(() => {
    if (hidden) return;
    const host = wrap.current;
    const bub = bubble.current;
    if (!host || !bub) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- layout
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const restScale = () => (vw < 640 ? 0.27 : 0.34);
    const bottomGap = () => {
      // the offer pages' fixed action bar on phones (fixed elements have no offsetParent, so measure it)
      const bar = document.querySelector<HTMLElement>("[data-bottom-bar]");
      const h = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect().height : 0;
      return Math.max(14, h + 10) + (vw < 640 ? 4 : 10);
    };
    // always bottom-left: the WhatsApp button sits bottom-right in every language
    const homeX = () => 30 + BASE_W * restScale() * 0.2;

    // --- state
    type Mode = "off" | "enter" | "on" | "leave";
    let mode: Mode = "off";
    let modeT = 0;
    const pos = { x: homeX(), y: -120, s: 0.55 };
    let from = { ...pos };
    let run = 0; // px the agent has run along the bottom edge
    let facing = 1;
    let phase = 0;
    let amp = 0;
    let lean = 0;
    let armF = ARM_HANG;
    let finger = 0;
    let smile = 0.3;
    let bulb = 0;
    let bulbStart = -1;
    let blinkUntil = 0;
    let nextBlink = 1500;
    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let lastScrollY = window.scrollY;
    let scrollV = 0; // px/s, smoothed
    let lastScrollAt = -1e9;
    let opacity = 0;

    // speech
    let say = 0;
    let sayText = "";
    let sayStart = 0;
    let sayUntil = 0;
    let pendingText = "";
    let pendingAt = 0;
    let hover = false;
    let sectionEl: Element | null = null;
    const seen = new WeakMap<Element, number>();
    let lastTipAt = -1e9;

    const parseTips = (el: Element | null): string[] => {
      if (!el) return [];
      try {
        const v = JSON.parse(el.getAttribute("data-guide-say") || "[]");
        return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
      } catch {
        return [];
      }
    };

    function speak(text: string, urgent = false) {
      if (!text) return;
      if (mode !== "on" || (!urgent && clock - lastScrollAt < 450)) {
        pendingText = text;
        pendingAt = clock;
        return;
      }
      sayText = text;
      sayStart = clock;
      sayUntil = clock + Math.max(5200, 2400 + text.length * 55);
      lastTipAt = clock;
      bulbStart = clock;
      if (sizer.current) sizer.current.textContent = text;
      if (bubbleText.current) bubbleText.current.textContent = reduce ? text : "";
      if (live.current) live.current.textContent = text;
    }

    function tipFor(el: Element | null) {
      const tips = parseTips(el);
      const list = tips.length ? tips : genericRef.current;
      if (!list.length) return "";
      const key = el ?? document.body;
      const i = seen.get(key) ?? 0;
      seen.set(key, i + 1);
      return list[i % list.length];
    }

    nextTip.current = () => speak(tipFor(sectionEl), true);

    /** The section with tips that crosses the reading line (a bit above the middle of the screen). */
    function detectSection() {
      const line = vh * 0.45;
      let found: Element | null = null;
      document.querySelectorAll("[data-guide-say]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.top <= line && b.bottom >= line) found = el;
      });
      if (found !== sectionEl) {
        sectionEl = found;
        if (found && mode !== "off") {
          const t = tipFor(found);
          if (t) speak(t);
        }
      }
    }

    /** Should he be on screen? Not while the hero chat (with its own agent) is in view. */
    function wanted() {
      const homeChat = document.querySelector("[data-agent-home]");
      if (homeChat) return homeChat.getBoundingClientRect().bottom < 40;
      return window.scrollY > vh * 0.45;
    }

    function setMode(m: Mode) {
      const prev = mode;
      mode = m;
      modeT = clock;
      from = { ...pos };
      // coming from nowhere: he runs down from just under the header (or simply fades in at rest)
      if (m === "enter" && prev === "off") {
        from = reduce ? { x: homeX(), y: vh - bottomGap(), s: restScale() } : { x: homeX(), y: 150, s: 0.56 };
        Object.assign(pos, from);
        run = 0;
      }
    }

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      lastScrollAt = clock;
      if (!reduce && mode === "on") {
        const max = vw < 640 ? 56 : 110;
        run = clamp(run + dy * 0.12, 0, max);
        if (Math.abs(dy) > 1) facing = dy > 0 ? 1 : -1;
      }
      scrollV = Math.max(scrollV, Math.min(2400, Math.abs(dy) * 60));
    };
    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
    };
    const onSay = (e: Event) => {
      const text = (e as CustomEvent<{ text: string }>).detail?.text;
      if (text) speak(text, true);
    };

    let detectAt = 0;
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (document.visibilityState !== "visible") return;
      clock += dt * 1000;

      // visibility
      const want = wanted();
      if (want && (mode === "off" || mode === "leave")) setMode("enter");
      if (!want && (mode === "on" || mode === "enter")) setMode("leave");
      if (mode === "off") {
        if (opacity > 0) {
          opacity = 0;
          host!.style.opacity = "0";
          bub!.style.opacity = "0";
          host!.style.visibility = "hidden";
        }
        return;
      }
      host!.style.visibility = "visible";

      if (clock - detectAt > 220) {
        detectAt = clock;
        detectSection();
      }

      // --- where he goes
      const s0 = restScale();
      const rest = { x: homeX() + run, y: vh - bottomGap(), s: s0 };
      let moving = 0;
      if (mode === "enter") {
        const d = reduce ? 400 : 1100;
        const u = clamp((clock - modeT) / d);
        const e = 1 - Math.pow(1 - u, 3);
        const nx = from.x + (rest.x - from.x) * e;
        const ny = from.y + (rest.y - from.y) * e;
        moving = Math.hypot(nx - pos.x, ny - pos.y);
        pos.x = nx;
        pos.y = ny;
        pos.s = from.s + (rest.s - from.s) * e;
        opacity = reduce ? u : clamp(u * 4);
        if (u >= 1) setMode("on");
      } else if (mode === "leave") {
        const d = reduce ? 300 : 650;
        const u = clamp((clock - modeT) / d);
        const e = u * u;
        const nx = from.x;
        const ny = from.y + (110 - from.y) * (reduce ? 0 : e);
        moving = Math.abs(ny - pos.y);
        pos.x = nx;
        pos.y = ny;
        pos.s = from.s + (0.5 - from.s) * e;
        opacity = 1 - clamp((u - 0.5) * 2);
        if (u >= 1) {
          mode = "off";
          run = 0;
        }
      } else {
        const k = 6;
        const nx = approach(pos.x, rest.x, k, dt);
        moving = Math.abs(nx - pos.x);
        pos.x = nx;
        pos.y = approach(pos.y, rest.y, 10, dt);
        pos.s = approach(pos.s, rest.s, 8, dt);
        opacity = 1;
        // a pending tip waits until scrolling stops
        if (pendingText && clock - lastScrollAt > 450 && clock - pendingAt < 6000) {
          const t = pendingText;
          pendingText = "";
          speak(t, true);
        }
        // after a quiet while, gently offer the next tip of the section
        if (!say && clock - lastTipAt > 16000 && clock - lastScrollAt > 4000 && sectionEl) speak(tipFor(sectionEl));
      }

      // --- gait: running while the page scrolls, walking while he moves, still otherwise
      scrollV = approach(scrollV, 0, 4, dt);
      const runAmt = reduce ? 0 : clamp(scrollV / 900);
      const walkAmt = clamp(moving / (dt * 60 + 1e-3));
      phase += ((moving + (reduce ? 0 : scrollV * dt * 0.35)) / (STRIDE * Math.sqrt(pos.s) * 0.9)) * Math.PI;
      amp = approach(amp, Math.max(runAmt * 1.5, walkAmt, mode === "enter" ? 1.4 : 0), 10, dt);
      lean = approach(lean, runAmt * 9 + (mode === "enter" ? 6 : 0), 6, dt);

      // --- speech bubble state
      const speaking = Boolean(sayText) && (clock < sayUntil || hover) && mode === "on";
      say = approach(say, speaking ? 1 : 0, speaking ? 9 : 10, dt);
      if (!speaking && say < 0.02 && sayText && clock > sayUntil) sayText = "";
      const pointing = speaking && clock - sayStart < 2200;
      armF = approach(armF, pointing ? -18 : ARM_HANG + 14 * Math.sin(phase) * amp, pointing ? 7 : 12, dt);
      finger = approach(finger, pointing ? 1 : 0, 9, dt);
      const idea = clock - bulbStart < 900;
      bulb = approach(bulb, idea ? 1 : 0, idea ? 14 : 4, dt);
      smile = approach(smile, speaking ? 1 : runAmt > 0.2 ? 0.7 : 0.3, 6, dt);
      if (speaking && amp < 0.3) facing = 1;
      if (clock > nextBlink) {
        blinkUntil = clock + 140;
        nextBlink = clock + 2200 + Math.random() * 3000;
      }

      render();
    }

    function render() {
      host!.style.opacity = opacity.toFixed(3);
      host!.style.transform = `translate(${(pos.x - BASE_W * ANCHOR_X).toFixed(1)}px, ${(pos.y - BASE_H * ANCHOR_Y).toFixed(1)}px) scale(${(pos.s * facing).toFixed(3)}, ${pos.s.toFixed(3)})`;
      applyPose(r, {
        phase,
        amp,
        clock,
        hop: 0,
        armF,
        finger,
        tilt: 0,
        lookX: amp * 0.9,
        lookY: 0,
        smile,
        think: 0,
        bulb,
        bulbStart,
        blinkUntil,
        lean,
      });

      // bubble
      const el = bub!;
      const txt = bubbleText.current;
      if (say < 0.02) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        if (closeBtn.current && closeBtn.current.tabIndex !== -1) closeBtn.current.tabIndex = -1;
        return;
      }
      el.style.pointerEvents = say > 0.5 ? "auto" : "none";
      if (closeBtn.current && closeBtn.current.tabIndex !== 0) closeBtn.current.tabIndex = 0;
      if (txt && !reduce) {
        const shown = Math.min(sayText.length, Math.floor((clock - sayStart) / 24));
        const part = sayText.slice(0, shown);
        if (txt.textContent !== part) txt.textContent = part;
      }
      const bw = el.offsetWidth;
      const bh = el.offsetHeight;
      const left = clamp(pos.x - 34, 10, Math.max(10, vw - bw - 10));
      const top = pos.y - HEAD_PX * pos.s - bh - 12;
      el.style.opacity = say.toFixed(3);
      el.style.transform = `translate(${left.toFixed(1)}px, ${(top + 8 * (1 - say)).toFixed(1)}px) scale(${(0.9 + 0.1 * say).toFixed(3)})`;
      el.style.transformOrigin = `${(pos.x - left).toFixed(0)}px 100%`;
      if (tail.current) tail.current.style.left = `${clamp(pos.x - left, 18, bw - 18).toFixed(1)}px`;
    }

    const onEnter = () => (hover = true);
    const onLeave = () => {
      hover = false;
      sayUntil = Math.max(sayUntil, clock + 1500);
    };
    bub.addEventListener("pointerenter", onEnter);
    bub.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("kv:guide-say", onSay);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      bub.removeEventListener("pointerenter", onEnter);
      bub.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("kv:guide-say", onSay);
    };
    // re-run on navigation: the new page has its own sections and tips
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hidden, path]);

  if (hidden) return null;

  const dismiss = () => {
    try {
      sessionStorage.setItem(HIDDEN_KEY, "1");
    } catch {
      /* ignore */
    }
    setHidden(true);
  };

  return (
    <>
      <span ref={live} aria-live="polite" className="sr-only" />
      <div
        ref={bubble}
        className="fixed top-0 left-0 z-30 w-max max-w-[min(14.5rem,calc(100vw-1.5rem))] opacity-0 will-change-transform sm:max-w-[17rem]"
        style={{ pointerEvents: "none" }}
      >
        <div className="relative rounded-[1.05rem] bg-white py-2.5 ps-3.5 pe-8 text-start text-[0.8125rem] leading-snug font-[520] text-ink shadow-[0_16px_38px_-14px_rgb(11_42_54/0.55)] ring-1 ring-ink/[0.07] sm:text-[0.875rem]">
          <button type="button" onClick={() => nextTip.current()} className="block text-start" aria-hidden="true" tabIndex={-1}>
            <span ref={sizer} className="invisible block" />
            <span ref={bubbleText} className="absolute start-3.5 end-8 top-2.5" />
          </button>
          <button
            ref={closeBtn}
            type="button"
            onClick={dismiss}
            aria-label={hide}
            title={hide}
            tabIndex={-1}
            className="absolute top-1.5 end-1.5 grid h-6 w-6 place-items-center rounded-full text-muted transition-colors hover:bg-stone-100 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </button>
          <span
            ref={tail}
            className="absolute -bottom-[7px] block h-3.5 w-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-white ring-1 ring-ink/[0.07] [clip-path:polygon(100%_0,100%_100%,0_100%)]"
          />
        </div>
      </div>
      <button
        ref={wrap}
        type="button"
        aria-label={label}
        onClick={() => nextTip.current()}
        className="fixed top-0 left-0 z-30 cursor-pointer opacity-0 [visibility:hidden] focus-visible:outline-offset-[-10px]"
        style={{ width: BASE_W, height: BASE_H, transformOrigin: `${ANCHOR_X * 100}% ${ANCHOR_Y * 100}%` }}
      >
        <AgentSvg r={r} uid={uid} />
      </button>
    </>
  );
}

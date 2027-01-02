"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AgentFigure, ANCHOR_X, ANCHOR_Y, approach, BASE_H, BASE_W, clamp, HALF_W, HEAD_PX, STEP_PX } from "@/components/agent/figure";
import { FigureView, yawFor } from "@/components/agent3d/stage";
import { blinkAt, BLINK_MS } from "@/components/home/HouseAgent";
import { useLang } from "@/i18n/LangProvider";
import { pictureOf } from "./events";
import { useRoutePath } from "@/lib/preview";
import { MiniChat } from "./MiniChat";

const HIDDEN_KEY = "kv-agent-hidden";

/**
 * The same 3D agent as in the hero, keeping the visitor company on the rest of the page.
 *
 * - With a mouse he strolls after the cursor and stops a little below it; when the cursor rests on
 *   something, he says a line about it: a place in the island guide, an offer, a section.
 *   Tips come from the page itself: `data-guide-tip` (one element) or `data-guide-say` (a section,
 *   JSON array of lines). His tablet then shows the picture of that offer or place.
 * - On touch screens he stands in the bottom corner, jogs in place while the page scrolls and talks
 *   about the section in view.
 * - Clicking his speech bubble (or him) opens a small chat with the Koh Villa Agent.
 *
 * Movement is a damped "steering" walk with a dead zone, so he never jitters; one
 * requestAnimationFrame loop writes transforms directly (no re-renders).
 */
export function ScrollCompanion({
  label,
  hide,
  ask: askLabel,
  hello,
  closeChat,
  generic,
  areas,
}: {
  label: string;
  hide: string;
  ask: string;
  hello: string;
  closeChat: string;
  generic: string[];
  areas: string[];
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const lang = useLang();
  const wrap = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const bubbleText = useRef<HTMLSpanElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);
  const [chat, setChat] = useState(false);
  const chatRef = useRef(false);
  chatRef.current = chat;
  const [page, setPage] = useState<string>();
  const [chatBottom, setChatBottom] = useState(16);
  const path = useRoutePath();
  const genericRef = useRef(generic);
  genericRef.current = generic;
  const api = useRef({ nextTip: () => {}, context: (): string | undefined => undefined, bottom: (): number => 16 });

  useEffect(() => {
    try {
      if (sessionStorage.getItem(HIDDEN_KEY) === "1") setHidden(true);
    } catch {
      /* storage can be unavailable */
    }
  }, []);

  const openChat = useCallback(() => {
    setPage(api.current.context());
    setChatBottom(api.current.bottom());
    setChat(true);
  }, []);
  const closeChatFn = useCallback(() => {
    setChat(false);
    wrap.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    setChat(false);
  }, [path]);

  useEffect(() => {
    if (hidden) return;
    const host = wrap.current;
    const bub = bubble.current;
    if (!host || !bub || !canvas.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // --- layout
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const scaleFor = () => (vw < 640 ? 0.37 : 0.5);
    const view = new FigureView(canvas.current, still.current, BASE_W * 0.56, BASE_H * 0.56, lang);
    const bottomGap = () => {
      // the offer pages' fixed action bar on phones (fixed elements have no offsetParent, so measure it)
      const bar = document.querySelector<HTMLElement>("[data-bottom-bar]");
      const h = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect().height : 0;
      return Math.max(14, h + 10) + (vw < 640 ? 4 : 12);
    };
    const restSpot = () => ({ x: 12 + HALF_W * scaleFor(), y: vh - bottomGap() });
    const headerH = () => document.querySelector("header")?.getBoundingClientRect().bottom ?? 64;

    // --- state
    type Mode = "off" | "enter" | "on" | "leave";
    let mode: Mode = "off";
    let modeT = 0;
    const pos = { ...restSpot(), s: scaleFor() };
    let from = { ...pos };
    const vel = { x: 0, y: 0 };
    let walking = false;
    let facing = 1;
    let faceHoldUntil = 0;
    let phase = 0;
    let amp = 0;
    let yaw = 0;
    let show = 0;
    let offer = 0;
    let talk = 0;
    let smile = 0.7;
    let lookX = 0;
    let lookY = 0;
    let card = 0;
    let gesture: "show" | "offer" = "show";
    let blinkUntil = 0;
    let nextBlink = 1500;
    let clock = 0;
    let last = performance.now();
    let raf = 0;
    let lastScrollY = window.scrollY;
    let scrollV = 0;
    let lastScrollAt = -1e9;
    let opacity = 0;

    // pointer
    let px = -1;
    let py = -1;
    let pointerAt = -1e9;
    let pointerMovedAt = -1e9;
    let pointerInside = false;
    let overUs = false;

    // speech
    let say = 0;
    let sayText = "";
    let sayStart = 0;
    let sayUntil = 0;
    let pendingText = "";
    let pendingImg: string | undefined;
    let pendingAt = 0;
    let hover = false;
    let sectionEl: Element | null = null;
    let tipEl: Element | null = null;
    let lastKey: Element | null = null;
    let lastKeyAt = -1e9;
    const seen = new WeakMap<Element, number>();
    let lastTipAt = -1e9;
    let target = { ...pos };

    const parseTips = (el: Element | null): string[] => {
      if (!el) return [];
      try {
        const v = JSON.parse(el.getAttribute("data-guide-say") || "[]");
        return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
      } catch {
        return [];
      }
    };

    function speak(text: string, urgent = false, img?: string) {
      if (!text || chatRef.current) return;
      if (mode !== "on" || (!urgent && (walking || clock - lastScrollAt < 450))) {
        pendingText = text;
        pendingImg = img;
        pendingAt = clock;
        return;
      }
      sayText = text;
      sayStart = clock;
      sayUntil = clock + Math.max(5600, 2600 + text.length * 60);
      lastTipAt = clock;
      // the picture of what he talks about on the tablet; otherwise his questions, now and then the house
      const t = clock / 1000;
      if (img) view.tablet({ kind: "photo", src: img }, t);
      else view.tablet({ kind: "ask", i: card }, t);
      gesture = img || card % 3 !== 2 ? "show" : "offer";
      card++;
      if (sizer.current) sizer.current.textContent = text;
      if (bubbleText.current) bubbleText.current.textContent = reduce ? text : "";
      if (live.current) live.current.textContent = text;
    }

    function sectionTip(el: Element | null) {
      const tips = parseTips(el);
      const list = tips.length ? tips : genericRef.current;
      if (!list.length) return "";
      const key = el ?? document.body;
      const i = seen.get(key) ?? 0;
      seen.set(key, i + 1);
      return list[i % list.length];
    }

    /** What to say about an element: its own tip, else a line of the section it is in. */
    function ownTip(own: Element) {
      const raw = own.getAttribute("data-guide-tip") || "";
      if (!raw.startsWith("[")) return raw;
      try {
        const list = (JSON.parse(raw) as unknown[]).filter((x): x is string => typeof x === "string");
        if (!list.length) return "";
        const i = seen.get(own) ?? 0;
        seen.set(own, i + 1);
        return list[i % list.length];
      } catch {
        return "";
      }
    }

    function tipAt(el: Element | null) {
      const own = el?.closest("[data-guide-tip]");
      if (own) return { key: own, text: ownTip(own), img: pictureOf(own) };
      const sec = el?.closest("[data-guide-say]") ?? null;
      return sec ? { key: sec, text: sectionTip(sec), img: undefined } : null;
    }

    api.current.nextTip = () => {
      const t = tipEl ? ownTip(tipEl) : "";
      speak(t && t !== sayText ? t : sectionTip(sectionEl), true, t && tipEl ? pictureOf(tipEl) : undefined);
    };
    api.current.context = () => {
      const own = tipEl?.closest("[data-guide-page]")?.getAttribute("data-guide-page");
      const sec = sectionEl?.closest("[data-guide-page]")?.getAttribute("data-guide-page");
      const pg = document.querySelector("[data-guide-page]")?.getAttribute("data-guide-page");
      return own || sec || pg || undefined;
    };
    api.current.bottom = () => bottomGap();

    /** Touch screens: the section crossing the reading line. */
    function readingSection() {
      const line = vh * 0.45;
      let found: Element | null = null;
      document.querySelectorAll("[data-guide-say]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.top <= line && b.bottom >= line) found = el;
      });
      return found as Element | null;
    }

    /** Should he be on screen? Not while the hero chat (with its own agent) is in view. */
    function wanted() {
      const homeChat = document.querySelector("[data-agent-home]");
      if (homeChat) return homeChat.getBoundingClientRect().bottom < 40;
      return window.scrollY > vh * 0.35 || (mouse && pointerAt > 0);
    }

    function setMode(m: Mode) {
      const prev = mode;
      mode = m;
      modeT = clock;
      from = { ...pos };
      if (m === "enter" && prev === "off") {
        const rest = restSpot();
        from = reduce ? { ...rest, s: scaleFor() } : { x: rest.x, y: headerH() + HEAD_PX * 0.56 + 20, s: 0.56 };
        Object.assign(pos, from);
        vel.x = vel.y = 0;
        walking = false;
      }
    }

    // --- events
    const onScroll = () => {
      const y = window.scrollY;
      scrollV = Math.max(scrollV, Math.min(2400, Math.abs(y - lastScrollY) * 60));
      lastScrollY = y;
      lastScrollAt = clock;
    };
    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const moved = Math.hypot(e.clientX - px, e.clientY - py) > 6;
      px = e.clientX;
      py = e.clientY;
      pointerAt = clock;
      if (moved) pointerMovedAt = clock;
      pointerInside = true;
    };
    const onLeaveWin = (e: MouseEvent) => {
      if (!e.relatedTarget) pointerInside = false;
    };
    const onSay = (e: Event) => {
      const d = (e as CustomEvent<{ text: string; img?: string }>).detail;
      if (d?.text) speak(d.text, true, d.img);
    };

    // --- keeping out of the cursor's way: he and his bubble stay at least KEEP px from it
    const KEEP = 60;
    let bw = 260;
    let bh = 92;
    /** His box and the bubble's box, for feet at (x, y) facing `f`. */
    function boxes(x: number, y: number, s: number, f: number) {
      const head = HEAD_PX * s;
      const w = HALF_W * s;
      const agent = { l: x - w, r: x + w, t: y - head - 6, b: y };
      const left = f === 1 ? x - 30 : x - bw + 30;
      const bubbleBox = { l: left, r: left + bw, t: y - head - bh - 12, b: y - head - 4 };
      return { agent, bubbleBox };
    }
    const distTo = (b: { l: number; r: number; t: number; b: number }, x: number, y: number) =>
      Math.hypot(Math.max(b.l - x, 0, x - b.r), Math.max(b.t - y, 0, y - b.b));
    function tooClose(x: number, y: number) {
      // only his own body counts: the bubble is see-through for clicks, and the cursor must be able to reach "Ask me"
      const { agent } = boxes(pos.x, pos.y, pos.s, facing);
      return distTo(agent, x, y) < KEEP * 0.5;
    }
    /** Would he and his bubble keep their distance from the cursor standing at (x, y)? */
    function spotOk(x: number, y: number, cx: number, cy: number, s: number) {
      const { agent, bubbleBox } = boxes(x, y, s, x >= cx ? 1 : -1);
      return distTo(agent, cx, cy) >= KEEP * 0.85 && distTo(bubbleBox, cx, cy) >= KEEP * 0.85;
    }
    /** Where to stand near the cursor: below it if there is room, else beside it; never on it. */
    function spotNear(x: number, y: number, s: number) {
      const head = HEAD_PX * s;
      const minY = headerH() + head + bh + 24;
      const maxY = vh - 12;
      const right = x < vw - bw - 60;
      const cands = [
        // below: the bubble's top edge KEEP px under the cursor
        { x: right ? x + 40 : x - 40, y: y + KEEP + bh + head + 12 },
        // beside: bubble and agent fully to the right / left of the cursor
        { x: right ? x + KEEP + HALF_W * s + 4 : x - KEEP - HALF_W * s - 4, y: y + head + 40 },
        { x: right ? x + KEEP + HALF_W * s + 4 : x - KEEP - HALF_W * s - 4, y: y + head * 0.5 },
        // above: the agent's feet KEEP px over the cursor
        { x: right ? x + 40 : x - 40, y: y - KEEP },
      ];
      for (const c of cands) {
        const side = HALF_W * s + 4;
        const cx = clamp(c.x, side, vw - side);
        const cy = clamp(c.y, minY, maxY);
        const f = cx >= x ? 1 : -1;
        const { agent, bubbleBox } = boxes(cx, cy, s, f);
        if (distTo(agent, x, y) >= KEEP && distTo(bubbleBox, x, y) >= KEEP) return { x: cx, y: cy };
      }
      // nowhere near is free (tiny window): the resting corner
      return restSpot();
    }

    let detectAt = 0;
    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (document.visibilityState !== "visible") return;
      clock += dt * 1000;

      const want = wanted() || chatRef.current;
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
      const s0 = scaleFor();
      const rest = restSpot();
      const following = mouse && pointerInside && clock - pointerAt < 20000 && !chatRef.current;

      // --- what he looks at, and what he says
      if (clock - detectAt > 200 && mode === "on" && !chatRef.current) {
        detectAt = clock;
        if (following && px >= 0) {
          const el = overUs ? null : document.elementFromPoint(px, py);
          if (el) {
            tipEl = el.closest("[data-guide-tip]");
            sectionEl = el.closest("[data-guide-say]") ?? sectionEl;
            const tip = tipAt(el);
            // speak when the cursor has rested ~0.6 s on something new (or after a while on the same thing)
            if (tip && tip.text && clock - pointerMovedAt > 600 && clock - lastTipAt > 2500 && (tip.key !== lastKey || clock - lastKeyAt > 14000)) {
              lastKey = tip.key;
              lastKeyAt = clock;
              speak(tip.text, false, tip.img);
            }
          }
        } else {
          const sec = readingSection();
          if (sec !== sectionEl) {
            sectionEl = sec;
            tipEl = null;
            if (sec) speak(sectionTip(sec));
          } else if (!sayText && sec && clock - lastTipAt > 18000 && clock - lastScrollAt > 4000) speak(sectionTip(sec));
        }
      }

      // --- where he goes
      let moved = 0;
      if (mode === "enter") {
        const d = reduce ? 400 : 1000;
        const u = clamp((clock - modeT) / d);
        const e = 1 - Math.pow(1 - u, 3);
        const nx = from.x + (rest.x - from.x) * e;
        const ny = from.y + (rest.y - from.y) * e;
        moved = Math.hypot(nx - pos.x, ny - pos.y);
        pos.x = nx;
        pos.y = ny;
        pos.s = from.s + (s0 - from.s) * e;
        opacity = reduce ? u : clamp(u * 4);
        target = { ...pos };
        if (u >= 1) setMode("on");
      } else if (mode === "leave") {
        const d = reduce ? 300 : 600;
        const u = clamp((clock - modeT) / d);
        opacity = 1 - u;
        if (!reduce) {
          const ny = from.y + (headerH() + HEAD_PX * 0.5 - from.y) * u * u;
          moved = Math.abs(ny - pos.y);
          pos.y = ny;
        }
        if (u >= 1) mode = "off";
      } else {
        opacity = chatRef.current && vw < 640 ? 0 : 1;
        // target: near the cursor (mouse), beside the chat window, or the resting corner
        if (chatRef.current) {
          target = { x: vw < 640 ? rest.x : 20 + 368 + 44, y: vh - bottomGap(), s: s0 };
        } else if (following && !hover && !overUs) {
          const t = spotNear(px, py, s0);
          // stay put while the cursor only wanders a little — but only if he and his bubble still keep their distance
          if (Math.hypot(t.x - target.x, t.y - target.y) > 90 || !spotOk(target.x, target.y, px, py, s0) || tooClose(px, py)) target = { ...t, s: s0 };
        } else if (!following) {
          target = { ...rest, s: s0 };
        }

        const dx = target.x - pos.x;
        const dy = target.y - pos.y;
        const dist = Math.hypot(dx, dy);
        if (!walking && dist > 8) walking = true;
        if (walking && dist < 3) walking = false;
        // speed: a stroll, a run when far away; slows down on arrival
        const maxV = reduce ? 130 : dist > 420 ? 430 : 185;
        const wantV = walking ? Math.min(maxV, dist * 3.2) : 0;
        const ux = dist > 0.01 ? dx / dist : 0;
        const uy = dist > 0.01 ? dy / dist : 0;
        const k = 1 - Math.exp(-dt * 7);
        vel.x += (ux * wantV - vel.x) * k;
        vel.y += (uy * wantV - vel.y) * k;
        if (!walking) {
          vel.x *= Math.exp(-dt * 14);
          vel.y *= Math.exp(-dt * 14);
        }
        pos.x += vel.x * dt;
        pos.y += vel.y * dt;
        pos.s = approach(pos.s, s0, 8, dt);
        moved = Math.hypot(vel.x, vel.y) * dt;

        // a pending line waits until he has stopped and the page is still
        if (pendingText && !walking && clock - lastScrollAt > 450) {
          const t = pendingText;
          pendingText = "";
          if (clock - pendingAt < 7000) speak(t, true, pendingImg);
        }
      }

      // --- gait
      const speed = moved / Math.max(dt, 1e-3);
      scrollV = approach(scrollV, 0, 4, dt);
      const jog = reduce || mouse ? 0 : clamp(scrollV / 1100) * 0.8; // touch: jog in place while the page scrolls
      const walkAmt = clamp(speed / 90);
      const gait = Math.max(walkAmt * (1 + 0.3 * clamp((speed - 190) / 200)), jog);
      // one step per step length, so the feet don't slide; capped so a run doesn't turn into a blur
      const steps = Math.min(4.4, speed / (STEP_PX * pos.s * Math.max(0.55, gait))) + jog * 3.2;
      if (gait > 0.03) phase += dt * Math.PI * steps;
      amp = approach(amp, gait, 9, dt);

      // facing: follows the walk, with hysteresis so he never flickers
      if (clock > faceHoldUntil) {
        if (vel.x > 30 && facing !== 1) {
          facing = 1;
          faceHoldUntil = clock + 350;
        } else if (vel.x < -30 && facing !== -1) {
          facing = -1;
          faceHoldUntil = clock + 350;
        }
      }

      // --- speech bubble and pose
      const speaking = Boolean(sayText) && (clock < sayUntil || hover) && mode === "on" && !chatRef.current && (!walking || !mouse);
      say = approach(say, speaking ? 1 : 0, speaking ? 9 : 10, dt);
      if (!speaking && say < 0.02 && sayText && clock > sayUntil) sayText = "";
      if (chatRef.current && !walking) facing = -1;
      else if (speaking && !walking && mouse && px >= 0 && clock > faceHoldUntil) facing = pos.x >= px ? 1 : -1;
      const standing = !walking && mode === "on";
      const turn = speed > 25 && mode !== "on" ? 0 : speed > 25 ? yawFor(vel.x, vel.y) : chatRef.current ? -0.55 : mouse && px >= 0 && following ? clamp((px - pos.x) / 500, -0.4, 0.4) : 0.18;
      yaw = approach(yaw, turn, 5.5, dt);
      const busyHands = standing && speaking && clock - sayStart < 4200;
      show = approach(show, busyHands && gesture === "show" ? 1 : chatRef.current && standing ? 0.6 : 0, 5, dt);
      offer = approach(offer, busyHands && gesture === "offer" ? 1 : 0, 4, dt);
      talk = approach(talk, speaking && clock - sayStart < sayText.length * 22 + 700 ? 1 : 0, 9, dt);
      smile = approach(smile, speaking || chatRef.current ? 1 : walking ? 0.7 : 0.85, 6, dt);
      const hy = pos.y - HEAD_PX * pos.s * 0.85;
      const seeX = following && px >= 0 ? clamp((px - pos.x) / 260, -1, 1) : chatRef.current ? -0.9 : 0;
      const seeY = following && px >= 0 ? clamp((hy - py) / 260, -1, 1) : 0;
      lookX = approach(lookX, clamp(seeX * (walking ? 0.5 : 1) - yaw * 0.55, -1, 1), 6, dt);
      lookY = approach(lookY, seeY * (walking ? 0.5 : 1), 6, dt);
      if (clock > nextBlink) {
        blinkUntil = clock + BLINK_MS;
        nextBlink = clock + 2200 + Math.random() * 3000;
      }

      render();
    }

    let tabState = -2;
    let fade = 1;
    function render() {
      host!.style.opacity = opacity.toFixed(3);
      host!.style.transform = `translate(${(pos.x - BASE_W * ANCHOR_X).toFixed(1)}px, ${(pos.y - BASE_H * ANCHOR_Y).toFixed(1)}px) scale(${pos.s.toFixed(3)})`;
      view.draw(
        { t: clock / 1000, yaw, phase, walk: amp, lookX, lookY, smile, talk, blink: blinkAt(clock, blinkUntil), show, offer, think: 0, hop: 0 },
        amp < 0.05 && talk < 0.05,
      );

      const el = bub!;
      const txt = bubbleText.current;
      const tabs = say > 0.5 ? 0 : -1;
      if (tabs !== tabState) {
        tabState = tabs;
        el.querySelectorAll("button").forEach((b) => (b.tabIndex = tabs));
      }
      if (say < 0.02) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        return;
      }
      if (txt && !reduce) {
        const shown = Math.min(sayText.length, Math.floor((clock - sayStart) / 22));
        const part = sayText.slice(0, shown);
        if (txt.textContent !== part) txt.textContent = part;
      }
      bw = el.offsetWidth || bw;
      bh = el.offsetHeight || bh;
      const prefLeft = facing === 1 ? pos.x - 30 : pos.x - bw + 30;
      const left = clamp(prefLeft, 10, Math.max(10, vw - bw - 10));
      const top = Math.max(headerH() + 6, pos.y - HEAD_PX * pos.s - bh - 12);
      // the bubble never blocks a click: clicks go through it (only "Ask me" and × are buttons),
      // and it fades when the cursor is over it so you can see what is underneath
      const under = mouse && px >= left && px <= left + bw && py >= top && py <= top + bh && !hover;
      fade = approach(fade, under ? 0.45 : 1, 12, 1 / 60);
      el.style.opacity = (say * fade).toFixed(3);
      el.style.transform = `translate(${left.toFixed(1)}px, ${(top + 8 * (1 - say)).toFixed(1)}px) scale(${(0.92 + 0.08 * say).toFixed(3)})`;
      el.style.transformOrigin = `${(pos.x - left).toFixed(0)}px 100%`;
      if (tail.current) tail.current.style.left = `${clamp(pos.x - left, 18, bw - 18).toFixed(1)}px`;
    }

    const onEnter = () => {
      hover = true;
      overUs = true;
    };
    const onLeave = () => {
      hover = false;
      overUs = false;
      sayUntil = Math.max(sayUntil, clock + 1800);
    };
    const hot = Array.from(bub.querySelectorAll<HTMLElement>("[data-hot]"));
    hot.forEach((h) => {
      h.addEventListener("pointerenter", onEnter);
      h.addEventListener("pointerleave", onLeave);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("mouseout", onLeaveWin);
    window.addEventListener("kv:guide-say", onSay);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      hot.forEach((h) => {
        h.removeEventListener("pointerenter", onEnter);
        h.removeEventListener("pointerleave", onLeave);
      });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("mouseout", onLeaveWin);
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
    setChat(false);
    setHidden(true);
  };

  return (
    <>
      <span ref={live} aria-live="polite" className="sr-only" />
      <div
        ref={bubble}
        data-companion-bubble
        className="pointer-events-none fixed top-0 left-0 z-30 w-max max-w-[min(15rem,calc(100vw-1.5rem))] opacity-0 will-change-transform sm:max-w-[17.5rem]"
      >
        <div className="relative rounded-[1.05rem] bg-white py-2.5 ps-3.5 pe-8 text-start text-ink shadow-[0_16px_38px_-14px_rgb(11_42_54/0.55)] ring-1 ring-ink/[0.07]">
          <span className="relative block text-[0.8125rem] leading-snug font-[520] sm:text-[0.875rem]">
            <span ref={sizer} aria-hidden="true" className="invisible block" />
            <span ref={bubbleText} aria-hidden="true" className="absolute inset-0" />
          </span>
          <button
            type="button"
            data-hot
            onClick={openChat}
            tabIndex={-1}
            className="pointer-events-auto mt-1.5 -ms-1.5 inline-flex h-7 items-center gap-1 rounded-full px-1.5 text-[0.75rem] font-[600] text-tide transition-colors hover:bg-tide/10"
          >
            {askLabel}
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" className="rtl:rotate-180">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            data-hot
            onClick={dismiss}
            aria-label={hide}
            title={hide}
            tabIndex={-1}
            className="pointer-events-auto absolute top-1.5 end-1.5 grid h-6 w-6 place-items-center rounded-full text-muted transition-colors hover:bg-stone-100 hover:text-ink"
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
        data-companion
        type="button"
        aria-label={`${label} — ${askLabel}`}
        aria-expanded={chat}
        onClick={() => (chat ? closeChatFn() : openChat())}
        // with a mouse, clicks go through him to the page (he never blocks a button); on touch screens tap him to chat
        className="fixed top-0 left-0 z-30 cursor-pointer opacity-0 [visibility:hidden] focus-visible:outline-offset-[-10px] [@media(hover:hover)_and_(pointer:fine)]:pointer-events-none"
        style={{ width: BASE_W, height: BASE_H, transformOrigin: `${ANCHOR_X * 100}% ${ANCHOR_Y * 100}%` }}
      >
        <AgentFigure canvas={canvas} still={still} />
      </button>
      <MiniChat open={chat} onClose={closeChatFn} areas={areas} hello={hello} closeLabel={closeChat} page={page} bottom={chatBottom} />
    </>
  );
}

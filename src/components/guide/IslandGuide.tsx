"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { islandMap, project } from "@/content/geo/islands";
import type { GuideItem } from "@/content/guide";
import { categoryColor, guideCategories, type GuideCategory } from "@/content/guide/places";
import type { GuideText } from "@/content/guide/types";
import { cn } from "@/lib/cn";
import { agentSay } from "./events";

type UI = Pick<GuideText, "all" | "categories" | "labels">;
export interface GuideArea {
  name: string;
  slug: string;
  coords: [number, number];
  count: number;
}

/** The part of the drawn map shown: Samui and the islands south of it. Koh Phangan and Ang Thong lie outside it: they get buttons under the map. */
const VIEW = { y: 470, h: 1143 };
/** Where each area's name goes next to its house marker, so the crowded north stays readable. */
const AREA_LABEL: Record<string, "left" | "right" | "below" | "above"> = {
  Maenam: "below",
  Bangrak: "below",
  "Plai Laem": "right",
  Bophut: "below",
  Chaweng: "left",
  Lamai: "left",
  "Thong Krut": "right",
};
const fill = (s: string, n: number) => s.replace("{n}", String(n));


/**
 * Interactive island guide: a map drawn by the site itself (no third-party requests) with the places
 * worth knowing, category chips, and a card explaining the chosen place: what it is, why people love it,
 * good to know, and approximate drive times from the areas of our offers. Choosing a place also makes the
 * walking agent say a line about it.
 */
export function IslandGuide({
  items,
  ui,
  areas,
  locationsHref,
  initial = "big-buddha",
}: {
  items: GuideItem[];
  ui: UI;
  areas: GuideArea[];
  locationsHref: string;
  initial?: string;
}) {
  const [cat, setCat] = useState<GuideCategory | "all">("all");
  const [sel, setSel] = useState(initial);
  const root = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  // map units per screen pixel: labels and pins keep a readable size on phones and desktops alike
  const [unit, setUnit] = useState(1.45);
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setUnit(islandMap.width / w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const px = (n: number) => n * unit;
  const card = useRef<HTMLElement>(null);
  const uid = useId().replace(/:/g, "");
  const list = cat === "all" ? items : items.filter((i) => i.cat === cat);
  const current = items.find((i) => i.id === sel) ?? list[0];
  const idx = Math.max(0, list.findIndex((i) => i.id === current.id));

  const say = (item: GuideItem) => agentSay(item.say, item.photo?.src);

  function choose(id: string, opts: { reveal?: boolean } = {}) {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    setSel(id);
    say(item);
    if (opts.reveal && card.current) {
      const r = card.current.getBoundingClientRect();
      if (r.top > window.innerHeight - 160) card.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function step(d: 1 | -1) {
    const next = list[(idx + d + list.length) % list.length];
    if (next) choose(next.id);
  }

  function pickCategory(c: GuideCategory | "all") {
    setCat(c);
    const inCat = c === "all" ? items : items.filter((i) => i.cat === c);
    if (inCat.length && !inCat.some((i) => i.id === sel)) choose(inCat[0].id);
  }

  // Requests from elsewhere on the page ("Friday — Fisherman's Village" in the lifestyle section)
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      const item = items.find((i) => i.id === id);
      if (!item) return;
      setCat("all");
      setSel(item.id);
      say(item);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    window.addEventListener("kv:guide-open", onOpen);
    return () => window.removeEventListener("kv:guide-open", onOpen);
  }, [items]);

  const counts = Object.fromEntries(guideCategories.map((c) => [c, items.filter((i) => i.cat === c).length]));

  return (
    <div ref={root} className="scroll-mt-24">
      {/* categories */}
      <div role="toolbar" aria-label={ui.labels.mapLabel} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {(["all", ...guideCategories] as const).map((c) => {
          const on = cat === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => pickCategory(c)}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[0.875rem] font-[540] ring-1 transition-colors",
                on ? "bg-ink text-white ring-ink" : "bg-paper text-ink ring-stone-300 hover:ring-ink/40",
              )}
            >
              {c !== "all" && <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: categoryColor[c] }} />}
              {c === "all" ? ui.all : ui.categories[c]}
              <span className={cn("text-[0.75rem] tabular-nums", on ? "text-white/60" : "text-muted")}>{c === "all" ? items.length : counts[c]}</span>
            </button>
          );
        })}
      </div>

      {/* places of the category, as text — the map's twin for keyboards and screen readers */}
      <ul className="-mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {list.map((i) => (
          <li key={i.id} className="shrink-0">
            <button
              type="button"
              onClick={() => choose(i.id, { reveal: true })}
              data-guide-tip={i.say}
                  data-guide-img={i.photo?.src}
              aria-current={i.id === current.id ? "true" : undefined}
              className={cn(
                "h-8 rounded-full px-3 text-[0.8125rem] transition-colors",
                i.id === current.id ? "bg-tide text-white" : "text-muted hover:bg-stone-200 hover:text-ink",
              )}
            >
              {i.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* map */}
        <div className="overflow-hidden rounded-[var(--radius-tile)] bg-[#c7e3e9] ring-1 ring-ink/[0.06] lg:col-span-7">
          <svg ref={svgRef} viewBox={`0 ${VIEW.y} ${islandMap.width} ${VIEW.h}`} role="group" aria-label={ui.labels.mapLabel} className="block h-auto w-full select-none">
            <defs>
              <filter id={`sh-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0b3240" floodOpacity="0.25" />
              </filter>
            </defs>
            {Array.from({ length: 8 }).map((_, i) => (
              <path
                key={i}
                d={`M-20 ${VIEW.y + 70 + i * 150} C 250 ${VIEW.y + 40 + i * 150}, 520 ${VIEW.y + 105 + i * 150}, 1020 ${VIEW.y + 65 + i * 150}`}
                fill="none"
                stroke="#fff"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            ))}
            {islandMap.islands.map((isl, i) => (
              <path key={i} d={isl.d} fill={isl.name === "Koh Samui" ? "#f6f5f1" : "#ebe9e1"} stroke="#0f5f70" strokeOpacity="0.25" strokeWidth="3" />
            ))}

            {/* areas of our offers: small house markers */}
            {areas.map((a) => {
              const p = project(a.coords[0], a.coords[1]);
              const side = AREA_LABEL[a.name] ?? (p.x < 560 ? "right" : "left");
              const h = px(6.5);
              const fs = px(11);
              const gap = px(9);
              const lx = side === "right" ? p.x + gap : side === "left" ? p.x - gap : p.x;
              const ly = side === "below" ? p.y + h + fs * 1.05 : side === "above" ? p.y - h - fs * 0.45 : p.y + fs * 0.36;
              return (
                <g key={a.slug} aria-hidden="true" opacity={0.75}>
                  <path d={`M${p.x - h} ${p.y + h * 0.8} V${p.y - h * 0.15} L${p.x} ${p.y - h} L${p.x + h} ${p.y - h * 0.15} V${p.y + h * 0.8} Z`} fill="#0f2a33" />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"}
                    fontSize={fs}
                    fontWeight="600"
                    fill="#0f2a33"
                    fillOpacity="0.6"
                    stroke="#f6f5f1"
                    strokeWidth={px(3)}
                    paintOrder="stroke"
                  >
                    {a.name}
                  </text>
                </g>
              );
            })}

            {/* places */}
            {items.filter((i) => !i.offMap).map((i) => {
              const on = i.id === current.id;
              const dim = cat !== "all" && i.cat !== cat;
              const { x, y } = project(i.pin[0], i.pin[1]);
              const color = categoryColor[i.cat];
              const r = px(on ? 10 : 7);
              return (
                <g
                  key={i.id}
                  role="button"
                  tabIndex={0}
                  aria-label={i.name}
                  aria-pressed={on}
                  data-guide-tip={i.say}
                  data-guide-img={i.photo?.src}
                  onClick={() => choose(i.id, { reveal: true })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      choose(i.id);
                    }
                  }}
                  className="cursor-pointer outline-none [&:focus-visible_.pin-focus]:opacity-100"
                  opacity={dim ? 0.28 : 1}
                  style={{ transition: "opacity .3s" }}
                >
                  <circle cx={x} cy={y} r={px(17)} fill="transparent" />
                  <circle className="pin-focus" cx={x} cy={y} r={r + px(4)} fill="none" stroke="#2aa6b4" strokeWidth={px(2)} opacity="0" />
                  {on && <circle cx={x} cy={y} r={r + px(6)} fill={color} fillOpacity="0.22" className="motion-safe:animate-[ping_2.4s_ease-out_infinite] [transform-box:fill-box] [transform-origin:center]" />}
                  <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={px(on ? 3 : 2.2)} filter={`url(#sh-${uid})`} />
                </g>
              );
            })}
            {!current.offMap && (() => {
              const { x, y } = project(current.pin[0], current.pin[1]);
              const fs = px(13);
              const w = Math.min(islandMap.width - px(16), current.name.length * fs * 0.56 + px(22));
              const h = px(28);
              const below = y - px(18) - h < VIEW.y + px(6);
              const top = below ? y + px(16) : y - px(16) - h;
              const left = Math.max(px(8), Math.min(islandMap.width - w - px(8), x - w / 2));
              return (
                <g aria-hidden="true" pointerEvents="none" filter={`url(#sh-${uid})`}>
                  <rect x={left} y={top} width={w} height={h} rx={h / 2} fill="#0f2a33" />
                  <path
                    d={below ? `M${x - px(5)} ${top + 1} L${x} ${top - px(5)} L${x + px(5)} ${top + 1} Z` : `M${x - px(5)} ${top + h - 1} L${x} ${top + h + px(5)} L${x + px(5)} ${top + h - 1} Z`}
                    fill="#0f2a33"
                  />
                  <text x={left + w / 2} y={top + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill="#fff">
                    {current.name}
                  </text>
                </g>
              );
            })()}
            <text x={islandMap.width - 16} y={VIEW.y + VIEW.h - 16} textAnchor="end" fontSize={px(9)} fill="#0f2a33" fillOpacity="0.45">
              © OpenStreetMap
            </text>
          </svg>
          <div className="flex flex-wrap gap-2 border-t border-white/50 px-3 py-3 sm:px-4">
            {items
              .filter((i) => i.offMap)
              .map((i) => {
                const on = i.id === current.id;
                return (
                  <button
                    key={i.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(i.id, { reveal: true })}
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[0.8125rem] font-[560] transition-colors",
                      on ? "bg-ink text-white" : "bg-white/70 text-ink hover:bg-white",
                    )}
                  >
                    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" className={i.offMap === "west" ? "-rotate-90 rtl:rotate-90" : ""}>
                      <path d="M8 2l6 10H2z" fill={categoryColor[i.cat]} />
                    </svg>
                    {i.offMap === "west" ? ui.labels.offMapWest : ui.labels.offMapNorth}
                  </button>
                );
              })}
          </div>
        </div>

        {/* the chosen place */}
        <article
          ref={card}
          data-guide-page={`Przewodnik po wyspie: ${current.name}`}
          aria-live="polite"
          className="rounded-[var(--radius-tile)] bg-paper p-6 ring-1 ring-ink/[0.06] sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
        >
          {current.photo && (
            <figure className="-mx-6 -mt-6 mb-6 sm:-mx-8 sm:-mt-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-[var(--radius-tile)] bg-stone-100">
                <Image
                  key={current.id}
                  src={current.photo.src}
                  alt={current.name}
                  fill
                  sizes="(min-width:1024px) 34vw, 100vw"
                  placeholder="blur"
                  blurDataURL={current.photo.blurDataURL}
                  className="object-cover"
                />
              </div>
              <figcaption className="px-6 pt-2 text-[0.6875rem] text-muted sm:px-8">
                {ui.labels.photo}{" "}
                <a href={current.photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
                  {current.photo.author}
                </a>
                ,{" "}
                <a href={current.photo.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline-offset-2 hover:underline">
                  {current.photo.license}
                </a>
                , Wikimedia Commons
              </figcaption>
            </figure>
          )}
          <p className="flex items-center gap-2 text-[0.8125rem] font-[560] text-muted">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: categoryColor[current.cat] }} />
            {ui.categories[current.cat]}
          </p>
          <h3 className="type-heading mt-2 text-[clamp(1.6rem,1.3rem+1vw,2.1rem)] leading-tight">{current.name}</h3>

          <dl className="mt-5 space-y-4 text-[1rem] leading-relaxed">
            <div>
              <dt className="text-[0.8125rem] font-[600] text-tide">{ui.labels.what}</dt>
              <dd className="mt-1 text-ink/85">{current.what}</dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] font-[600] text-tide">{ui.labels.why}</dt>
              <dd className="mt-1 text-ink/85">{current.why}</dd>
            </div>
            {(current.tip || current.reach) && (
              <div className="rounded-[1rem] bg-stone-100 px-4 py-3">
                <dt className="text-[0.8125rem] font-[600] text-sand-700">{ui.labels.tip}</dt>
                {current.reach && <dd className="mt-1 text-[0.9375rem] text-ink/80">{current.reach}</dd>}
                {current.tip && <dd className="mt-1 text-[0.9375rem] text-ink/80">{current.tip}</dd>}
              </div>
            )}
          </dl>

          {current.near.length > 0 && (
            <div className="mt-6">
              <p className="text-[0.8125rem] font-[600] text-muted">{ui.labels.fromAreas}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {current.near.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`${locationsHref}#${n.slug}`}
                      className="inline-flex h-9 items-center gap-2 rounded-full bg-stone-100 px-3.5 text-[0.8125rem] font-[540] text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                      {n.area}
                      <span className="tabular-nums text-muted [a:hover_&]:text-white/70">{fill(ui.labels.minutes, n.min)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {current.airportMin !== undefined && (
                <p className="mt-3 text-[0.875rem] text-muted">
                  {ui.labels.fromAirport}: <span className="tabular-nums text-ink">{fill(ui.labels.minutes, current.airportMin)}</span>
                </p>
              )}
              <p className="mt-3 text-[0.75rem] text-muted/80">{ui.labels.approxNote}</p>
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-stone-200 pt-5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={ui.labels.prev}
              className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-stone-300 transition-colors hover:bg-ink hover:text-white hover:ring-ink"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="rtl:rotate-180">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="text-[0.8125rem] tabular-nums text-muted">
              {idx + 1} / {list.length}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={ui.labels.next}
              className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-stone-300 transition-colors hover:bg-ink hover:text-white hover:ring-ink"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="rtl:rotate-180">
                <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

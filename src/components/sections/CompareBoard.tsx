"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LocationBar } from "@/components/projects/ProjectListing";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { VisualTag } from "@/components/ui/VisualTag";
import { projectHref } from "@/i18n/config";
import { useLang, useT } from "@/i18n/LangProvider";
import { cn } from "@/lib/cn";
import { themeStyle } from "@/lib/theme";
import type { ProjectTheme } from "@/types/project";

export interface CompareColumn {
  slug: string;
  name: string;
  kindLabel: string;
  area: string;
  theme: ProjectTheme;
  price: string;
  pln: string;
  /** Lowest price in THB; undefined = price on request. */
  priceThb?: number;
  image: { src: string; blurDataURL: string; alt: string };
  values: string[];
}

const MAX = 3;
const STORE = "tidehouse-compare";

/**
 * "Which one is right for you" in two modes:
 *  - all: every project as a colour card, scrolling sideways, narrowed by area;
 *  - pick: choose 2–3 projects from a strip of thumbnails and see them side by side with photos.
 */
export function CompareBoard({ columns, rows, areas }: { columns: CompareColumn[]; rows: string[]; areas: { area: string; count: number }[] }) {
  const t = useT();
  const [mode, setMode] = useState<"all" | "pick">("all");
  const [area, setArea] = useState(areas[0]?.area ?? "all");
  const [picked, setPicked] = useState<string[]>([]);

  // remember the choice for this visitor (light convenience only)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "[]");
      if (Array.isArray(saved)) setPicked(saved.filter((s) => columns.some((c) => c.slug === s)).slice(0, MAX));
      if (new URLSearchParams(window.location.search).has("porownaj")) setMode("pick");
    } catch {
      /* storage unavailable */
    }
  }, [columns]);
  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify(picked));
    } catch {
      /* storage unavailable */
    }
  }, [picked]);

  const toggle = (slug: string) =>
    setPicked((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : cur.length >= MAX ? cur : [...cur, slug]));

  return (
    <div>
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1 rounded-full bg-paper p-1 shadow-[0_1px_0_rgb(0_0_0/0.04)]" role="group" aria-label={t.compare.modeLabel}>
          {(["all", "pick"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-[540] transition-colors",
                mode === m ? "bg-ink text-white" : "text-ink/75 hover:text-ink",
              )}
            >
              {m === "pick" && <Icon name="plus" size={16} />}
              {m === "all" ? t.compare.modeAll : t.compare.modePick}
              {m === "pick" && picked.length > 0 && (
                <span className={cn("rounded-full px-2 text-[0.75rem] tabular", mode === m ? "bg-white/20" : "bg-ink/10")}>{picked.length}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {mode === "all" ? (
        <AllColumns columns={columns} rows={rows} areas={areas} area={area} setArea={setArea} />
      ) : (
        <PickCompare columns={columns} rows={rows} areas={areas} area={area} setArea={setArea} picked={picked} toggle={toggle} clear={() => setPicked([])} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* All projects, side-scrolling colour cards                          */
/* ------------------------------------------------------------------ */

function AllColumns({
  columns,
  rows,
  areas,
  area,
  setArea,
}: {
  columns: CompareColumn[];
  rows: string[];
  areas: { area: string; count: number }[];
  area: string;
  setArea: (a: string) => void;
}) {
  const lang = useLang();
  const t = useT();
  const list = area === "all" ? columns : columns.filter((c) => c.area === area);
  return (
    <>
      <div className="mt-6 flex justify-center">
        <LocationBar areas={areas} total={columns.length} value={area} onChange={setArea} />
      </div>
      <div
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,2.5rem)] mt-8 snap-x snap-mandatory overflow-x-auto scroll-px-[clamp(1.25rem,4vw,2.5rem)] px-[clamp(1.25rem,4vw,2.5rem)]"
        role="region"
        aria-label={t.compare.region}
        tabIndex={0}
      >
        <div className="mx-auto grid w-max grid-flow-col auto-cols-[78vw] gap-4 sm:auto-cols-[19rem] lg:gap-5">
          {list.map((p) => (
            <article
              key={p.slug}
              style={themeStyle(p)}
              className="flex snap-start flex-col overflow-hidden rounded-[var(--radius-tile)] bg-[var(--p-bg)] text-center text-[var(--p-deep)]"
            >
              <div className="px-5 pt-8 pb-6">
                <span aria-hidden="true" className="mx-auto block h-7 w-7 rounded-full bg-[var(--p-accent)] ring-4 ring-white/70" />
                <h3 className="type-heading mt-4 flex min-h-[3.4rem] items-center justify-center text-[1.375rem]">
                  <Link href={projectHref(lang, p.slug)} className="hover:underline hover:underline-offset-4">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-1 text-sm opacity-85">{p.kindLabel}</p>
                <p className="mt-4 tabular">
                  <span className="block text-[1.25rem] font-[600] tracking-[-0.02em]">{p.price}</span>
                  {p.pln && <span className="text-[0.8125rem] opacity-85">{p.pln}</span>}
                </p>
                <div className="mt-5 flex justify-center">
                  <ButtonLink href={projectHref(lang, p.slug)} variant="theme" size="sm">
                    {t.cta.learnMore}
                  </ButtonLink>
                </div>
              </div>
              {/* the comparison rows sit on a lighter panel inside the project's colour card */}
              <dl className="mx-2.5 mb-2.5 flex-1 rounded-[calc(var(--radius-tile)-0.5rem)] bg-white/55 px-4">
                {rows.map((label, i) => (
                  <div key={label} className="border-b border-[color-mix(in_oklab,var(--p-deep)_14%,transparent)] py-3.5 last:border-0">
                    <dt className="text-[0.75rem] font-[560] opacity-70">{label}</dt>
                    <dd className="mt-1 min-h-[2.75rem] text-[0.9375rem] leading-snug text-ink">{p.values[i]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Pick 2–3 and compare with photos                                    */
/* ------------------------------------------------------------------ */

function PickCompare({
  columns,
  rows,
  areas,
  area,
  setArea,
  picked,
  toggle,
  clear,
}: {
  columns: CompareColumn[];
  rows: string[];
  areas: { area: string; count: number }[];
  area: string;
  setArea: (a: string) => void;
  picked: string[];
  toggle: (slug: string) => void;
  clear: () => void;
}) {
  const lang = useLang();
  const t = useT();
  const list = area === "all" ? columns : columns.filter((c) => c.area === area);
  const chosen = picked.map((s) => columns.find((c) => c.slug === s)!).filter(Boolean);
  const full = picked.length >= MAX;
  const cheapest = useMemo(() => {
    const priced = chosen.filter((c) => c.priceThb !== undefined);
    if (priced.length < 2) return undefined;
    return priced.reduce((a, b) => (b.priceThb! < a.priceThb! ? b : a)).slug;
  }, [chosen]);
  const n = Math.max(chosen.length, 1);

  return (
    <div className="mt-6">
      <div className="flex justify-center">
        <LocationBar areas={areas} total={columns.length} value={area} onChange={setArea} />
      </div>

      {/* picker strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.9375rem] text-muted" aria-live="polite">
          {full ? t.compare.maxReached : t.compare.pickHint}
        </p>
        <div className="flex items-center gap-3">
          <span className="text-[0.875rem] font-[560] tabular">{t.compare.picked(picked.length, MAX)}</span>
          {picked.length > 0 && (
            <button type="button" onClick={clear} className="text-[0.875rem] font-[540] text-ocean underline-offset-4 hover:underline">
              {t.compare.clear}
            </button>
          )}
        </div>
      </div>
      <div
        className="no-scrollbar -mx-[clamp(1.25rem,4vw,2.5rem)] mt-3 snap-x overflow-x-auto scroll-px-[clamp(1.25rem,4vw,2.5rem)] px-[clamp(1.25rem,4vw,2.5rem)] pb-2"
        role="region"
        aria-label={t.compare.pickRegion}
        tabIndex={0}
      >
        <ul className="flex w-max gap-3">
          {list.map((c) => {
            const on = picked.includes(c.slug);
            const disabled = !on && full;
            return (
              <li key={c.slug} className="snap-start">
                <button
                  type="button"
                  onClick={() => toggle(c.slug)}
                  aria-pressed={on}
                  disabled={disabled}
                  aria-label={on ? t.compare.remove(c.name) : t.compare.add(c.name)}
                  style={themeStyle(c)}
                  className={cn(
                    "group relative flex w-[11.5rem] flex-col overflow-hidden rounded-2xl bg-paper text-start ring-2 transition-[box-shadow,opacity,transform] duration-200",
                    on ? "ring-[var(--p-accent)] shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)]" : "ring-transparent hover:-translate-y-0.5",
                    disabled && "cursor-not-allowed opacity-45 hover:translate-y-0",
                  )}
                >
                  <span className="relative block aspect-[4/3] w-full overflow-hidden">
                    <Image src={c.image.src} alt="" fill sizes="184px" placeholder="blur" blurDataURL={c.image.blurDataURL} className="object-cover" />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute end-2 top-2 flex h-8 w-8 items-center justify-center rounded-full text-[0.875rem] font-[640] transition-colors",
                        on ? "bg-[var(--p-accent)] text-white" : "bg-white/90 text-ink",
                      )}
                    >
                      {on ? picked.indexOf(c.slug) + 1 : <Icon name="plus" size={16} />}
                    </span>
                  </span>
                  <span className="flex flex-col gap-0.5 px-3 pt-2.5 pb-3">
                    <span className="truncate text-[0.9375rem] font-[600]">{c.name}</span>
                    <span className="truncate text-[0.8125rem] text-muted">
                      {c.area} · {c.price}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* side-by-side table */}
      {chosen.length < 2 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-[var(--radius-tile)] border-2 border-dashed border-stone-300 px-6 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ocean">
            <Icon name="plus" size={22} />
          </span>
          <p className="max-w-sm text-[0.9375rem] text-muted">{chosen.length === 1 ? t.compare.needOneMore(chosen[0].name) : t.compare.empty}</p>
        </div>
      ) : (
        <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,2.5rem)] mt-8 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)]" role="region" aria-label={t.compare.region} tabIndex={0}>
          <div
            className="mx-auto w-full min-w-[calc(var(--n)*10.5rem)] max-w-6xl lg:min-w-0"
            style={{ ["--n" as string]: n }}
          >
            {/* header: photo, name, price */}
            <div className="grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-3 lg:grid-cols-[11rem_repeat(var(--n),minmax(0,1fr))] lg:gap-4">
              <div className="hidden lg:block" />
              {chosen.map((c) => (
                <article key={c.slug} style={themeStyle(c)} className="relative flex flex-col overflow-hidden rounded-[var(--radius-tile)] bg-[var(--p-bg)] text-[var(--p-deep)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 30vw, 45vw" placeholder="blur" blurDataURL={c.image.blurDataURL} className="object-cover" />
                    <VisualTag className="bottom-3 left-3" />
                    <button
                      type="button"
                      onClick={() => toggle(c.slug)}
                      aria-label={t.compare.remove(c.name)}
                      className="absolute end-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur transition-colors hover:bg-white"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col px-4 pt-4 pb-5 sm:px-5">
                    {cheapest === c.slug && (
                      <span className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-[var(--p-accent)] px-2.5 py-0.5 text-[0.75rem] font-[600] text-white">
                        <Icon name="check" size={13} />
                        {t.compare.cheapest}
                      </span>
                    )}
                    <p className="text-[0.75rem] font-[560] opacity-75">
                      {c.kindLabel}, {c.area}
                    </p>
                    <h3 className="type-heading mt-1 text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] leading-tight">
                      <Link href={projectHref(lang, c.slug)} className="hover:underline hover:underline-offset-4">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="mt-3 tabular">
                      <span className="block text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-[620] tracking-[-0.02em]">{c.price}</span>
                      {c.pln && <span className="text-[0.8125rem] opacity-85">{c.pln}</span>}
                    </p>
                    <div className="mt-auto pt-4">
                      <ButtonLink href={projectHref(lang, c.slug)} variant="theme" size="sm" className="w-full justify-center px-3 text-[0.8125rem] sm:w-auto sm:px-4 sm:text-[0.875rem]">
                        {t.cta.learnMore}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* rows: label on the left on desktop, above the values on small screens */}
            <dl className="mt-4 overflow-hidden rounded-[var(--radius-tile)] bg-paper">
              {rows.map((label, i) => (
                <div
                  key={label}
                  className="grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-x-3 border-b border-stone-200 px-4 py-3.5 last:border-0 even:bg-stone-50/70 lg:grid-cols-[11rem_repeat(var(--n),minmax(0,1fr))] lg:gap-x-4 lg:px-5"
                >
                  <dt className="col-span-full mb-1.5 text-[0.75rem] font-[600] text-muted lg:col-span-1 lg:mb-0 lg:pt-0.5 lg:text-[0.8125rem]">{label}</dt>
                  {chosen.map((c) => (
                    <dd key={c.slug} className="text-[0.875rem] leading-snug text-ink sm:text-[0.9375rem]">
                      {c.values[i]}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

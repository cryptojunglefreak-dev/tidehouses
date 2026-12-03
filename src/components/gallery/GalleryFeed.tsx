"use client";

import Image from "next/image";
import { useState } from "react";
import { useT } from "@/i18n/LangProvider";
import type { GalleryItem } from "@/lib/images";
import { cn } from "@/lib/cn";
import { isPreview } from "@/lib/preview";
import { prefillEnquiry } from "../forms/prefill";
import { Icon } from "../ui/Icon";
import { VisualTag } from "../ui/VisualTag";
import { Lightbox } from "./Lightbox";

const FIRST = 5;

/**
 * Phone gallery as a vertical feed of posts, in the spirit of Instagram: one photo per screen width,
 * the next ones further down. Each post has the project as its "account", the photo (tap to open
 * the lightbox), a caption with the photo number, and two quiet actions: share and ask about the offer.
 * No likes or counters — nothing invented.
 */
export function GalleryFeed({ items, projectName, projectSlug, location, className }: {
  items: GalleryItem[];
  projectName: string;
  projectSlug: string;
  location: string;
  className?: string;
}) {
  const d = useT();
  const t = d.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [shown, setShown] = useState(Math.min(FIRST, items.length));
  const [copied, setCopied] = useState<number | null>(null);

  async function share(i: number) {
    const url = `${window.location.href.split("#")[0]}#galeria`;
    const title = `${projectName} — ${items[i].caption}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled — fall back to copying */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(i);
      window.setTimeout(() => setCopied((c) => (c === i ? null : c)), 2200);
    } catch {
      window.prompt(d.cta.copyLink, url);
    }
  }

  return (
    <div className={cn("mx-auto flex w-full max-w-[34rem] flex-col gap-7 px-3", className)}>
      {items.slice(0, shown).map((item, i) => {
        const plan = item.key.includes("/plan-");
        return (
          <article key={item.key} className="overflow-hidden rounded-[1.35rem] bg-white/[0.06] ring-1 ring-white/10">
            {/* the "account" row */}
            <header className="flex items-center gap-3 px-3.5 py-3">
              <span className="rounded-full bg-[conic-gradient(from_200deg,#2aa6b4,#f6d7a4,#127083,#2aa6b4)] p-[2px]">
                <span className="block rounded-full bg-ocean p-[2px]">
                  <Image src="/brand/tidehouses-mark.svg" alt="" width={30} height={30} className="block h-[30px] w-[30px] rounded-full" />
                </span>
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[0.9375rem] font-[620]">{projectName}</span>
                <span className="block truncate text-[0.75rem] text-white/60">{location}</span>
              </span>
              <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[0.75rem] font-[560] text-white/80 tabular">
                {i + 1}/{items.length}
              </span>
            </header>

            {/* the photo */}
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={t.enlarge(item.caption)}
              className={cn("relative block aspect-square w-full overflow-hidden", plan ? "bg-white" : "bg-ocean")}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 34rem) 100vw, 34rem"
                placeholder="blur"
                blurDataURL={item.blurDataURL}
                className={plan ? "object-contain p-4" : "object-cover"}
                priority={i === 0}
              />
              {!plan && <VisualTag className="top-3 left-3" />}
            </button>

            {/* actions + caption */}
            <div className="px-3.5 pt-2.5 pb-4">
              <div className="-ms-2 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={t.enlarge(item.caption)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10"
                >
                  <Icon name="zoomIn" size={22} />
                </button>
                {!isPreview && (
                  <button
                    type="button"
                    onClick={() => share(i)}
                    aria-label={d.cta.share}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10"
                  >
                    <Icon name={copied === i ? "check" : "share"} size={21} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => prefillEnquiry({ intent: "info", project: projectSlug, message: `${projectName}: ${item.caption}` })}
                  className="ms-auto inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-[0.8125rem] font-[600] text-ocean transition-transform active:scale-[0.97]"
                >
                  <Icon name="mail" size={15} />
                  {d.cta.ask}
                </button>
              </div>
              <p className="mt-2 text-[0.9375rem] leading-snug">
                <span className="font-[620]">{projectName}</span> <span className="text-white/85">{item.caption}</span>
              </p>
              {copied === i && (
                <p className="mt-1 text-[0.75rem] text-white/60" role="status">
                  {d.cta.copied}
                </p>
              )}
            </div>
          </article>
        );
      })}

      {shown < items.length && (
        <button
          type="button"
          onClick={() => setShown(items.length)}
          className="mx-auto inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-6 text-[0.9375rem] font-[560] text-white transition-colors hover:bg-white/10"
        >
          {t.showMore(items.length - shown)}
          <Icon name="chevronDown" size={18} />
        </button>
      )}

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </div>
  );
}

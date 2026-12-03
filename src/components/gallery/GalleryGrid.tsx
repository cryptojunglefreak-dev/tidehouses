"use client";

import Image from "next/image";
import { useState } from "react";
import { useT } from "@/i18n/LangProvider";
import type { GalleryItem } from "@/lib/images";
import { cn } from "@/lib/cn";
import { Icon } from "../ui/Icon";
import { VisualTag } from "../ui/VisualTag";
import { Lightbox } from "./Lightbox";

const FIRST = 6;

/**
 * Larger screens: the offer's gallery as a social-profile grid — a profile row (our mark, the offer,
 * its area, the photo count) above square tiles, three to a row. Two rows to start; the rest on demand.
 * Hover shows the caption; a click opens the lightbox. Same look as the phone feed (GalleryFeed).
 */
export function GalleryGrid({ items, projectName, location, className }: {
  items: GalleryItem[];
  projectName: string;
  location: string;
  className?: string;
}) {
  const d = useT();
  const t = d.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [shown, setShown] = useState(Math.min(FIRST, items.length));

  return (
    <div className={cn("container-site", className)}>
      <div className="mx-auto max-w-5xl">
        {/* profile row */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <span className="rounded-full bg-[conic-gradient(from_200deg,#2aa6b4,#f6d7a4,#127083,#2aa6b4)] p-[3px]">
            <span className="block rounded-full bg-ocean p-[3px]">
              <Image src="/brand/tidehouses-mark.svg" alt="" width={52} height={52} className="block h-[52px] w-[52px] rounded-full" />
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[1.125rem] font-[640]">{projectName}</p>
            <p className="truncate text-[0.875rem] text-white/60">{location}</p>
          </div>
          <p className="shrink-0 rounded-full bg-white/10 px-4 py-1.5 text-[0.875rem] font-[560] text-white/85 tabular">
            {t.photoCount(items.length)}
          </p>
        </div>

        {/* grid */}
        <ul className="mt-6 grid grid-cols-3 gap-3 lg:gap-4">
          {items.slice(0, shown).map((item, i) => {
            const plan = item.key.includes("/plan-");
            return (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={t.enlarge(item.caption)}
                  className={cn(
                    "group relative block aspect-square w-full overflow-hidden rounded-2xl ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                    plan ? "bg-white" : "bg-ocean",
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 330px, 32vw"
                    placeholder="blur"
                    blurDataURL={item.blurDataURL}
                    className={cn("transition-transform duration-500 ease-out group-hover:scale-[1.04]", plan ? "object-contain p-5" : "object-cover")}
                  />
                  {!plan && <VisualTag className="top-3 left-3" />}
                  {/* caption on hover / focus */}
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="flex w-full items-center gap-2 p-4 text-start">
                      <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug font-[560] text-white">{item.caption}</span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-ink">
                        <Icon name="zoomIn" size={18} />
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {shown < items.length && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShown(items.length)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-6 text-[0.9375rem] font-[560] text-white transition-colors hover:bg-white/10"
            >
              {t.showMore(items.length - shown)}
              <Icon name="chevronDown" size={18} />
            </button>
          </div>
        )}
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </div>
  );
}

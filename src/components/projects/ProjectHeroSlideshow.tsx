"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GalleryItem } from "@/lib/images";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n/LangProvider";

/** How long each photo stays before the next one fades in. */
const HOLD_MS = 4000;
/** Length of the crossfade. */
const FADE_MS = 1200;

/**
 * The large photo at the top of a project page: all the project's renderings in turn,
 * crossfading every 4 s. Pauses in a hidden tab; reduced-motion users see only the first photo
 * (they can still step through with the dots).
 */
export function ProjectHeroSlideshow({ items, sizes }: { items: GalleryItem[]; sizes: string }) {
  const t = useT();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    setAuto(items.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [items.length]);

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setActive((i) => (i + 1) % items.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [auto, items.length, active]);

  return (
    <>
      {items.map((img, i) => (
        <Image
          key={img.key}
          src={img.src}
          alt={i === active ? img.alt : ""}
          aria-hidden={i === active ? undefined : true}
          fill
          preload={i === 0}
          loading={i === 0 ? undefined : "eager"}
          fetchPriority={i === 0 ? "high" : "low"}
          sizes={sizes}
          quality={82}
          placeholder="blur"
          blurDataURL={img.blurDataURL}
          style={{ transitionDuration: `${FADE_MS}ms` }}
          className={cn(
            "object-cover transition-opacity ease-in-out motion-reduce:transition-none",
            i === active ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      {items.length > 1 && (
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-2 backdrop-blur-sm">
          {items.map((img, i) => (
            <button
              key={img.key}
              type="button"
              onClick={() => setActive(i)}
              aria-label={t.gallery.photoN(i + 1, img.caption)}
              aria-current={i === active ? "true" : undefined}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-5 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </>
  );
}

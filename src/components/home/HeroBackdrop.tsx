"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ImageData } from "@/lib/images";
import { cn } from "@/lib/cn";

/** How long each photo stays before the next one fades in. */
const HOLD_MS = 2500;
/** Length of the crossfade. */
const FADE_MS = 1200;

/**
 * Villa photos showing faintly (35%) through the sea gradient of the hero, changing every 2.5 s
 * with a crossfade. The luminosity blend keeps the gradient's colour — the photos add only light
 * and shadow. Rotation pauses in a hidden tab and is off for reduced-motion users.
 */
export function HeroBackdrop({ images }: { images: ImageData[] }) {
  const [active, setActive] = useState(0);
  // how many photos are in the page: the first at once, each next one a turn before it shows
  const [upTo, setUpTo] = useState(1);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setUpTo((u) => Math.max(u, 2));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActive((i) => (i + 1) % images.length);
    }, HOLD_MS);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("load", start);
    };
  }, [images.length]);
  useEffect(() => {
    if (active > 0) setUpTo((u) => Math.max(u, Math.min(images.length, active + 2)));
  }, [active, images.length]);

  if (!images.length) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(62rem,100%)] [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
    >
      {images.slice(0, upTo).map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          alt=""
          fill
          // faint (35%), blended and masked: a smaller, lighter file looks the same here
          sizes="(min-width:1024px) 70vw, 100vw"
          quality={60}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority="low"
          placeholder="blur"
          blurDataURL={img.blurDataURL}
          style={{ transitionDuration: `${FADE_MS}ms` }}
          className={cn(
            "object-cover object-[50%_40%] mix-blend-luminosity transition-opacity ease-in-out motion-reduce:transition-none",
            i === active ? "opacity-[0.35]" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}

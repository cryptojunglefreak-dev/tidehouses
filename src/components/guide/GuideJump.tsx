"use client";

import { openGuidePlace } from "./events";

/** A button that opens a place in the island guide on the same page. */
export function GuideJump({ place, className, children }: { place: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => openGuidePlace(place)} className={className}>
      {children}
    </button>
  );
}

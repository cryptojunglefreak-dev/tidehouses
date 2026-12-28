"use client";

import { openGuidePlace } from "./events";

/** A button that opens a place in the island guide on the same page. */
export function GuideJump({ place, tip, className, children }: { place: string; tip?: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => openGuidePlace(place)} data-guide-tip={tip} className={className}>
      {children}
    </button>
  );
}

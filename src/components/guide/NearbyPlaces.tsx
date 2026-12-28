import Link from "next/link";
import { getGuide } from "@/content/guide";
import { categoryColor, placesNearArea } from "@/content/guide/places";
import { href, type Locale } from "@/i18n";

/** On an offer's page: the island guide's places nearest to its area, with approximate drive times. */
export function NearbyPlaces({ lang, area }: { lang: Locale; area: string }) {
  const g = getGuide(lang);
  const near = placesNearArea(area, 6);
  if (!near.length) return null;
  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="type-heading text-[1.5rem] text-[var(--p-deep)]">{g.labels.nearbyTitle}</h3>
        <Link href={`${href(lang, "locations")}#przewodnik`} className="text-[0.9375rem] font-[560] text-[var(--p-deep)] underline-offset-4 hover:underline">
          {g.labels.fullGuide}
        </Link>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {near.map(({ place, min }) => {
          const tx = g.places[place.id];
          return (
            <li key={place.id} data-guide-tip={tx.say} className="rounded-[var(--radius-card)] bg-paper/80 p-5 ring-1 ring-ink/[0.05]">
              <div className="flex items-start justify-between gap-3">
                <p className="flex items-center gap-2 font-[620] text-ink">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: categoryColor[place.cat] }} />
                  {tx.name}
                </p>
                <span className="shrink-0 rounded-full bg-[var(--p-bg)] px-2.5 py-1 text-[0.75rem] font-[600] tabular-nums text-[var(--p-deep)]">
                  {g.labels.minutes.replace("{n}", String(min))}
                </span>
              </div>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-muted">{tx.why}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[0.75rem] text-muted">{g.labels.approxNote}</p>
    </div>
  );
}

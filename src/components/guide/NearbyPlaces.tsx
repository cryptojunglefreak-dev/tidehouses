import Image from "next/image";
import Link from "next/link";
import { guidePhotos } from "@/content/guide/photos.generated";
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
            <li key={place.id} data-guide-tip={tx.say} className="overflow-hidden rounded-[var(--radius-card)] bg-paper/80 ring-1 ring-ink/[0.05]">
              {guidePhotos[place.id] ? (
                <div className="relative aspect-[16/9] bg-stone-100">
                  <Image
                    src={guidePhotos[place.id].src}
                    alt={tx.name}
                    fill
                    sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                    placeholder="blur"
                    blurDataURL={guidePhotos[place.id].blurDataURL}
                    className="object-cover"
                  />
                  <a
                    href={guidePhotos[place.id].sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-1.5 end-1.5 rounded-full bg-graphite/45 px-2 py-0.5 text-[0.625rem] text-paper backdrop-blur-sm hover:bg-graphite/70"
                  >
                    {g.labels.photo} {guidePhotos[place.id].author}, {guidePhotos[place.id].license}
                  </a>
                </div>
              ) : (
                // no reliable photo of this exact place: a calm tile in the category's colour instead
                <div
                  aria-hidden="true"
                  className="relative grid aspect-[16/9] place-items-center"
                  style={{ background: `linear-gradient(135deg, ${categoryColor[place.cat]}40, ${categoryColor[place.cat]}14)` }}
                >
                  <span className="rounded-full bg-paper/70 px-3 py-1 text-[0.75rem] font-[600]" style={{ color: categoryColor[place.cat] }}>
                    {g.categories[place.cat]}
                  </span>
                </div>
              )}
              <div className="p-5">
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
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[0.75rem] text-muted">{g.labels.approxNote}</p>
    </div>
  );
}

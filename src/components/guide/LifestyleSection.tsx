import Image from "next/image";
import Link from "next/link";
import { getGuide, sayAttr } from "@/content/guide";
import { projectHref, type Locale } from "@/i18n";
import { getImage } from "@/lib/images";
import { VisualTag } from "../ui/VisualTag";
import { GuideJump } from "./GuideJump";

/**
 * "You're not just buying walls": people living in the villas (developer visualisations) and an
 * ordinary week on the island, each day linked to its place in the island guide below.
 */
export function LifestyleSection({ lang }: { lang: Locale }) {
  const g = getGuide(lang);
  const l = g.lifestyle;
  const big = getImage("tiva-lamai/family-barbecue");
  const pool = getImage("bophut-hills-villas/pool-afternoon");
  const lounge = getImage("bophut-hills-villas/family-lounge");

  return (
    <section aria-labelledby="zycie-tytul" data-guide-say={sayAttr(g.companion.home.lifestyle)} className="overflow-hidden py-24 md:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pt-2">
            <h2 id="zycie-tytul" className="type-display text-[clamp(2.1rem,1.4rem+2.4vw,3.4rem)]">
              {l.title}
            </h2>
            <p className="type-lead mt-5 text-muted">{l.intro}</p>

            <h3 className="mt-9 text-[0.9375rem] font-[620] text-ink">{l.weekTitle}</h3>
            <ol className="mt-3 divide-y divide-stone-200 border-y border-stone-200">
              {l.week.map((d) => (
                <li key={d.day}>
                  {d.place ? (
                    <GuideJump
                      place={d.place}
                      tip={g.places[d.place]?.say}
                      className="group flex w-full items-baseline gap-4 py-3.5 text-start transition-colors hover:text-tide"
                    >
                      <span className="w-24 shrink-0 text-[0.875rem] font-[620] text-ink group-hover:text-tide">{d.day}</span>
                      <span className="flex-1 text-[0.9375rem] leading-snug text-muted group-hover:text-ink">{d.text}</span>
                      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="shrink-0 self-center text-tide opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180">
                        <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </GuideJump>
                  ) : (
                    <div className="flex items-baseline gap-4 py-3.5">
                      <span className="w-24 shrink-0 text-[0.875rem] font-[620] text-ink">{d.day}</span>
                      <span className="flex-1 text-[0.9375rem] leading-snug text-muted">{d.text}</span>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <figure>
              <Link href={projectHref(lang, "tiva-lamai")} className="group relative block aspect-[1261/620] overflow-hidden rounded-[var(--radius-tile)]">
                <Image
                  src={big.src}
                  alt={`${l.captions[0]} — ${l.visual}`}
                  fill
                  sizes="(min-width:1024px) 58vw, 100vw"
                  placeholder="blur"
                  blurDataURL={big.blurDataURL}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <VisualTag label={l.visual} />
              </Link>
              <figcaption className="mt-3 text-[0.8125rem] text-muted">{l.captions[0]}</figcaption>
            </figure>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { img: pool, cap: l.captions[1], pos: "object-center" },
                { img: lounge, cap: l.captions[2], pos: "object-left" },
              ].map(({ img, cap, pos }) => (
                <figure key={img.src}>
                  <Link href={projectHref(lang, "bophut-hills-villas")} className="group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] sm:rounded-[var(--radius-tile)]">
                    <Image
                      src={img.src}
                      alt={`${cap} — ${l.visual}`}
                      fill
                      sizes="(min-width:1024px) 29vw, 50vw"
                      placeholder="blur"
                      blurDataURL={img.blurDataURL}
                      className={`object-cover ${pos} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                    <VisualTag label={l.visual} />
                  </Link>
                  <figcaption className="mt-3 text-[0.8125rem] text-muted">{cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

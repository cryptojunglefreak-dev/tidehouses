import Image from "next/image";
import Link from "next/link";
import { MapEmbed } from "@/components/projects/MapEmbed";
import { ContactSection } from "@/components/sections/ContactSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Price } from "@/components/ui/Price";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VisualTag } from "@/components/ui/VisualTag";
import { IslandMap } from "@/components/maps/IslandMap";
import { GuideSection } from "@/components/guide/GuideSection";
import { getAreas, getProjectsFeaturedFirst } from "@/content";
import { getDictionary, href, projectHref, type Locale } from "@/i18n";
import { getImage } from "@/lib/images";
import { themeStyle } from "@/lib/theme";


export function LocationsView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const areas = getAreas(lang);
  const projectsByNumber = getProjectsFeaturedFirst(lang);
  // Areas grouped by island, in the order they appear in areas.ts
  const islands = Array.from(new Set(areas.map((a) => a.island)));

  return (
    <>
      <div className="container-site pt-28 md:pt-32">
        <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.locations.title }]} />
        <SectionHeading
          as="h1"
          size="lg"
          className="mt-8"
          title={t.locations.title}
          intro={t.locations.intro}
        />
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-tile)] lg:col-span-5">
          <IslandMap
            label={t.map.label}
            credit={t.map.credit}
            pins={areas
              .filter((a) => a.coords)
              .map((a) => ({ name: a.name, href: `#${a.slug}`, count: projectsByNumber.filter((p) => p.location.area === a.name).length }))}
          />
        </div>
        <nav aria-label={t.locations.title} className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7 lg:pt-4">
          {islands.map((island) => (
            <div key={island} className="flex flex-wrap items-center gap-2">
              <span className="me-2 text-[0.9375rem] font-[600]">{island}</span>
              {areas
                .filter((a) => a.island === island)
                .map((a) => (
                  <a
                    key={a.slug}
                    href={`#${a.slug}`}
                    className="inline-flex h-10 items-center rounded-full bg-paper px-4 text-[0.875rem] font-[520] text-ink/75 transition-colors hover:text-ink"
                  >
                    {a.name}
                  </a>
                ))}
            </div>
          ))}
        </nav>
      </div>
      </div>

      {islands.map((island) => (
      <div key={island} className="mt-16 md:mt-20">
        <div className="bg-ocean text-white">
          <div className="container-site flex items-baseline justify-between gap-6 py-10">
            <h2 className="type-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)]">{island}</h2>
            <p className="text-[0.9375rem] text-white/70">
              {t.locations.areasCount(areas.filter((a) => a.island === island).length)}
            </p>
          </div>
        </div>
        <div className="space-y-px bg-stone-300">
        {areas.filter((a) => a.island === island).map((area) => {
          const inArea = projectsByNumber.filter((p) => p.location.area === area.name);
          // Projects in the same area describe it in overlapping ways — use the fuller description once.
          const unique = [...inArea].sort((a, b) => b.neighbourhood.length - a.neighbourhood.length)[0]?.neighbourhood ?? [];

          return (
            <section key={area.slug} id={area.slug} aria-labelledby={`${area.slug}-tytul`} className="scroll-mt-24 bg-shell py-20 even:bg-stone-100 md:py-28">
              <div className="container-site grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="text-sm text-muted">{area.coast}</p>
                  <h3 id={`${area.slug}-tytul`} className="type-display mt-2 text-[clamp(2.5rem,1.6rem+3vw,4.5rem)]">
                    {area.name}
                  </h3>
                  <p className="type-lead mt-6 text-muted">{area.lead}</p>
                  <MapEmbed query={area.mapQuery} label={`${area.name}, ${area.island}`} area={area.name} precision="area" className="mt-10 aspect-[4/3] rounded-[var(--radius-tile)]" />
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  <p className="text-[0.875rem] font-[560] text-muted">{t.locations.nearby}</p>
                  <ul className="mt-4 divide-y divide-stone-200 overflow-hidden rounded-[var(--radius-card)] bg-paper">
                    {unique.map((n) => (
                      <li key={n.title} className="px-6 py-5">
                        <h4 className="text-[1.0625rem] font-[580] tracking-[-0.01em]">{n.title}</h4>
                        <p className="mt-1.5 text-[1rem] leading-relaxed text-muted">{n.text}</p>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-12 text-[0.875rem] font-[560] text-muted">{inArea.length === 1 ? t.locations.projectIn : t.locations.projectsIn}</p>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {inArea.map((p) => {
                      const img = getImage(p.cardImage);
                      return (
                        <li key={p.slug}>
                          <Link href={projectHref(lang, p.slug)} style={themeStyle(p)} className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-[var(--p-bg)] text-[var(--p-deep)]">
                            <span className="img-zoom relative block aspect-[3/2] overflow-hidden">
                              <Image src={img.src} alt="" fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 100vw" placeholder="blur" blurDataURL={img.blurDataURL} className="object-cover" />
                              <VisualTag />
                            </span>
                            <span className="flex flex-col gap-3 p-5">
                              <span className="type-heading text-[1.25rem]">{p.name}</span>
                              <span className="-mt-2 text-[0.9375rem] opacity-80">{p.tagline}</span>
                              {p.priceFrom ? <Price money={p.priceFrom} from short size="sm" /> : <span className="text-[0.9375rem] font-[560]">{t.common.priceOnRequest}</span>}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      </div>
      ))}

      <div className="border-t border-stone-200 bg-shell">
        <GuideSection lang={lang} />
      </div>

      <ContactSection lang={lang} title={t.locations.contactTitle} intro={t.locations.contactIntro} />
    </>
  );
}

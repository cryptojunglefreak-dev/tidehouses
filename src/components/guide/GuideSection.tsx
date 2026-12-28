import { getAreas, getProjectsFeaturedFirst } from "@/content";
import { getGuide, guideItems, sayAttr } from "@/content/guide";
import { href, type Locale } from "@/i18n";
import { IslandGuide } from "./IslandGuide";

/** "Get to know Koh Samui": the interactive guide plus three practical notes (getting there, weather, getting around). */
export function GuideSection({ lang, headingLevel = "h2" }: { lang: Locale; headingLevel?: "h1" | "h2" }) {
  const g = getGuide(lang);
  const projects = getProjectsFeaturedFirst(lang);
  const areas = getAreas(lang)
    .filter((a) => a.coords)
    .map((a) => ({ name: a.name, slug: a.slug, coords: a.coords!, count: projects.filter((p) => p.location.area === a.name).length }))
    .filter((a) => a.count > 0);
  const H = headingLevel;
  return (
    <section id="przewodnik" aria-labelledby="przewodnik-tytul" data-guide-say={sayAttr(g.companion.home.guide)} className="scroll-mt-20 py-24 md:py-32">
      <div className="container-site">
        <div className="max-w-3xl">
          <H id="przewodnik-tytul" className="type-display text-[clamp(2.1rem,1.4rem+2.6vw,3.75rem)]">
            {g.title}
          </H>
          <p className="type-lead mt-5 text-muted">{g.intro}</p>
        </div>

        <div className="mt-10">
          <IslandGuide
            items={guideItems(lang)}
            ui={{ all: g.all, categories: g.categories, labels: g.labels }}
            areas={areas}
            locationsHref={href(lang, "locations")}
          />
        </div>

        <div className="mt-14">
          <h3 className="type-heading text-[1.5rem]">{g.practicalTitle}</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {g.practical.map((p) => (
              <li key={p.title} className="rounded-[var(--radius-card)] bg-stone-100 p-6">
                <p className="font-[620] text-ink">{p.title}</p>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

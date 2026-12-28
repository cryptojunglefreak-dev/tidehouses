import { GalleryCarousel } from "@/components/gallery/GalleryCarousel";
import { HeroShowcase, type ShowcaseItem } from "@/components/home/HeroShowcase";
import { HomeProjects } from "@/components/home/HomeProjects";
import { areaCounts, toSummary } from "@/lib/summary";
import { AreasSection } from "@/components/sections/AreasSection";
import { GuideSection } from "@/components/guide/GuideSection";
import { LifestyleSection } from "@/components/guide/LifestyleSection";
import { getGuide, sayAttr } from "@/content/guide";
import { CompareProjects } from "@/components/sections/CompareProjects";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqList } from "@/components/sections/FaqList";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredSlugs, getFaq, getProject, getProjectsFeaturedFirst } from "@/content";
import { getDictionary, href, type Locale } from "@/i18n";
import { formatThbShort } from "@/lib/format";
import { findProjectImage, getImage, toGalleryItems } from "@/lib/images";

/** The best-quality house photos (without developer logos) that fade behind the hero, in this order. */
const HERO_BACKDROPS = [
  "lamai-bali-villas/villa-pool",
  "lamai-garden-villas/villa-garden",
  "lamai-panorama-villas/villa-garden",
  "lamai-park-villas/villa-pool",
  "chaweng-lake-villas/pool-terrace",
] as const;

export function HomeView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const tips = getGuide(lang).companion.home;
  const projectsByNumber = getProjectsFeaturedFirst(lang);
  const showcase: ShowcaseItem[] = projectsByNumber.map((p) => {
    const img = getImage(p.heroImage);
    return {
      slug: p.slug,
      name: p.name,
      shortName: p.shortName,
      tagline: p.tagline,
      area: `${p.location.area}, ${p.location.island}`,
      priceFrom: p.priceFrom ? formatThbShort(p.priceFrom.thb, lang) : undefined,
      color: p.theme.accent,
      image: { ...img, alt: `${findProjectImage(p, p.heroImage)?.alt ?? p.title} — ${t.meta.visualisationAlt}` },
    };
  });

  const pick = (slug: string, keys: string[]) => {
    const p = getProject(lang, slug)!;
    return toGalleryItems(
      p,
      keys.map((k) => p.images.find((i) => i.key === k)!).filter(Boolean),
      lang,
    );
  };
  const highlights = [
    ...pick("lamai-bali-villas", ["lamai-bali-villas/covered-terrace"]),
    ...pick("maenam-pool-villas", ["maenam-pool-villas/kitchen-dining-v2"]),
    ...pick("lamai-panorama-villas", ["lamai-panorama-villas/pool-sea-view"]),
    ...pick("lamai-rooftop-villa", ["lamai-rooftop-villa/living-room"]),
    ...pick("chaweng-lake-villas", ["chaweng-lake-villas/lake-pool"]),
    ...pick("bangrak-beach-apartments", ["bangrak-beach-apartments/pool-courtyard"]),
    ...pick("thong-krut-bay-villas", ["thong-krut-bay-villas/pool-terrace"]),
    ...pick("maenam-pool-villas", ["maenam-pool-villas/patio-pool-v2"]),
    ...pick("lamai-central-villas", ["lamai-central-villas/villa-terrace"]),
    ...pick("lamai-rooftop-villa", ["lamai-rooftop-villa/bedroom-bathtub"]),
    ...pick("lamai-garden-villas", ["lamai-garden-villas/living-room"]),
    ...pick("lamai-bali-villas", ["lamai-bali-villas/garden-pool"]),
  ];

  return (
    <>
      <HeroShowcase lang={lang} backdrops={HERO_BACKDROPS.map((key) => getImage(key))} items={showcase} featuredCount={featuredSlugs.length} areas={areaCounts(projectsByNumber.map((p) => ({ area: p.location.area }))).map((a) => a.area)} />

      {/* Projects */}
      <section aria-labelledby="inwestycje-tytul" data-guide-say={sayAttr(tips.projects)} className="pt-24 pb-6 md:pt-32">
        <div className="container-site">
          <SectionHeading
            id="inwestycje-tytul"
            align="center"
            title={t.home.projectsTitle}
            intro={t.home.projectsIntro}
          />
        </div>
        <div className="mt-12 md:mt-14">
          <HomeProjects projects={projectsByNumber.map((p) => toSummary(p, lang))} featured={featuredSlugs} />
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="galeria-tytul" data-guide-say={sayAttr(tips.gallery)} className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            id="galeria-tytul"
            title={t.home.galleryTitle}
            intro={t.home.galleryIntro}
            action={
              <ButtonLink href={href(lang, "gallery")} variant="secondary">
                {t.cta.fullGallery}
              </ButtonLink>
            }
          />
        </div>
        <GalleryCarousel items={highlights} showProjectLink className="mt-12" />
      </section>

      <AreasSection lang={lang} />

      <LifestyleSection lang={lang} />

      <div className="bg-shell">
        <GuideSection lang={lang} />
      </div>

      {/* Compare */}
      <section aria-labelledby="porownanie-tytul" data-guide-say={sayAttr(tips.compare)} className="border-t border-stone-200 py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            id="porownanie-tytul"
            align="center"
            title={t.home.compareTitle}
            intro={t.home.compareIntro}
          />
          <div className="mt-14">
            <CompareProjects lang={lang} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="proces-tytul" data-guide-say={sayAttr(tips.process)} className="bg-stone-100 py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            id="proces-tytul"
            title={t.home.processTitle}
            intro={t.home.processIntro}
            action={
              <ButtonLink href={href(lang, "buying")} variant="secondary">
                {t.cta.buyingLink}
              </ButtonLink>
            }
          />
          <div className="mt-12">
            <ProcessSteps lang={lang} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-tytul" data-guide-say={sayAttr(tips.faq)} className="bg-stone-100 pb-24 md:pb-32">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-tytul" className="type-display text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]">
              {t.home.faqTitle}
            </h2>
            <p className="mt-4 max-w-sm text-[1rem] leading-relaxed text-muted">{t.home.faqIntro}</p>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={getFaq(lang).slice(0, 5)} />
          </div>
        </div>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}

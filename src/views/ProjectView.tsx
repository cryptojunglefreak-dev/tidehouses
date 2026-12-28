import { GalleryFeed } from "@/components/gallery/GalleryFeed";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { MobileActionBar, PrefillButton, ShareButton } from "@/components/projects/EnquiryActions";
import { MapEmbed } from "@/components/projects/MapEmbed";
import { ProjectLocalNav } from "@/components/projects/ProjectLocalNav";
import {
  CostsAndPayments,
  Highlights,
  Neighbourhood,
  StandardBlock,
  SubHeading,
  UnitTypeCards,
} from "@/components/projects/ProjectSections";
import { ProjectCard } from "@/components/projects/ProjectTile";
import { toSummary } from "@/lib/summary";
import { UnitPriceList } from "@/components/projects/UnitPriceList";
import { ContactSection } from "@/components/sections/ContactSection";
import { NearbyPlaces } from "@/components/guide/NearbyPlaces";
import { areaTips, getGuide, sayAttr } from "@/content/guide";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { VisualTag } from "@/components/ui/VisualTag";
import { whatsappLink } from "@/config/site";
import { getOtherProjects } from "@/content";
import { getDictionary, href, projectHref, type Locale } from "@/i18n";
import { formatLocalApprox, formatThbShort, ratesDate } from "@/lib/format";
import { toGalleryItems } from "@/lib/images";
import { ProjectHeroSlideshow } from "@/components/projects/ProjectHeroSlideshow";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import { themeStyle } from "@/lib/theme";
import type { Project } from "@/types/project";

export function ProjectView({ project, lang }: { project: Project; lang: Locale }) {
  const t = getDictionary(lang);
  const gallery = toGalleryItems(project, project.images, lang);
  // top photo first, then the rest of the project's renderings — they crossfade every 4 s
  // floor plans stay in the gallery but not in the full-bleed hero slideshow
  const photos = gallery.filter((g) => !g.key.includes("/plan-"));
  const heroSlides = [...photos.filter((g) => g.key === project.heroImage), ...photos.filter((g) => g.key !== project.heroImage)];
  const others = getOtherProjects(lang, project.slug);
  const path = projectHref(lang, project.slug);
  const sec = t.project.sections;
  const tips = getGuide(lang).companion.offer;

  const sections = [
    { id: "przeglad", label: sec.overview },
    { id: "galeria", label: sec.gallery },
    { id: "ceny", label: sec.prices },
    ...(project.units ? [{ id: "cennik", label: sec.priceList }] : []),
    { id: "standard", label: sec.standard },
    { id: "koszty", label: sec.costs },
    { id: "lokalizacja", label: sec.location },
  ];

  return (
    <div style={themeStyle(project)}>
      <JsonLd
        data={[
          projectJsonLd(project, lang),
          breadcrumbJsonLd([
            { name: t.nav.home, path: href(lang, "home") },
            { name: t.nav.projects, path: href(lang, "projects") },
            { name: project.name, path },
          ]),
        ]}
      />

      <div className="h-14 md:h-16" aria-hidden="true" />
      <ProjectLocalNav name={project.name} slug={project.slug} sections={sections} />

      {/* Hero */}
      <header className="bg-[var(--p-bg)] pt-16 pb-6 text-center text-[var(--p-deep)] md:pt-24">
        <div className="container-site">
          <p className="text-[1rem] font-[540] text-[var(--p-accent)]">
            {project.kindLabel}, {project.location.label}
          </p>
          <h1 className="type-display mx-auto mt-3 max-w-4xl text-[clamp(2.75rem,1.5rem+5vw,6rem)]">{project.name}</h1>
          <p className="type-lead mx-auto mt-5 max-w-2xl opacity-85">{project.title}</p>
          <p className="mt-5 text-[1.0625rem] tabular">
            {project.priceFrom ? (
              <>
                {t.common.from} <strong className="font-[620]">{formatThbShort(project.priceFrom.thb, lang)}</strong>{" "}
                {formatLocalApprox(project.priceFrom.thb, lang) ? <span className="opacity-85">({formatLocalApprox(project.priceFrom.thb, lang)})</span> : null}
              </>
            ) : (
              <strong className="font-[620]">{t.common.priceOnRequest}</strong>
            )}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <PrefillButton intent="info" project={project.slug} variant="theme" size="lg">
              {t.cta.requestInfo}
            </PrefillButton>
            <PrefillButton intent="viewing" project={project.slug} variant="theme-outline" size="lg">
              {t.cta.bookViewing}
            </PrefillButton>
          </div>
        </div>
        <div className="container-wide mt-14 md:mt-16">
          <div className="relative mx-auto aspect-[4/3] max-w-[92rem] overflow-hidden rounded-[var(--radius-tile)] sm:aspect-[16/9] lg:aspect-[2.1/1]">
            <ProjectHeroSlideshow items={heroSlides} sizes="(min-width:1500px) 1480px, 100vw" />
            <VisualTag className="top-4 left-4" />
            <a
              href="#galeria"
              className="absolute right-4 bottom-4 inline-flex h-10 items-center gap-2 rounded-full bg-white/85 px-4 text-[0.875rem] font-[540] text-ink backdrop-blur transition-colors hover:bg-white"
            >
              <Icon name="grid" size={16} />
              {t.project.photos(gallery.length)}
            </a>
          </div>
        </div>
      </header>

      {/* Key facts */}
      <div className="bg-[var(--p-bg)] pb-16 md:pb-20">
        <div className="container-site">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-[var(--p-deep)]/10 sm:grid-cols-3 lg:grid-cols-5 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2">
            {project.keyFacts.map((f) => (
              <div key={f.label} className="bg-white/75 px-5 py-5 text-center">
                <dt className="text-[0.8125rem] text-muted">{f.label}</dt>
                <dd className="mt-1 text-[1rem] font-[540] leading-snug text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Overview */}
      <section aria-labelledby="przeglad" data-guide-page={`Oferta: ${project.name} (${project.location.area}), ${project.kindLabel}, ${project.priceFrom ? `od ${formatThbShort(project.priceFrom.thb, "pl")}` : "cena na zapytanie"}`} data-guide-say={sayAttr(tips.overview)} className="py-24 md:py-32">
        <div className="container-site">
          <SubHeading id="przeglad">{project.tagline}</SubHeading>
          <div className="mx-auto mt-8 max-w-3xl space-y-5 text-center text-[1.1875rem] leading-relaxed text-muted">
            {project.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-16">
            <Highlights project={project} />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section aria-labelledby="galeria" data-guide-say={sayAttr(tips.gallery)} className="bg-ocean py-24 text-white md:py-32">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="galeria" className="type-display scroll-mt-32 text-[clamp(2rem,1.4rem+2.2vw,3.25rem)]">
              {t.project.sections.gallery}
            </h2>
            <p className="type-lead mt-4 text-white/70">{t.project.galleryIntro(gallery.length)}</p>
          </div>
        </div>
        {/* phones: a vertical feed of posts; larger screens: a profile-style grid, 3 per row */}
        <GalleryFeed items={gallery} projectName={project.name} projectSlug={project.slug} location={project.location.label} className="mt-10 md:hidden" />
        <GalleryGrid items={gallery} projectName={project.name} location={project.location.label} className="mt-12 hidden md:block" />
      </section>

      {/* Layouts & prices */}
      <section aria-labelledby="ceny" data-guide-say={sayAttr(tips.prices)} className="bg-stone-100 py-24 md:py-32">
        <div className="container-site">
          <SubHeading id="ceny" intro={project.ownershipNote}>
            {t.project.layoutsTitle}
          </SubHeading>
          <div className="mt-14">
            <UnitTypeCards project={project} lang={lang} />
          </div>
          <p className="mt-6 text-center text-[0.8125rem] text-muted">
            {project.exchangeNote} {t.common.rateNote(ratesDate(lang))}
          </p>

          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 rounded-[var(--radius-tile)] bg-paper p-8 text-center sm:flex-row sm:p-10 sm:text-start">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--p-bg)] text-[var(--p-deep)]">
              <Icon name="document" size={26} />
            </span>
            <div className="flex-1">
              <h3 className="type-heading text-[1.1875rem]">{t.project.plansTitle}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{project.floorPlans === "gallery" ? t.project.plansInGallery : t.project.plansText}</p>
            </div>
            <PrefillButton intent="plans" project={project.slug} variant="theme" className="shrink-0">
              {t.cta.plans}
            </PrefillButton>
          </div>
        </div>
      </section>

      {project.units && (
        <section aria-labelledby="cennik" className="bg-stone-100 pb-24 md:pb-32">
          <div className="container-site">
            <SubHeading id="cennik" intro={t.project.priceListIntro(project.units.length, project.priceDate)}>
              {t.project.priceListTitle}
            </SubHeading>
            <div className="mt-12 rounded-[var(--radius-tile)] bg-paper p-5 sm:p-8">
              <UnitPriceList units={project.units} projectSlug={project.slug} priceDate={project.priceDate} exchangeNote={project.exchangeNote} />
            </div>
          </div>
        </section>
      )}

      {/* Standard */}
      <section aria-labelledby="standard" className="py-24 md:py-32">
        <div className="container-site">
          <SubHeading id="standard">{t.project.standardTitle}</SubHeading>
          <div className="mt-14">
            <StandardBlock project={project} lang={lang} />
          </div>
        </div>
      </section>

      {/* Costs */}
      <section aria-labelledby="koszty" data-guide-say={sayAttr(tips.costs)} className="pb-24 md:pb-32">
        <div className="container-site">
          <SubHeading id="koszty" intro={project.completion}>
            {t.project.costsTitle}
          </SubHeading>
          <div className="mt-14">
            <CostsAndPayments project={project} lang={lang} />
          </div>
        </div>
      </section>

      {/* Location */}
      <section aria-labelledby="lokalizacja" data-guide-say={sayAttr(areaTips(lang, project.location.area))} className="bg-[var(--p-bg)] py-24 md:py-32">
        <div className="container-site">
          <SubHeading id="lokalizacja" intro={project.location.proximity}>
            {project.neighbourhoodTitle}
          </SubHeading>
          <MapEmbed
            query={project.location.mapQuery}
            label={project.location.label}
            area={project.location.area}
            accent={project.theme.accent}
            href={project.location.mapUrl}
            precision={project.location.mapPrecision}
            className="mt-14 aspect-[4/3] rounded-[var(--radius-tile)] sm:aspect-[21/9]"
          />
          <div className="mt-3">
            <Neighbourhood project={project} />
          </div>
          <NearbyPlaces lang={lang} area={project.location.area} />
        </div>
      </section>

      {project.toConfirm.length > 0 && (
        <section aria-labelledby="do-potwierdzenia" className="py-20 md:py-24">
          <div className="container-site">
            <div className="mx-auto max-w-3xl rounded-[var(--radius-tile)] bg-paper p-8 sm:p-10">
              <h2 id="do-potwierdzenia" className="type-heading text-[1.5rem]">
                {t.project.toConfirmTitle}
              </h2>
              <p className="mt-2 text-[0.9375rem] text-muted">{t.project.toConfirmIntro}</p>
              <ul className="mt-6 space-y-3">
                {project.toConfirm.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.0625rem]">
                    <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-[var(--p-accent)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-6">
                <ButtonLink href={whatsappLink(t.common.interestedIn(project.name))} variant="theme-outline" icon="chat" size="sm">
                  {t.cta.askWhatsapp}
                </ButtonLink>
                <ShareButton title={`${project.name} — ${project.title}`} />
              </div>
            </div>
          </div>
        </section>
      )}

      <ContactSection
        lang={lang}
        title={t.project.askAbout(project.name)}
        intro={t.project.askIntro}
        defaultProject={project.slug}
        whatsappMessage={t.common.interestedIn(project.name)}
        background={project.theme.bg}
      />

      <p className="container-site py-8 text-xs leading-relaxed text-muted">{project.disclaimer}</p>

      {/* Other projects */}
      <section aria-labelledby="inne-tytul" data-guide-say={sayAttr(tips.others)} className="border-t border-stone-200 py-24 md:py-28">
        <div className="container-site">
          <h2 id="inne-tytul" className="type-display text-center text-[clamp(2rem,1.4rem+2.2vw,3rem)]">
            {others.every((o) => o.location.area === project.location.area) ? t.project.moreIn(project.location.area) : t.project.seeAlso}
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={toSummary(p, lang)} />
            ))}
          </div>
        </div>
      </section>

      <div className="h-20 lg:hidden" aria-hidden="true" />
      <MobileActionBar projectName={project.name} slug={project.slug} priceLabel={project.priceFrom ? `${t.common.from} ${formatThbShort(project.priceFrom.thb, lang)}` : t.common.priceOnRequest} />
    </div>
  );
}

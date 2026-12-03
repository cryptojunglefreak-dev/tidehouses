import { Gallery } from "@/components/gallery/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectsFeaturedFirst } from "@/content";
import { getDictionary, href, type Locale } from "@/i18n";
import { toGalleryItems } from "@/lib/images";


export function GalleryView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const projectsByNumber = getProjectsFeaturedFirst(lang);
  const items = projectsByNumber.flatMap((p) => toGalleryItems(p, p.images, lang));
  const filters = projectsByNumber.map((p) => ({ slug: p.slug, label: `${p.name}, ${p.location.area}` }));

  return (
    <div className="container-site pt-28 pb-24 md:pt-32 md:pb-32">
      <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.gallery.title }]} />
      <SectionHeading
        as="h1"
        size="lg"
        className="mt-8"
        title={t.gallery.title}
        intro={t.gallery.intro}
      />
      <Gallery items={items} layout="masonry" filters={filters} showProjectLink className="mt-12" />
      <div className="mt-16 flex flex-col items-start gap-4 border-t border-stone-300 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="type-lead max-w-xl text-muted">{t.gallery.outro}</p>
        <ButtonLink href={href(lang, "projects")} icon="arrowRight" iconPosition="end">
          {t.cta.explore}
        </ButtonLink>
      </div>
    </div>
  );
}

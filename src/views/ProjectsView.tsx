import { ProjectListing } from "@/components/projects/ProjectListing";
import { CompareProjects } from "@/components/sections/CompareProjects";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { absoluteUrl } from "@/config/site";
import { getProjectsFeaturedFirst } from "@/content";
import { getDictionary, href, projectHref, type Locale } from "@/i18n";
import { breadcrumbJsonLd } from "@/lib/seo";
import { toSummary } from "@/lib/summary";


export function ProjectsView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const projectsByNumber = getProjectsFeaturedFirst(lang);
  // only what the cards need — keeps the client payload small with dozens of offers
  const list = projectsByNumber.map((p) => toSummary(p, lang));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: t.nav.home, path: href(lang, "home") },
            { name: t.nav.projects, path: href(lang, "projects") },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: projectsByNumber.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(projectHref(lang, p.slug)),
              name: `${p.name}: ${p.title}`,
            })),
          },
        ]}
      />
      <div className="container-site pt-28 pb-20 md:pt-32 md:pb-28">
        <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.nav.projects }]} />
        <SectionHeading
          as="h1"
          size="lg"
          className="mt-8"
          title={t.listing.title}
          intro={t.listing.intro}
        />
        <div className="mt-12">
          <ProjectListing projects={list} />
        </div>
      </div>

      <section aria-labelledby="porownanie-tytul" className="bg-stone-100 py-24 md:py-32">
        <div className="container-site">
          <SectionHeading id="porownanie-tytul" align="center" title={t.listing.compareTitle} intro={t.listing.compareIntro} />
          <div className="mt-14">
            <CompareProjects lang={lang} />
          </div>
        </div>
      </section>

      <ContactSection lang={lang} />
    </>
  );
}

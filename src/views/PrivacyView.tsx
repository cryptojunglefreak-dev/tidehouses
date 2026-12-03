import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/config/site";
import { getDictionary, href, type Locale } from "@/i18n";

/**
 * Base privacy notice for the enquiry form.
 * The data controller's legal details were not in the brochures — set them in src/config/site.ts (legal)
 * and have the text reviewed before launch.
 */
export function PrivacyView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const { legal, contact, name, domain } = siteConfig;
  const controller = [legal.companyName ?? `${name} (${domain})`, legal.address, legal.registry].filter(Boolean).join(", ");

  return (
    <div className="container-site pt-28 pb-24 md:pt-32">
      <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.privacy.title }]} />
      <h1 className="type-display mt-8 text-[clamp(2.25rem,1.5rem+3vw,4rem)]">{t.privacy.title}</h1>
      <div className="type-body mt-10 max-w-[44rem] space-y-6 text-muted [&_h2]:type-heading [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:text-graphite">
        {t.privacy.sections(controller, contact.email).map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            <p className="mt-3">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

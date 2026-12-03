import { ContactSection } from "@/components/sections/ContactSection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getDictionary, href, type Locale } from "@/i18n";


export function ContactView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <div className="pt-24 md:pt-28">
      <div className="container-site pt-4">
        <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.contact.title }]} />
      </div>
      <ContactSection
        lang={lang}
        headingLevel="h1"
        title={t.contact.title}
        intro={t.contact.intro}
        className="mt-4 bg-transparent"
      />
    </div>
  );
}

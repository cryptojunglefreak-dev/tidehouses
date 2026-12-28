import { ScrollCompanion } from "@/components/guide/ScrollCompanion";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { getGuide } from "@/content/guide";
import { getAreas } from "@/content";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { htmlLang, textDir, type Locale } from "@/i18n/config";
import { LangProvider } from "@/i18n/LangProvider";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

/** Header, footer and language context around every page of one language version. */
export function SiteShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <LangProvider lang={lang}>
      {lang !== "pl" && (
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang=${JSON.stringify(htmlLang[lang])};document.documentElement.dir=${JSON.stringify(textDir[lang])}`,
          }}
        />
      )}
      <SiteHeader />
      <main id="tresc" lang={htmlLang[lang]} dir={textDir[lang]}>
        {children}
      </main>
      <SiteFooter lang={lang} />
      <FloatingWhatsApp />
      <ScrollCompanion
        label={getGuide(lang).companion.label}
        hide={getGuide(lang).companion.hide}
        ask={getGuide(lang).companion.ask}
        hello={getGuide(lang).companion.chatHello}
        closeChat={getGuide(lang).companion.closeChat}
        generic={getGuide(lang).companion.generic}
        areas={getAreas(lang).map((a) => a.name)}
      />
      <RevealObserver />
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(lang)]} />
    </LangProvider>
  );
}

import { ButtonLink } from "@/components/ui/Button";
import { getDictionary, href, type Locale } from "@/i18n";

export function NotFoundView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <div className="container-site flex min-h-[70svh] flex-col items-start justify-center pt-28 pb-20">
      <p className="type-number text-[clamp(6rem,4rem+8vw,12rem)] text-tide/25">404</p>
      <h1 className="type-display mt-6 text-[clamp(2rem,1.5rem+2vw,3.5rem)]">{t.notFound.title}</h1>
      <p className="type-lead mt-4 max-w-xl text-muted">{t.notFound.text}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href={href(lang, "projects")} icon="arrowRight" iconPosition="end">
          {t.cta.explore}
        </ButtonLink>
        <ButtonLink href={href(lang, "home")} variant="secondary">
          {t.nav.home}
        </ButtonLink>
      </div>
    </div>
  );
}

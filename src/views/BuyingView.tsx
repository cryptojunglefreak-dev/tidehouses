import Link from "next/link";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqList } from "@/components/sections/FaqList";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFaq, getOwnershipTerms, getProjectsFeaturedFirst } from "@/content";
import { getDictionary, href, projectHref, type Locale } from "@/i18n";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { themeStyle } from "@/lib/theme";


export function BuyingView({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const b = t.buying;
  const faq = getFaq(lang);
  const ownershipTerms = getOwnershipTerms(lang);
  const projectsByNumber = getProjectsFeaturedFirst(lang);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: t.nav.home, path: href(lang, "home") },
            { name: t.nav.buying, path: href(lang, "buying") },
          ]),
          faqJsonLd(faq),
        ]}
      />

      <div className="container-site pt-28 md:pt-32">
        <Breadcrumbs items={[{ name: t.nav.home, path: href(lang, "home") }, { name: t.nav.buying }]} />
        <SectionHeading
          as="h1"
          size="lg"
          className="mt-8"
          title={b.title}
          intro={b.intro}
        />
      </div>

      {/* Ownership */}
      <section aria-labelledby="wlasnosc" className="py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="wlasnosc" className="type-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]">
                {b.ownershipTitle}
              </h2>
            </div>
            <div className="type-body space-y-4 text-muted lg:col-span-7 lg:col-start-6">
              <p>
                <strong className="font-semibold text-graphite">Freehold</strong> {b.freeholdText}{" "}
                {projectsByNumber.filter((p) => p.ownership.includes("freehold")).map((p) => p.name).join(", ")}.
              </p>
              <p>
                <strong className="font-semibold text-graphite">Leasehold</strong> {b.leaseholdText}
              </p>
            </div>
          </div>

          <div className="no-scrollbar mt-12 overflow-x-auto rounded-[var(--radius-tile)] bg-paper px-6 py-2 sm:px-8" tabIndex={0} role="region" aria-label={b.tableLabel}>
            <table className="w-full min-w-[46rem] border-collapse text-start text-[0.9375rem]">
              <thead>
                <tr className="border-b border-stone-200 text-sm text-muted">
                  <th scope="col" className="py-3 pe-4 font-normal">
                    {b.colProject}
                  </th>
                  <th scope="col" className="py-3 pe-4 font-normal">
                    Freehold
                  </th>
                  <th scope="col" className="py-3 pe-4 font-normal">
                    Leasehold
                  </th>
                  <th scope="col" className="py-3 font-normal">
                    {b.colRent}
                  </th>
                </tr>
              </thead>
              <tbody>
                {projectsByNumber.map((p) => (
                  <tr key={p.slug} className="border-b border-stone-200 align-top last:border-0">
                    <th scope="row" className="py-5 pe-4 font-normal">
                      <Link href={projectHref(lang, p.slug)} className="font-[600] hover:underline hover:underline-offset-4">
                        {p.name}
                      </Link>
                      <span className="block text-sm text-muted">{p.location.area}</span>
                    </th>
                    <td className="py-5 pe-4">{ownershipTerms[p.slug]?.freehold ?? t.common.toConfirm}</td>
                    <td className="py-5 pe-4">{ownershipTerms[p.slug]?.leasehold ?? t.common.toConfirm}</td>
                    <td className="py-5 tabular">{ownershipTerms[p.slug]?.landRent ?? t.common.toConfirm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="proces" className="border-t border-stone-300 py-20 md:py-28">
        <div className="container-site">
          <SectionHeading id="proces" title={b.processTitle} />
          <div className="mt-12">
            <ProcessSteps lang={lang} />
          </div>
        </div>
      </section>

      {/* Payments */}
      <section aria-labelledby="platnosci" className="bg-stone-100 py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            id="platnosci"
            title={b.paymentsTitle}
            intro={b.paymentsIntro}
          />
          <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {projectsByNumber.map((p) => (
              <article key={p.slug} style={themeStyle(p)} className="flex flex-col rounded-[var(--radius-tile)] bg-[var(--p-bg)] p-7 text-[var(--p-deep)]">
                <h3 className="type-heading text-xl">
                  <Link href={`${projectHref(lang, p.slug)}#koszty`} className="hover:text-palm">
                    {p.name}
                  </Link>
                </h3>
                <p className="text-sm text-muted">{p.location.area}</p>
                {p.payment.stages.length > 0 ? (
                  <ol className="mt-6 space-y-3">
                    {p.payment.stages.map((s) => (
                      <li key={s.label} className="grid grid-cols-[3rem_1fr] gap-3 text-[0.9375rem]">
                        <span className="tabular font-medium">{s.percent}%</span>
                        <span className="opacity-80">{s.label}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="type-body mt-6 text-[1.0625rem] text-muted">{p.payment.intro}</p>
                )}
                {p.payment.notes?.map((n) => (
                  <p key={n} className="mt-auto pt-6 text-sm text-muted">
                    {n}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="py-20 md:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq" className="type-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]">
              {b.faqTitle}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={faq} />
          </div>
        </div>
      </section>

      <ContactSection lang={lang} title={b.contactTitle} intro={b.contactIntro} />
    </>
  );
}

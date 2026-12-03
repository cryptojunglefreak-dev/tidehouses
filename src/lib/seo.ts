import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import type { FaqItem } from "@/content/pl/faq";
import { htmlLang, locales, ogLocale, projectHref, routes, type Locale, type RouteKey } from "@/i18n/config";
import type { Project } from "@/types/project";
import { getImage } from "./images";

interface PageMetaInput {
  title: string;
  description: string;
  lang: Locale;
  /** Which page — used for the canonical URL and the links to the other languages. */
  page: RouteKey;
  slug?: string;
  image?: { src: string; width: number; height: number; alt: string };
}

/** URL of a page in a language. */
export function pagePath(lang: Locale, page: RouteKey, slug?: string) {
  return slug ? projectHref(lang, slug) : routes[lang][page];
}

/** Builds unique title/description/canonical/hreflang/Open Graph metadata for a page. */
export function buildMetadata({ title, description, lang, page, slug, image }: PageMetaInput): Metadata {
  const url = absoluteUrl(pagePath(lang, page, slug));
  const og = image ?? {
    ...getImage("lamai-bali-villas/villa-pool"),
    alt: "Koh Samui pool villa",
  };
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [htmlLang[l], absoluteUrl(pagePath(l, page, slug))]));
  languages["x-default"] = absoluteUrl(pagePath("pl", page, slug));
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      siteName: siteConfig.name,
      url,
      title,
      description,
      images: [{ url: absoluteUrl(og.src), width: og.width, height: og.height, alt: og.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(og.src)],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    image: absoluteUrl(getImage("lamai-bali-villas/villa-pool").src),
    areaServed: { "@type": "Country", name: "Thailand" },
    knowsLanguage: [...locales],
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };
}

export function websiteJsonLd(lang: Locale = "pl") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: htmlLang[lang],
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectJsonLd(project: Project, lang: Locale = "pl") {
  const path = projectHref(lang, project.slug);
  const prices = project.unitTypes.flatMap((t) => Object.values(t.prices).map((p) => p!.thb));
  const hasRanges = project.unitTypes.some((t) => Object.values(t.prices).some((p) => p?.from));
  const areas = project.unitTypes.flatMap((t) => [t.areaMin, t.areaMax]).filter((v): v is number => typeof v === "number");
  const bedrooms = project.unitTypes.map((t) => t.bedrooms);

  const accommodation = {
    "@type": project.kind === "apartment" ? "Apartment" : "SingleFamilyResidence",
    name: `${project.name} — ${project.title}`,
    numberOfBedrooms: { "@type": "QuantitativeValue", minValue: Math.min(...bedrooms), maxValue: Math.max(...bedrooms) },
    floorSize: { "@type": "QuantitativeValue", minValue: Math.min(...areas), maxValue: Math.max(...areas), unitCode: "MTK" },
    amenityFeature: project.features.map((f) => ({ "@type": "LocationFeatureSpecification", name: f, value: true })),
    address: {
      "@type": "PostalAddress",
      addressLocality: project.location.area,
      addressRegion: project.location.island,
      addressCountry: "TH",
    },
  };

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": `${absoluteUrl(path)}#listing`,
    url: absoluteUrl(path),
    name: `${project.name}: ${project.title}`,
    description: project.summary,
    inLanguage: htmlLang[lang],
    image: project.images.slice(0, 6).map((i) => absoluteUrl(getImage(i.key).src)),
    provider: { "@id": `${siteConfig.url}/#organization` },
    about: accommodation,
    // no price in the brochure ("price on request"): no offer markup rather than an invented one
    ...(prices.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "THB",
            lowPrice: Math.min(...prices),
            ...(hasRanges ? {} : { highPrice: Math.max(...prices) }),
            ...(project.units ? { offerCount: project.units.length } : {}),
            availability: "https://schema.org/PreOrder",
          },
        }
      : {}),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
    })),
  };
}

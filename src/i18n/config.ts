/**
 * Languages. Polish is the main version at the root of the site; the others live under a prefix
 * (/en, /de, /ru, /he, /th, /zh). Interface strings: `dictionaries/<lang>.ts`.
 * Content: `src/content/pl` (source of truth) plus translation overlays in `src/content/<lang>`.
 * Hebrew is written right to left (`textDir`).
 */
export const locales = ["pl", "en", "de", "ru", "he", "th", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";

export const localeNames: Record<Locale, string> = {
  pl: "Polski",
  en: "English",
  de: "Deutsch",
  ru: "Русский",
  he: "עברית",
  th: "ไทย",
  zh: "中文",
};
export const htmlLang: Record<Locale, string> = { pl: "pl", en: "en", de: "de", ru: "ru", he: "he", th: "th", zh: "zh-Hans" };
export const ogLocale: Record<Locale, string> = {
  pl: "pl_PL",
  en: "en_GB",
  de: "de_DE",
  ru: "ru_RU",
  he: "he_IL",
  th: "th_TH",
  zh: "zh_CN",
};
export const textDir: Record<Locale, "ltr" | "rtl"> = { pl: "ltr", en: "ltr", de: "ltr", ru: "ltr", he: "rtl", th: "ltr", zh: "ltr" };

/** Short code shown in the language switcher. */
export const localeCodes: Record<Locale, string> = { pl: "PL", en: "EN", de: "DE", ru: "RU", he: "HE", th: "TH", zh: "中文" };

export type RouteKey = "home" | "projects" | "locations" | "gallery" | "buying" | "contact" | "privacy";

export const routes: Record<Locale, Record<RouteKey, string>> = {
  pl: {
    home: "/",
    projects: "/inwestycje",
    locations: "/lokalizacje",
    gallery: "/galeria",
    buying: "/jak-kupic",
    contact: "/kontakt",
    privacy: "/polityka-prywatnosci",
  },
  en: {
    home: "/en",
    projects: "/en/projects",
    locations: "/en/locations",
    gallery: "/en/gallery",
    buying: "/en/how-to-buy",
    contact: "/en/contact",
    privacy: "/en/privacy",
  },
  de: {
    home: "/de",
    projects: "/de/projekte",
    locations: "/de/lagen",
    gallery: "/de/galerie",
    buying: "/de/kaufen",
    contact: "/de/kontakt",
    privacy: "/de/datenschutz",
  },
  ru: {
    home: "/ru",
    projects: "/ru/projects",
    locations: "/ru/locations",
    gallery: "/ru/gallery",
    buying: "/ru/how-to-buy",
    contact: "/ru/contact",
    privacy: "/ru/privacy",
  },
  he: {
    home: "/he",
    projects: "/he/projects",
    locations: "/he/locations",
    gallery: "/he/gallery",
    buying: "/he/how-to-buy",
    contact: "/he/contact",
    privacy: "/he/privacy",
  },
  th: {
    home: "/th",
    projects: "/th/projects",
    locations: "/th/locations",
    gallery: "/th/gallery",
    buying: "/th/how-to-buy",
    contact: "/th/contact",
    privacy: "/th/privacy",
  },
  zh: {
    home: "/zh",
    projects: "/zh/projects",
    locations: "/zh/locations",
    gallery: "/zh/gallery",
    buying: "/zh/how-to-buy",
    contact: "/zh/contact",
    privacy: "/zh/privacy",
  },
};

/** URL of a page in a language. */
export function href(lang: Locale, key: RouteKey) {
  return routes[lang][key];
}

/** URL of a project page in a language (slugs are the same in every language). */
export function projectHref(lang: Locale, slug: string) {
  return `${routes[lang].projects}/${slug}`;
}

/** Language of a path, from its prefix. */
export function langFromPath(path: string): Locale {
  for (const l of locales) {
    if (l !== defaultLocale && (path === `/${l}` || path.startsWith(`/${l}/`))) return l;
  }
  return defaultLocale;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** Which page a path is (and the project slug, if any). */
export function parsePath(path: string): { lang: Locale; key: RouteKey; slug?: string } | null {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const lang = langFromPath(clean);
  const r = routes[lang];
  for (const key of Object.keys(r) as RouteKey[]) {
    if (clean === r[key]) return { lang, key };
  }
  if (clean.startsWith(`${r.projects}/`)) {
    const slug = clean.slice(r.projects.length + 1);
    if (slug && !slug.includes("/")) return { lang, key: "projects", slug };
  }
  return null;
}

/** The same page in another language (falls back to that language's home page). */
export function translatePath(path: string, to: Locale) {
  const parsed = parsePath(path);
  if (!parsed) return routes[to].home;
  return parsed.slug ? projectHref(to, parsed.slug) : routes[to][parsed.key];
}

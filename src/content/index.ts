/**
 * Content in every language. Polish (`./pl`) is the source of truth for all facts and figures;
 * the other languages add translated text on top of it, so prices and numbers can never drift apart.
 */
import type { Locale } from "@/i18n/config";
import type { Project } from "@/types/project";
import { areas as areasPl, type Area } from "./pl/areas";
import { comparison as comparisonPl } from "./pl/comparison";
import { faqPl, type FaqItem } from "./pl/faq";
import { ownershipTerms as ownershipPl } from "./pl/ownership";
import { processSteps as processPl } from "./pl/process";
import { featuredSlugs, projects as projectsPl } from "./pl/projects";
import { contactDisclaimer } from "./pl/shared";
import { de } from "./de";
import { en } from "./en";
import { he } from "./he";
import { ru } from "./ru";
import { th } from "./th";
import { zh } from "./zh";
import type { LocaleContent } from "./types";

const translations: Partial<Record<Locale, LocaleContent>> = { en, de, ru, he, th, zh };

/** Merge a translation onto the Polish entry: objects by key, arrays of objects item by item. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base) && Array.isArray(over)) {
    if (base.length && typeof base[0] === "object") {
      return base.map((item, i) => merge(item, over[i])) as T;
    }
    return over as T;
  }
  if (base && typeof base === "object" && typeof over === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
      out[k] = merge((base as Record<string, unknown>)[k], v);
    }
    return out as T;
  }
  return over as T;
}

const cache = new Map<string, unknown>();
function memo<T>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
}

export function getProjects(lang: Locale): Project[] {
  return memo(`projects:${lang}`, () => {
    const t = translations[lang];
    return projectsPl.map((p) => {
      const merged = t ? merge(p, t.projects[p.slug]) : p;
      return t ? { ...merged, disclaimer: t.disclaimer } : merged;
    });
  });
}

/** Featured first, then the rest in database order. */
export function getProjectsFeaturedFirst(lang: Locale): Project[] {
  return memo(`featured:${lang}`, () => {
    const list = getProjects(lang);
    return [
      ...featuredSlugs.map((s) => list.find((p) => p.slug === s)!).filter(Boolean),
      ...list.filter((p) => !featuredSlugs.includes(p.slug)),
    ];
  });
}

export function getProject(lang: Locale, slug: string) {
  return getProjects(lang).find((p) => p.slug === slug);
}

/** Other projects: same area first, then featured order. */
export function getOtherProjects(lang: Locale, slug: string, limit = 3) {
  const self = getProject(lang, slug);
  const others = getProjectsFeaturedFirst(lang).filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.location.area === self?.location.area);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, limit);
}

export function getAreas(lang: Locale): Area[] {
  return memo(`areas:${lang}`, () => {
    const t = translations[lang];
    return t ? areasPl.map((a) => ({ ...a, ...t.areas[a.name] })) : areasPl;
  });
}

export function getFaq(lang: Locale): FaqItem[] {
  return memo(`faq:${lang}`, () => {
    const names = getProjects(lang)
      .filter((p) => p.ownership.includes("freehold"))
      .map((p) => p.name)
      .join(", ");
    const t = translations[lang];
    return t ? t.faq(names) : faqPl(names);
  });
}

export function getProcess(lang: Locale) {
  return translations[lang]?.process ?? processPl;
}

export function getComparison(lang: Locale) {
  return { ...comparisonPl, ...translations[lang]?.comparison };
}

export function getOwnershipTerms(lang: Locale) {
  return { ...ownershipPl, ...translations[lang]?.ownership };
}

export function getDisclaimer(lang: Locale) {
  return translations[lang]?.disclaimer ?? contactDisclaimer;
}

export { featuredSlugs };

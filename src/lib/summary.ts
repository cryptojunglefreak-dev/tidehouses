import type { Ownership, PriceKey, Project, ProjectTheme, PropertyKind } from "@/types/project";
import { findProjectImage, getImage } from "./images";

/**
 * What a card or tile needs about a project. Passed to client components instead of the full
 * project, so listings stay light even with dozens of offers.
 */
export interface ProjectSummary {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  kind: PropertyKind;
  kindLabel: string;
  area: string;
  island: string;
  bedroomsLabel: string;
  areaLabel: string;
  bedrooms: number[];
  ownership: Ownership[];
  priceFrom?: { thb: number; pln?: number; ownership: PriceKey };
  theme: ProjectTheme;
  image: { src: string; blurDataURL: string; alt: string };
  /** Lines for the walking agent: facts from the offer's description that the card does not show. */
  tips: string[];
}

const clip = (s: string, n = 190) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(" ", n))}…`);

export function toSummary(p: Project, _lang?: string): ProjectSummary {
  const img = getImage(p.cardImage);
  return {
    slug: p.slug,
    name: p.name,
    title: p.title,
    tagline: p.tagline,
    kind: p.kind,
    kindLabel: p.kindLabel,
    area: p.location.area,
    island: p.location.island,
    bedroomsLabel: p.bedroomsLabel,
    areaLabel: p.areaLabel,
    bedrooms: Array.from(new Set(p.unitTypes.map((t) => t.bedrooms))),
    ownership: p.ownership,
    priceFrom: p.priceFrom,
    theme: p.theme,
    image: { src: img.src, blurDataURL: img.blurDataURL, alt: findProjectImage(p, p.cardImage)?.alt ?? p.title },
    tips: p.highlights
      .filter((h) => h.title !== p.tagline)
      .slice(0, 4)
      .map((h) => clip(`${h.title}. ${h.text}`)),
  };
}

/** Areas with their number of projects, most projects first. */
export function areaCounts(list: { area: string }[]) {
  const counts = new Map<string, number>();
  for (const p of list) counts.set(p.area, (counts.get(p.area) ?? 0) + 1);
  return Array.from(counts, ([area, count]) => ({ area, count })).sort((a, b) => b.count - a.count || a.area.localeCompare(b.area, "pl"));
}

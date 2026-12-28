import type { Locale } from "@/i18n/config";
import { de } from "./text/de";
import { en } from "./text/en";
import { he } from "./text/he";
import { pl } from "./text/pl";
import { ru } from "./text/ru";
import { th } from "./text/th";
import { zh } from "./text/zh";
import { guidePlaces, minutesAreaToAirport, minutesFromAirport, nearestAreas, placesNearArea, type GuideCategory } from "./places";
import type { GuideText } from "./types";

const texts: Record<Locale, GuideText> = { pl, en, de, ru, he, th, zh };

export function getGuide(lang: Locale): GuideText {
  return texts[lang] ?? pl;
}

/** One place, ready for the guide's client component (plain data, already translated). */
export interface GuideItem {
  id: string;
  cat: GuideCategory;
  coords: [number, number];
  pin: [number, number];
  offMap?: "west" | "north";
  byBoat?: boolean;
  name: string;
  what: string;
  why: string;
  tip?: string;
  reach?: string;
  say: string;
  near: { area: string; slug: string; min: number }[];
  airportMin?: number;
}

export function guideItems(lang: Locale): GuideItem[] {
  const t = getGuide(lang);
  return guidePlaces.map((p) => {
    const tx = t.places[p.id];
    return {
      id: p.id,
      cat: p.cat,
      coords: p.coords,
      pin: p.pin ?? p.coords,
      offMap: p.offMap,
      byBoat: p.byBoat,
      name: tx.name,
      what: tx.what,
      why: tx.why,
      tip: tx.tip,
      reach: tx.reach,
      say: tx.say,
      near: p.byBoat ? [] : nearestAreas(p, 3),
      airportMin: p.byBoat || p.id === "airport" ? undefined : minutesFromAirport(p),
    };
  });
}

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** What the walking agent says on an offer's page about the area around it. */
export function areaTips(lang: Locale, area: string) {
  const t = getGuide(lang);
  // skip the obvious ones ("Lamai Beach" when the offer is in Lamai)
  const near = placesNearArea(area, 6).filter(({ place }) => !t.places[place.id].name.includes(area)).slice(0, 4);
  const tips = near.map(({ place, min }) => {
    const tx = t.places[place.id];
    return fill(t.companion.nearby, { area, n: min, place: tx.name, say: tx.why });
  });
  const air = minutesAreaToAirport(area);
  if (air) tips.push(fill(t.companion.airport, { area, n: air }));
  return tips;
}

/** Serialises tips for a section's `data-guide-say` attribute. */
export const sayAttr = (tips: string[] | undefined) => (tips?.length ? JSON.stringify(tips) : undefined);

export { fill as fillGuide };

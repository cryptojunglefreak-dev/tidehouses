import { areas } from "@/content/pl/areas";

/**
 * The island guide: places worth knowing on and around Koh Samui, shown on the site's own map,
 * in the guide cards and in the walking agent's tips. Facts were checked against public sources
 * (Wikipedia, Lonely Planet, Thai National Parks, tour operators) in December 2026; see the
 * README for the list. Coordinates are approximate centres, good enough for a schematic map.
 */
export type GuideCategory = "beach" | "temple" | "market" | "nature" | "trip" | "practical";

export interface GuidePlace {
  id: string;
  cat: GuideCategory;
  /** [lat, lon], approximate. */
  coords: [number, number];
  /** The place lies outside the map: drawn as a marker on that edge. */
  offMap?: "west" | "north";
  /** Reached by boat: no drive times are shown, the text says how to get there. */
  byBoat?: boolean;
  /** Where the pin is drawn, if not at `coords` — the map's coastline is simplified, so a few beach pins are nudged onto it. */
  pin?: [number, number];
}

export const guidePlaces: GuidePlace[] = [
  { id: "big-buddha", cat: "temple", coords: [9.5708, 100.0598] },
  { id: "wat-plai-laem", cat: "temple", coords: [9.5716, 100.0666] },
  { id: "fishermans-village", cat: "market", coords: [9.5603, 100.0262] },
  { id: "chaweng-beach", cat: "beach", coords: [9.5315, 100.0635] },
  { id: "lamai-beach", cat: "beach", coords: [9.466, 100.0465], pin: [9.4637, 100.0606] },
  { id: "lamai-markets", cat: "market", coords: [9.4735, 100.0425] },
  { id: "maenam", cat: "market", coords: [9.5735, 99.9975] },
  { id: "choeng-mon", cat: "beach", coords: [9.5745, 100.0795] },
  { id: "silver-beach", cat: "beach", coords: [9.4905, 100.0652] },
  { id: "lad-koh", cat: "nature", coords: [9.5005, 100.0672], pin: [9.4984, 100.0591] },
  { id: "hin-ta-hin-yai", cat: "nature", coords: [9.4505, 100.0455], pin: [9.4529, 100.052] },
  { id: "wat-khunaram", cat: "temple", coords: [9.4562, 100.0242] },
  { id: "na-muang", cat: "nature", coords: [9.4665, 99.9935] },
  { id: "secret-buddha-garden", cat: "nature", coords: [9.4899, 99.9996] },
  { id: "koh-tan", cat: "trip", coords: [9.4182, 99.9532], pin: [9.373, 99.944] },
  { id: "ang-thong", cat: "trip", coords: [9.63, 99.67], offMap: "west", byBoat: true },
  { id: "koh-phangan", cat: "trip", coords: [9.676, 100.02], offMap: "north", byBoat: true },
  { id: "airport", cat: "practical", coords: [9.5478, 100.0623] },
  { id: "nathon", cat: "practical", coords: [9.535, 99.9365] },
];

export const guideCategories: GuideCategory[] = ["beach", "temple", "market", "nature", "trip", "practical"];

/** Colours of the category dots on the map and in the chips. */
export const categoryColor: Record<GuideCategory, string> = {
  beach: "#1f9bb0",
  temple: "#d9a03f",
  market: "#e06a4e",
  nature: "#4d9a5b",
  trip: "#5b6fd6",
  practical: "#5a6b73",
};

const R = 6371;
function km(a: [number, number], b: [number, number]) {
  const rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad;
  const dLon = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/**
 * Rough drive time by car along the ring road, rounded to 5 minutes. Calibrated on published
 * airport transfer times (Chaweng ~10 min, Bophut ~15, Lamai and Maenam 20–30, the south ~45).
 * Always shown as "approx." on the site.
 */
export function driveMinutes(a: [number, number], b: [number, number]) {
  const road = km(a, b) * 1.45;
  const min = (road / 36) * 60 + 3;
  return Math.max(5, Math.round(min / 5) * 5);
}

const airport = guidePlaces.find((p) => p.id === "airport")!;

/** Our areas (where the offers are) nearest to a place, with drive times. */
export function nearestAreas(place: GuidePlace, count = 3) {
  return areas
    .filter((a) => a.coords)
    .map((a) => ({ area: a.name, slug: a.slug, min: driveMinutes(a.coords!, place.coords) }))
    .sort((x, y) => x.min - y.min)
    .slice(0, count);
}

export function minutesFromAirport(place: GuidePlace) {
  return place.id === "airport" ? 0 : driveMinutes(airport.coords, place.coords);
}

/** Places nearest to an area — for the agent's tips on an offer's page. */
export function placesNearArea(areaName: string, count = 4) {
  const area = areas.find((a) => a.name === areaName);
  if (!area?.coords) return [];
  return guidePlaces
    .filter((p) => !p.byBoat && p.cat !== "practical")
    .map((p) => ({ place: p, min: driveMinutes(area.coords!, p.coords) }))
    .sort((x, y) => x.min - y.min)
    .slice(0, count);
}

export function minutesAreaToAirport(areaName: string) {
  const area = areas.find((a) => a.name === areaName);
  return area?.coords ? driveMinutes(area.coords, airport.coords) : undefined;
}

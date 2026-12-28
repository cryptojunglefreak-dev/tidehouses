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
import { guidePhotos, type GuidePhoto } from "./photos.generated";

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
  /** A real photo of the place (Wikimedia Commons, free licence), if we have one. */
  photo?: GuidePhoto;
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
      photo: guidePhotos[p.id],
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

/** Words that point to a place in questions, in addition to its name (lowercase, any language). */
const ALIASES: Record<string, string[]> = {
  "big-buddha": ["big buddha", "buddha", "budda", "phra yai", "大佛", "พระใหญ่", "будд", "בודהה"],
  "wat-plai-laem": ["plai laem", "guanyin", "kwan im", "观音", "ปลายแหลม", "плай лаем", "פלאי לאם"],
  "fishermans-village": ["fisherman", "rybac", "fischerdorf", "渔人村", "ชาวประมง", "рыбацк", "דייגים"],
  "chaweng-beach": ["chaweng", "czaweng", "查汶", "เฉวง", "чавенг", "צ׳אוונג"],
  "lamai-beach": ["lamai beach", "plaża lamai", "拉迈海滩", "หาดละไม", "пляж ламай"],
  "lamai-markets": ["lamai market", "targ w lamai", "walking street lamai", "night plaza", "ตลาดละไม", "рынок ламая"],
  maenam: ["maenam", "mae nam", "湄南", "แม่น้ำ", "маенам", "מאנאם"],
  "choeng-mon": ["choeng mon", "春蒙", "เชิงมน", "чоэнг мон"],
  "silver-beach": ["silver beach", "crystal bay", "银滩", "ทองตะเคียน"],
  "lad-koh": ["lad koh", "viewpoint", "punkt widokowy", "aussichtspunkt", "смотров"],
  "hin-ta-hin-yai": ["hin ta", "hin yai", "grandfather", "dziadk", "祖父", "หินตา", "хин та"],
  "wat-khunaram": ["khunaram", "mummy", "mumi", "мумі", "мумиф", "คุณาราม", "库纳拉"],
  "na-muang": ["na muang", "na mueang", "waterfall", "wodospad", "wasserfall", "водопад", "瀑布", "น้ำตก", "מפל"],
  "secret-buddha-garden": ["secret buddha", "magic garden", "tarnim", "秘密佛园", "สวนพระ"],
  "koh-tan": ["pig island", "koh tan", "madsum", "śwink", "猪岛", "เกาะหมู", "свин"],
  "ang-thong": ["ang thong", "angthong", "42 wysp", "42 islands", "安通", "อ่างทอง", "ангтхонг", "אנג תונג"],
  "koh-phangan": ["phangan", "full moon", "帕岸", "พะงัน", "панган", "פנגן"],
  airport: ["airport", "lotnisk", "flughafen", "аэропорт", "机场", "สนามบิน", "שדה התעופה", "usm"],
  nathon: ["nathon", "ferry", "prom", "fähre", "паром", "渡轮", "เฟอร์รี่", "מעבורת", "donsak"],
};
const PRACTICAL: [number, string[]][] = [
  [0, ["dolecie", "dojecha", "jak się dostać", "get there", "flight", "anreise", "flug", "добраться", "如何抵达", "怎么去", "เดินทางมา", "איך מגיעים"]],
  [1, ["pogod", "weather", "wetter", "погод", "天气", "สภาพอากาศ", "อากาศ", "מזג", "deszcz", "rain", "regen", "дожд"]],
  [2, ["poruszać", "taxi", "taksów", "skuter", "scooter", "roller", "grab", "bolt", "такси", "出行", "แท็กซี่", "מונית"]],
];

/**
 * Answers simple questions about the island from the guide (used when no language model is set up,
 * and in the static preview). Returns undefined when the question is not about the island.
 */
const CATEGORY_WORDS: Partial<Record<GuideCategory, string[]>> = {
  market: ["targ", "market", "markt", "рынок", "рынк", "夜市", "集市", "ตลาด", "שוק", "walking street"],
  beach: ["plaż", "plaz", "beach", "strand", "пляж", "海滩", "หาด", "חוף"],
  temple: ["świątyn", "swiatyn", "temple", "tempel", "храм", "寺", "วัด", "מקדש"],
  trip: ["wycieczk", "trip", "ausflug", "экскурс", "поездк", "一日游", "ทริป", "טיול"],
};

export function guideAnswer(question: string, lang: Locale, page?: string): string | undefined {
  const q = question.toLowerCase();
  const t = getGuide(lang);
  const lines: string[] = [];
  // "Oferta: TIVA Lamai (Lamai)" → measure from Lamai
  const fromArea = page?.match(/\(([^)]+)\)/)?.[1];
  for (const [i, words] of PRACTICAL) if (words.some((w) => q.includes(w))) lines.push(`**${t.practical[i].title}.** ${t.practical[i].text}`);
  let hits = guidePlaces.filter((p) => [t.places[p.id].name.toLowerCase(), ...(ALIASES[p.id] ?? [])].some((w) => q.includes(w)));
  // "how far is the Big Buddha from the airport?" is about the Big Buddha
  if (hits.length > 1) hits = hits.filter((p) => p.id !== "airport");
  for (const p of hits) {
    const tx = t.places[p.id];
    const near = p.byBoat ? [] : nearestAreas(p, 2);
    const how = p.byBoat
      ? tx.reach ?? ""
      : `${p.id === "airport" ? "" : `${t.labels.fromAirport}: ${t.labels.minutes.replace("{n}", String(minutesFromAirport(p)))}. `}${t.labels.fromAreas}: ${near.map((n) => `${n.area} ${t.labels.minutes.replace("{n}", String(n.min))}`).join(", ")}.`;
    lines.push(`**${tx.name}.** ${tx.what} ${tx.why}${tx.tip ? ` ${tx.tip}` : ""}\n${how}`);
    if (lines.length >= 2) break;
  }
  if (!lines.length) {
    // a kind of place ("the nearest night market", "beaches"): the closest ones, from the offer in view if any
    const cat = (Object.keys(CATEGORY_WORDS) as GuideCategory[]).find((c) => CATEGORY_WORDS[c]!.some((w) => q.includes(w)));
    if (cat) {
      const list = guidePlaces
        .filter((p) => p.cat === cat)
        .map((p) => {
          const near = nearestAreas(p, 7);
          const ref = (fromArea && near.find((n) => n.area === fromArea)) || near[0];
          return { p, ref };
        })
        .sort((a, b) => (a.p.byBoat ? 1 : 0) - (b.p.byBoat ? 1 : 0) || (a.ref?.min ?? 99) - (b.ref?.min ?? 99))
        .slice(0, 3);
      for (const { p, ref } of list) {
        const tx = t.places[p.id];
        const how = p.byBoat || !ref ? tx.reach ?? "" : `${ref.area}: ${t.labels.minutes.replace("{n}", String(ref.min))}.`;
        lines.push(`- **${tx.name}** — ${tx.why}${tx.tip ? ` ${tx.tip}` : ""} ${how}`);
      }
    }
  }
  return lines.length ? lines.join("\n\n") : undefined;
}

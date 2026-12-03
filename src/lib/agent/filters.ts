/**
 * Tidehouses Agent — what the client is looking for.
 * No project data here, so the chat can import it without loading the whole catalog.
 */
import type { Locale } from "@/i18n/config";
import { bedroomsLabel, formatThbShort } from "@/lib/format";
import { agentText } from "./text";

/** Approximate PLN/THB rate used only to read budgets typed in złoty (the brochures use 0.116–0.1164). */
export const PLN_PER_THB = 0.116;

export type ViewWish = "sea" | "pool";

export interface AgentFilters {
  budgetMin?: number;
  budgetMax?: number;
  areas?: string[];
  view?: ViewWish;
  bedroomsMin?: number;
  freehold?: boolean;
  kind?: "villa" | "apartment";
}

export const budgetOptions = [
  { id: "b4", label: "do 4 mln THB", hint: "ok. 460 tys. zł", max: 4_000_000 },
  { id: "b6", label: "4–6 mln THB", hint: "ok. 460–700 tys. zł", min: 4_000_000, max: 6_000_000 },
  { id: "b8", label: "6–8 mln THB", hint: "ok. 700–930 tys. zł", min: 6_000_000, max: 8_000_000 },
  { id: "b8p", label: "od 8 mln THB", hint: "ok. 930 tys. zł i więcej", min: 8_000_000 },
] as { id: string; label: string; hint: string; min?: number; max?: number }[];

export const bedroomOptions = [
  { value: 1, label: "Od 1 sypialni" },
  { value: 2, label: "Od 2 sypialni" },
  { value: 3, label: "Od 3 sypialni" },
];

/** Local spellings of the area names, so "Ламай", "ละไม" or "拉迈" find Lamai. */
const AREA_ALIASES: Record<string, string[]> = {
  Lamai: ["лама", "למאי", "ละไม", "拉迈"],
  Maenam: ["маенам", "менам", "מאנאם", "แม่น้ำ", "湄南"],
  Bangrak: ["банграк", "בנגרק", "บางรัก", "邦拉"],
  Bophut: ["бопхут", "בופוט", "บ่อผุด", "波普"],
  Chaweng: ["чавенг", "צ'אוונג", "เฉวง", "查汶"],
  "Plai Laem": ["плай лаем", "ปลายแหลม"],
  "Thong Krut": ["тонг крут", "ท้องกรูด"],
};

function amount(raw: string, unit: string, currency: string | undefined, lang: Locale): number {
  const n = parseFloat(raw.replace(",", "."));
  const mult = /mln|mil|mio|млн|милл|מיליון|ล้าน|^m$/.test(unit) ? 1_000_000 : /tys|тыс|אלף|พัน|^k$/.test(unit) ? 1_000 : 1;
  const value = n * mult;
  let cur = currency;
  if (!cur) {
    // Polish buyers usually say "1 mln" or "600 tys." meaning złoty; THB budgets run into several millions.
    cur = lang === "pl" && (mult === 1_000 || (mult === 1_000_000 && n <= 2)) ? "pln" : "thb";
  }
  return /z[łl]|pln|eur/.test(cur) ? Math.round(value / PLN_PER_THB) : value;
}

/** Reads filters from free text (Polish, English, German, Russian, Hebrew, Thai, Chinese). */
export function parseQuery(text: string, areas: string[], lang: Locale = "pl"): AgentFilters {
  const t = text.toLowerCase();
  const f: AgentFilters = {};

  const money =
    /(do|max|maks|poniżej|below|under|up to|bis|unter|до|не более|עד|ไม่เกิน|od|from|min|powyżej|above|ab|über|от|מ-?|ตั้งแต่)?\s*(\d+(?:[.,]\d+)?)\s*(mln|mil\w*|mio\.?|млн\.?|миллион\w*|מיליון|ล้าน|m(?=\s*(?:thb|bat|baht))|tys\.?|тыс\.?|k)(?![a-ząćęłńóśźżа-я])\.?\s*(thb|bat\w*|baht|бат\w*|באט|บาท|z[łl]\w*|pln)?/g;
  for (const m of t.matchAll(money)) {
    const value = amount(m[2], m[3].replace(".", ""), m[4], lang);
    const dir = m[1] ?? "";
    if (/^(od|from|min|powyżej|above|ab|über|от|מ-?|ตั้งแต่)$/.test(dir)) f.budgetMin = value;
    else f.budgetMax = value;
  }
  // Chinese: "800万泰铢以内", "预算500万以上" — 万 = 10 000, the direction comes after the number
  for (const m of t.matchAll(/(\d+(?:\.\d+)?)\s*(千万|百万|万)\s*(?:泰铢|铢|thb)?\s*(以内|以下|以上|起)?/g)) {
    const value = parseFloat(m[1]) * (m[2] === "千万" ? 10_000_000 : m[2] === "百万" ? 1_000_000 : 10_000);
    if (m[3] === "以上" || m[3] === "起") f.budgetMin = value;
    else f.budgetMax = value;
  }

  if (/widok\w* na morze|sea ?view|\bsea\b|ocean|morze|meerblick|\bmeer|мор[еяю]|נוף לים|\bים\b|ทะเล|海景|看海/.test(t)) f.view = "sea";
  else if (/widok\w* na basen|pool ?view|basen|pool|бассейн|בריכה|สระ|泳池/.test(t)) f.view = "pool";

  const found = areas.filter((a) => t.includes(a.toLowerCase()) || (AREA_ALIASES[a] ?? []).some((alias) => t.includes(alias)));
  if (found.length) f.areas = found;

  if (/freehold|pełn\w* własno|na własność|фрихолд|собственност|בעלות מלאה|ฟรีโฮลด์|กรรมสิทธิ์|永久产权|产权/.test(t)) f.freehold = true;

  const bed = t.match(/(\d)\s*(sypial|bed|br\b|pokoj|pokój|schlafzimmer|спал|комнат|חדרי? שינה|ห้องนอน|间?卧|房)/);
  if (bed) f.bedroomsMin = Number(bed[1]);
  else {
    const zhBed = t.match(/([一二两三四])\s*(?:间)?(?:卧|房)/);
    if (zhBed) f.bedroomsMin = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4 }[zhBed[1] as "一"];
  }

  if (/\bwill\w*|\bdom\b|\bdomu\b|\bhouse|\bvilla|\bhaus|вилл|\bдом|וילה|בית|วิลล่า|บ้าน|别墅/.test(t)) f.kind = "villa";
  else if (/apartament|mieszkan|condo|apartment|wohnung|studio|kawalerk|квартир|апартамент|студи|דירה|คอนโด|อพาร์ต|公寓/.test(t)) f.kind = "apartment";

  return f;
}

export function mergeFilters(base: AgentFilters, next: AgentFilters): AgentFilters {
  const merged: AgentFilters = { ...base };
  for (const [k, v] of Object.entries(next)) {
    if (v !== undefined && !(Array.isArray(v) && v.length === 0)) (merged as Record<string, unknown>)[k] = v;
  }
  return merged;
}

export function describeFilters(f: AgentFilters, lang: Locale = "pl"): string[] {
  const t = agentText[lang];
  const money = (v: number) => formatThbShort(v, lang);
  const out: string[] = [];
  if (f.budgetMin && f.budgetMax) out.push(t.budgetRange(money(f.budgetMin), money(f.budgetMax)));
  else if (f.budgetMax) out.push(t.budgetMax(money(f.budgetMax)));
  else if (f.budgetMin) out.push(t.budgetMin(money(f.budgetMin)));
  if (f.areas?.length) out.push(f.areas.join(" / "));
  if (f.view === "sea") out.push(t.sea);
  if (f.view === "pool") out.push(t.pool);
  if (f.bedroomsMin !== undefined) out.push(f.bedroomsMin === 0 ? t.anyBedrooms : t.minBedrooms(bedroomsLabel(f.bedroomsMin, lang)));
  if (f.freehold) out.push(t.freeholdWord);
  if (f.kind) out.push(f.kind === "villa" ? t.villa : t.apartment);
  return out;
}

export function hasFilters(f: AgentFilters) {
  return describeFilters(f).length > 0;
}

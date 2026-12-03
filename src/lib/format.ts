import type { Locale } from "@/i18n/config";
import type { Money } from "@/types/project";
import { exchangeRates, type RateCurrency } from "@/content/rates.generated";

const NBSP = " ";

const separators: Record<Locale, { thousands: string; decimal: string }> = {
  pl: { thousands: NBSP, decimal: "," },
  en: { thousands: ",", decimal: "." },
  de: { thousands: ".", decimal: "," },
  ru: { thousands: NBSP, decimal: "," },
  he: { thousands: ",", decimal: "." },
  th: { thousands: ",", decimal: "." },
  zh: { thousands: ",", decimal: "." },
};

/** Thousands grouping per language (Polish: non-breaking space, also for 4-digit numbers). */
function group(value: number, lang: Locale = "pl") {
  const { thousands, decimal } = separators[lang];
  const rounded = Math.round(value * 100) / 100;
  const [int, dec] = String(Math.abs(rounded)).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
  return `${rounded < 0 ? "-" : ""}${grouped}${dec ? `${decimal}${dec.padEnd(2, "0")}` : ""}`;
}

export function formatThb(value: number, lang: Locale = "pl") {
  return `${group(value, lang)}${NBSP}THB`;
}

export function formatPln(value: number) {
  return `${group(value)}${NBSP}PLN`;
}

/** Second currency shown next to THB in each language. Thai shows THB only. */
export const localCurrency: Partial<Record<Locale, RateCurrency>> = {
  pl: "PLN",
  en: "USD",
  de: "EUR",
  ru: "RUB",
  he: "ILS",
  zh: "CNY",
};

/** Keeps 3 significant digits: 427 958 → 428 000, 9 876 → 9 880. */
function roughly(value: number) {
  if (value < 100) return Math.round(value);
  const step = 10 ** (Math.floor(Math.log10(value)) - 2);
  return Math.round(value / step) * step;
}

/**
 * THB converted to the language's currency at the current rate (src/content/rates.generated.ts):
 * "ok. 428 000 PLN", "approx. $109,000", "ca. 99.700 €", "≈ 8 940 000 ₽", "כ־362,000 ₪", "约 72.5万元".
 * Empty for Thai, for "price on request" (Infinity) and for missing values.
 */
export function formatLocalApprox(thb: number | undefined, lang: Locale = "pl") {
  const cur = localCurrency[lang];
  if (!cur || !thb || !Number.isFinite(thb)) return "";
  const v = roughly(thb * exchangeRates.perThb[cur]);
  switch (lang) {
    case "pl":
      return `ok.${NBSP}${group(v, lang)}${NBSP}PLN`;
    case "en":
      return `approx.${NBSP}$${group(v, lang)}`;
    case "de":
      return `ca.${NBSP}${group(v, lang)}${NBSP}€`;
    case "ru":
      return `≈${NBSP}${group(v, lang)}${NBSP}₽`;
    case "he":
      return `כ־${group(v, lang)}${NBSP}₪`;
    case "zh":
      return v >= 10_000 ? `约${NBSP}${String(Math.round(v / 1000) / 10)}万元` : `约${NBSP}${group(v, lang)}元`;
    default:
      return "";
  }
}

/** "30.11.2026" style date of the exchange rates, per language. */
export function ratesDate(lang: Locale = "pl") {
  const [y, m, d] = exchangeRates.date.split("-");
  if (lang === "en" || lang === "zh" || lang === "th") return `${y}-${m}-${d}`;
  return `${d}.${m}.${y}`;
}

const millions: Record<Locale, string> = { pl: "mln", en: "M", de: "Mio.", ru: "млн", he: "מיליון", th: "ล้าน", zh: "" };

/** "2,99 mln THB" / "2.99M THB" / "2,99 Mio. THB" / "299万 THB" */
export function formatThbShort(value: number, lang: Locale = "pl") {
  if (lang === "zh" && value >= 10_000) {
    const wan = Math.round((value / 10_000) * 10) / 10;
    return `${String(wan)}万${NBSP}THB`;
  }
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    let str = m.toFixed(m >= 10 ? 1 : 2).replace(/\.?0+$/, "");
    if (separators[lang].decimal === ",") str = str.replace(".", ",");
    return lang === "en" ? `${str}M${NBSP}THB` : `${str}${NBSP}${millions[lang]}${NBSP}THB`;
  }
  return formatThb(value, lang);
}

export function formatArea(value: number, lang: Locale = "pl") {
  return `${group(value, lang)}${NBSP}m²`;
}

export function formatInt(value: number, lang: Locale = "pl") {
  return group(Math.round(value), lang);
}

export function moneyLabel(m: Money, lang: Locale = "pl") {
  return { thb: formatThb(m.thb, lang), local: formatLocalApprox(m.thb, lang) };
}

const studio: Record<Locale, string> = { pl: "Studio", en: "Studio", de: "Studio", ru: "Студия", he: "סטודיו", th: "สตูดิโอ", zh: "开间" };

export function bedroomsLabel(n: number, lang: Locale = "pl") {
  if (n === 0) return studio[lang];
  if (lang === "en") return n === 1 ? "1 bedroom" : `${n} bedrooms`;
  if (lang === "de") return `${n} Schlafzimmer`;
  if (lang === "ru") return `${n} ${n === 1 ? "спальня" : n < 5 ? "спальни" : "спален"}`;
  if (lang === "he") return n === 1 ? "חדר שינה 1" : `${n} חדרי שינה`;
  if (lang === "th") return `${n} ห้องนอน`;
  if (lang === "zh") return `${n}间卧室`;
  if (n === 1) return "1 sypialnia";
  return `${n} sypialnie`;
}

const joiners: Record<Locale, string> = { pl: " lub ", en: " or ", de: " oder ", ru: " или ", he: " או ", th: " หรือ ", zh: "或" };

/** Local names of the two forms of ownership; Latin languages keep the English terms. */
const ownershipWords: Partial<Record<Locale, Record<"freehold" | "leasehold", string>>> = {
  ru: { freehold: "фрихолд", leasehold: "лизхолд" },
  th: { freehold: "ฟรีโฮลด์", leasehold: "ลีสโฮลด์" },
  zh: { freehold: "永久产权", leasehold: "租赁产权" },
};

/** "Freehold lub leasehold" — first word capitalised, rest lower-case. */
export function ownershipLabel(list: readonly ("freehold" | "leasehold")[], lang: Locale = "pl") {
  const words = ownershipWords[lang];
  return list
    .map((o, i) => {
      const w = words ? words[o] : o;
      return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
    })
    .join(joiners[lang]);
}

export { group as groupDigits };

import { defaultLocale, type Locale } from "./config";
import { de } from "./dictionaries/de";
import { en } from "./dictionaries/en";
import { heDict } from "./dictionaries/he";
import { pl, type Dictionary } from "./dictionaries/pl";
import { ruDict } from "./dictionaries/ru";
import { thDict } from "./dictionaries/th";
import { zhDict } from "./dictionaries/zh";

const dictionaries: Record<Locale, Dictionary> = { pl, en, de, ru: ruDict, he: heDict, th: thDict, zh: zhDict };

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
export * from "./config";

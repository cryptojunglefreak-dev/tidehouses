"use client";

import { createContext, useContext, useEffect } from "react";
import { htmlLang, textDir, type Locale } from "./config";
import { getDictionary } from "./index";

const LangContext = createContext<Locale>("pl");

export function LangProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  // Keeps <html lang> right after client-side switches between language layouts.
  useEffect(() => {
    document.documentElement.lang = htmlLang[lang];
    document.documentElement.dir = textDir[lang];
  }, [lang]);
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Current language in client components. */
export function useLang() {
  return useContext(LangContext);
}

/** Interface strings of the current language in client components. */
export function useT() {
  return getDictionary(useContext(LangContext));
}

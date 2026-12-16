"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Language } from "@/lib/i18n";

// Change to true to restore the Arabic language option.
export const ENABLE_ARABIC: boolean = false;

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [preferredLanguage, setPreferredLanguage] = useState<Language>("en");
  const language: Language = ENABLE_ARABIC ? preferredLanguage : "en";
  const setLanguage = (lang: Language) => setPreferredLanguage(ENABLE_ARABIC ? lang : "en");

  useEffect(() => {
    if (!ENABLE_ARABIC) return;
    // Check if there's a saved language preference
    const saved = localStorage.getItem("skyline-language") as Language;
    if (saved && (saved === "en" || saved === "ar")) {
      setPreferredLanguage(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("skyline-language", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const dir: "ltr" | "rtl" = language === "ar" ? "rtl" : "ltr";

const value: LanguageContextType = {
  language,
  setLanguage,
  t: translations[language],
  dir,
};

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

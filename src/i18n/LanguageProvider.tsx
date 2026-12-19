"use client";

// Makes the chosen language available to every screen.
// Screens call useT() to get the text in the current language, e.g.
//   const t = useT();   ...   <button>{t.randomizer.nextOne}</button>

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { STRINGS, type Strings } from "./strings";
import { writeLanguageCookie, type Language } from "./language";

type LanguageContextValue = {
  lang: Language;
  setLanguage: (lang: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLanguage: () => {},
});

// `initial` comes from the cookie, read on the server in layout.tsx.
export function LanguageProvider({ initial, children }: { initial: Language; children: ReactNode }) {
  const [lang, setLang] = useState<Language>(initial);
  const setLanguage = useCallback((next: Language) => {
    writeLanguageCookie(next);
    document.documentElement.lang = next; // tells the browser which language the page is in
    setLang(next);
  }, []);
  return (
    <LanguageContext.Provider value={{ lang, setLanguage }}>{children}</LanguageContext.Provider>
  );
}

// The current language and a way to change it.
export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

// All the text for the current language.
export function useT(): Strings {
  return STRINGS[useContext(LanguageContext).lang];
}

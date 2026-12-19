"use client";

// Owner page only: EN | TH switch, to check both languages without running a
// test. Participants choose their language on the welcome screen instead.

import { useLanguage } from "@/i18n/LanguageProvider";
import { LANGUAGES } from "@/i18n/language";

export default function LanguageSwitch() {
  const { lang, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label="Language" className="flex gap-2">
      {LANGUAGES.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLanguage(l)}
          aria-pressed={lang === l}
          className={`rounded-full border px-4 py-2 text-sm font-semibold ${
            lang === l ? "border-accent bg-accent text-white" : "border-stone-300 bg-white text-stone-800"
          }`}
        >
          {l === "en" ? "EN" : "TH"}
        </button>
      ))}
    </div>
  );
}

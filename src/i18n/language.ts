// Which language the app shows: English or Thai.
//
// The choice is saved in a small browser cookie ("kinrai-lang"). A cookie is
// used (not localStorage) because the server can read it too, so every page
// arrives already in the right language, without flashing English first.

export type Language = "en" | "th";
export const LANGUAGES: Language[] = ["en", "th"];

export const LANG_COOKIE = "kinrai-lang";

// Anything that isn't exactly "th" means English (the default).
export function parseLanguage(value: unknown): Language {
  return value === "th" ? "th" : "en";
}

// Browser only: the language currently saved in the cookie.
export function readLanguageCookie(): Language {
  if (typeof document === "undefined") return "en";
  const match = document.cookie.match(/(?:^|;\s*)kinrai-lang=([^;]*)/);
  return parseLanguage(match?.[1]);
}

// Browser only: save the language for a year, for the whole site.
export function writeLanguageCookie(lang: Language): void {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

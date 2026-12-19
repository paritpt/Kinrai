// Discovery's search, filter and sort rules, kept apart from the screen.
// Think of it as one SQL query:
//   SELECT * FROM restaurants
//   WHERE <every search word appears in name/cuisine/area>
//     AND <cuisine matches> AND budget_min <= X
//   ORDER BY rating DESC, review_count DESC
// Rating is shown and used for sorting, but is not a filter (owner decision:
// every restaurant in the list is meant to be worth checking).

import { fitsBudget } from "@/features/restaurants/budget";
import { STRINGS, type Strings } from "@/i18n/strings";
import type { CuisineLabel, Restaurant } from "@/types/restaurant";

export type DiscoveryFilters = {
  query: string;
  cuisine: CuisineLabel | "any";
  budgetMax: number | null; // null = any
};

// Make text easy to compare: lower case, no accents ("Sō" -> "so"),
// and no spaces or punctuation ("Khao-Sō-i" -> "khaosoi").
// Thai letters are kept (Thai tone marks are dropped on both sides, so
// typing with or without them still matches).
function simplify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{M}\p{N}]/gu, "");
}

// True if EVERY word typed appears somewhere in the name, cuisine or area.
// Cuisine is searched in English AND Thai, so "อาหารเหนือ" finds Northern Thai.
// "japanese ari" -> Japanese restaurants in Ari. Empty search matches all.
export function matchesSearch(r: Restaurant, query: string): boolean {
  const words = query.split(/\s+/).map(simplify).filter(Boolean);
  if (words.length === 0) return true;
  const cuisineTh = r.cuisine.map((c) => STRINGS.th.cuisines[c]);
  const haystack = simplify([r.name, ...r.cuisine, ...cuisineTh, r.area].join(" "));
  return words.every((w) => haystack.includes(w));
}

export function findRestaurants(all: Restaurant[], f: DiscoveryFilters): Restaurant[] {
  return all
    .filter(
      (r) =>
        matchesSearch(r, f.query) &&
        (f.cuisine === "any" || r.cuisine.includes(f.cuisine)) &&
        fitsBudget(r, f.budgetMax),
    )
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
}

// "Why it matches": built ONLY from the filters and search actually in use.
export function discoveryMatchReasons(r: Restaurant, f: DiscoveryFilters, t: Strings): string[] {
  const reasons: string[] = [];
  if (f.query.trim() && matchesSearch(r, f.query)) {
    reasons.push(t.reasons.search(f.query.trim()));
  }
  if (f.cuisine !== "any" && r.cuisine.includes(f.cuisine)) {
    reasons.push(t.reasons.cuisine(t.cuisines[f.cuisine]));
  }
  if (f.budgetMax !== null && fitsBudget(r, f.budgetMax)) {
    reasons.push(t.reasons.budget(f.budgetMax));
  }
  return reasons;
}

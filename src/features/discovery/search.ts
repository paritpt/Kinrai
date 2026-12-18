// Discovery's search, filter and sort rules, kept apart from the screen.
// Think of it as one SQL query:
//   SELECT * FROM restaurants
//   WHERE <every search word appears in name/cuisine/area>
//     AND <cuisine matches> AND budget_min <= X AND rating >= Y
//   ORDER BY rating DESC, review_count DESC

import { fitsBudget } from "@/features/restaurants/budget";
import type { CuisineLabel, Restaurant } from "@/types/restaurant";

export type DiscoveryFilters = {
  query: string;
  cuisine: CuisineLabel | "any";
  budgetMax: number | null; // null = any
  minRating: number | null; // null = any
};

export const RATING_OPTIONS = [
  { id: "any", label: "Any", min: null },
  { id: "4.0", label: "4.0+", min: 4.0 },
  { id: "4.5", label: "4.5+", min: 4.5 },
] as const;

// Make text easy to compare: lower case, no accents ("Sō" -> "so"),
// and no spaces or punctuation ("Khao-Sō-i" -> "khaosoi").
function simplify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]/g, "");
}

// True if EVERY word typed appears somewhere in the name, cuisine or area.
// "japanese ari" -> Japanese restaurants in Ari. Empty search matches all.
export function matchesSearch(r: Restaurant, query: string): boolean {
  const words = query.split(/\s+/).map(simplify).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = simplify([r.name, ...r.cuisine, r.area].join(" "));
  return words.every((w) => haystack.includes(w));
}

export function findRestaurants(all: Restaurant[], f: DiscoveryFilters): Restaurant[] {
  return all
    .filter(
      (r) =>
        matchesSearch(r, f.query) &&
        (f.cuisine === "any" || r.cuisine.includes(f.cuisine)) &&
        fitsBudget(r, f.budgetMax) &&
        (f.minRating === null || r.rating >= f.minRating),
    )
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
}

// "Why it matches": built ONLY from the filters and search actually in use.
export function discoveryMatchReasons(r: Restaurant, f: DiscoveryFilters): string[] {
  const reasons: string[] = [];
  if (f.query.trim() && matchesSearch(r, f.query)) {
    reasons.push(`Matches your search "${f.query.trim()}"`);
  }
  if (f.cuisine !== "any" && r.cuisine.includes(f.cuisine)) {
    reasons.push(`${f.cuisine}, as you chose`);
  }
  if (f.budgetMax !== null && fitsBudget(r, f.budgetMax)) {
    reasons.push(`Meals start within your budget (up to ฿${f.budgetMax.toLocaleString("en-US")})`);
  }
  if (f.minRating !== null && r.rating >= f.minRating) {
    reasons.push(`Rated ${r.rating.toFixed(1)}, meets your ${f.minRating.toFixed(1)}+ minimum`);
  }
  return reasons;
}

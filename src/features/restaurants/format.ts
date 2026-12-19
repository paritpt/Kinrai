// Small helpers that turn restaurant numbers into readable text, in the
// current language (`t` = the text for that language, from useT()).
// They only change how values LOOK, never the values themselves.

import type { Strings } from "@/i18n/strings";
import type { Language } from "@/i18n/language";
import type { Restaurant, RestaurantDetails } from "@/types/restaurant";

// 200, 400 -> "฿200–400". A supplied range starting at 1 (e.g. "1–200")
// reads better as "Up to ฿200" / "ไม่เกิน ฿200".
export function formatBudget(r: Restaurant, t: Strings): string {
  if (r.budgetMin <= 1) return t.restaurant.upTo(r.budgetMax);
  return `฿${r.budgetMin.toLocaleString("en-US")}–${r.budgetMax.toLocaleString("en-US")}`;
}

// 4.6 -> "4.6"  (always one decimal place)
export function formatRating(r: Restaurant): string {
  return r.rating.toFixed(1);
}

// 23459 -> "23,459 reviews" / "23,459 รีวิว"
export function formatReviews(r: Restaurant, t: Strings): string {
  return t.restaurant.reviews(r.reviewCount);
}

// ["Thai"] -> "Thai" / "อาหารไทย";  several labels are joined with " · "
export function formatCuisine(r: Restaurant, t: Strings): string {
  return r.cuisine.map((c) => t.cuisines[c]).join(" · ");
}

// Menu highlights and review themes in the current language.
// Thai uses the reviewed translation file; it always has the same lines.
export function detailLists(
  r: Restaurant,
  lang: Language,
): Pick<RestaurantDetails, "menuHighlights" | "goodThemes" | "watchOuts"> {
  return lang === "th" && r.detailsTh ? r.detailsTh : r.details;
}

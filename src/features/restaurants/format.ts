// Small helpers that turn restaurant numbers into readable text.
// They only change how values LOOK, never the values themselves.

import type { Restaurant } from "@/types/restaurant";

// 200, 400 -> "฿200–400". A supplied range starting at 1 (e.g. "1–200")
// reads better as "Up to ฿200".
export function formatBudget(r: Restaurant): string {
  if (r.budgetMin <= 1) return `Up to ฿${r.budgetMax.toLocaleString("en-US")}`;
  return `฿${r.budgetMin.toLocaleString("en-US")}–${r.budgetMax.toLocaleString("en-US")}`;
}

// 4.6 -> "4.6"  (always one decimal place)
export function formatRating(r: Restaurant): string {
  return r.rating.toFixed(1);
}

// 23459 -> "23,459 reviews"
export function formatReviews(r: Restaurant): string {
  return `${r.reviewCount.toLocaleString("en-US")} reviews`;
}

// ["Thai"] -> "Thai";  several labels are joined with " · "
export function formatCuisine(r: Restaurant): string {
  return r.cuisine.join(" · ");
}

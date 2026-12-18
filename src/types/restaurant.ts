// What a restaurant record looks like.
// Think of this like a SQL table definition: every restaurant must have
// these columns, with these kinds of values.

// The five supported areas. A restaurant's area must be one of these exactly.
export const AREAS = [
  "Siam–Chidlom",
  "Ari",
  "Asok–Phrom Phong",
  "Silom–Sathorn",
  "Old Town",
] as const;

// The cuisine labels agreed with the product owner on 2026-12-18.
export const CUISINE_LABELS = [
  "Thai",
  "Northern Thai",
  "Isan (Northeastern Thai)",
  "Thai-Chinese",
  "Japanese",
  "Italian",
  "Middle Eastern",
  "Seafood",
  "Hot pot / Shabu",
  "Café / Breakfast",
] as const;

// "Area" means: one of the values in AREAS above (like a SQL CHECK constraint).
export type Area = (typeof AREAS)[number];
export type CuisineLabel = (typeof CUISINE_LABELS)[number];

export type Restaurant = {
  id: string; // short unique key, e.g. "pasta-ama-siam-center"
  name: string; // as supplied by the product owner
  area: Area;
  rating: number; // as supplied (not independently verified)
  reviewCount: number; // as supplied (not independently verified)
  budgetMin: number; // THB, lower end of the supplied budget range
  budgetMax: number; // THB, upper end of the supplied budget range
  hours: string; // opening hours text exactly as supplied, e.g. "9:00–3:00"
  cuisine: CuisineLabel[]; // only owner-verified labels go here
  cuisineStatus: "verified";
  // Unknown details (address, coordinates, menu, images) are deliberately
  // not included until they are supplied or verified.
};

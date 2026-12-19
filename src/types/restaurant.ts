// What a restaurant record looks like.
// Think of this like a SQL table definition: every restaurant must have
// these columns, with these kinds of values.

// The five real Bangkok areas.
export const REAL_AREAS = [
  "Siam–Chidlom",
  "Ari",
  "Asok–Phrom Phong",
  "Silom–Sathorn",
  "Old Town",
] as const;

// A made-up area that holds ALL made-up restaurants (owner decision), so
// nobody mistakes them for real places.
export const MOCK_AREA = "Mountain of Madness";

// Every allowed area. A restaurant's area must be one of these exactly.
export const AREAS = [...REAL_AREAS, MOCK_AREA] as const;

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

// Menu highlights and review themes.
//   "web-reviews" = summarised from public reviews (real places, approximate)
//   "made-up"     = invented, for made-up places
//   "not-found"   = nothing reliable found; the screen shows "not available"
export type RestaurantDetails = {
  source: "web-reviews" | "made-up" | "not-found";
  menuHighlights: string[];
  goodThemes: string[]; // what people like
  watchOuts: string[]; // common complaints
  sources: string[]; // web pages used (real places only)
};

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
  isMock?: boolean; // true = made-up restaurant for the prototype, not a real place
  details: RestaurantDetails; // menu and review themes (from restaurant-details.json)
  // The same lists translated to Thai (restaurant-details.th.json), or null
  // when there is nothing to translate ("not-found" places).
  detailsTh: Pick<RestaurantDetails, "menuHighlights" | "goodThemes" | "watchOuts"> | null;
  // Unknown details (address, coordinates, menu, images) are deliberately
  // not included until they are supplied or verified.
};

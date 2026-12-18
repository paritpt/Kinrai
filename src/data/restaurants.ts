// The ONE place the app gets restaurant data from.
// Every screen calls getRestaurants() instead of reading the JSON file directly.
// Later, if we switch to Google Places, only this file needs to change.

import rawRestaurants from "./restaurants.json";
import {
  AREAS,
  CUISINE_LABELS,
  type Area,
  type CuisineLabel,
  type Restaurant,
} from "@/types/restaurant";

// Check one record has every field with a sensible value.
// Like running a SQL CHECK on each row: if something is wrong (a typo in an
// area name, a missing rating), we stop with a clear message instead of
// showing broken data to a participant.
function checkRestaurant(r: (typeof rawRestaurants)[number]): Restaurant {
  const problem = (msg: string) => {
    throw new Error(`restaurants.json: "${r.name}" ${msg}`);
  };
  if (!AREAS.includes(r.area as Area)) problem(`has unknown area "${r.area}"`);
  if (r.rating < 0 || r.rating > 5) problem(`has rating outside 0–5`);
  if (r.reviewCount < 0) problem(`has a negative review count`);
  if (r.budgetMin > r.budgetMax) problem(`has budgetMin above budgetMax`);
  if (r.cuisineStatus !== "verified") problem(`has unverified cuisine`);
  for (const c of r.cuisine) {
    if (!CUISINE_LABELS.includes(c as CuisineLabel)) {
      problem(`has unknown cuisine "${c}"`);
    }
  }
  return r as Restaurant;
}

// Run the check once, when the app loads.
const restaurants: Restaurant[] = rawRestaurants.map(checkRestaurant);

// Also make sure no two restaurants share an id (like a PRIMARY KEY).
const ids = new Set(restaurants.map((r) => r.id));
if (ids.size !== restaurants.length) {
  throw new Error("restaurants.json: two restaurants share the same id");
}

// Returns all restaurants. Callers do their own filtering.
export function getRestaurants(): Restaurant[] {
  return restaurants;
}

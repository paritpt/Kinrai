// The ONE place the app gets restaurant data from.
// Every screen calls getRestaurants() instead of reading the JSON file directly.
// Later, if we switch to Google Places, only this file needs to change.

import rawRestaurants from "./restaurants.json"; // the 20 real, owner-supplied restaurants
import rawMockRestaurants from "./mock-restaurants.json"; // made-up ones (isMock: true)
import {
  AREAS,
  CUISINE_LABELS,
  MOCK_AREA,
  type Area,
  type CuisineLabel,
  type Restaurant,
} from "@/types/restaurant";

// Check one record has every field with a sensible value.
// Like running a SQL CHECK on each row: if something is wrong (a typo in an
// area name, a missing rating), we stop with a clear message instead of
// showing broken data to a participant.
function checkRestaurant(r: (typeof rawRestaurants)[number] & { isMock?: boolean }): Restaurant {
  const problem = (msg: string) => {
    throw new Error(`restaurants.json: "${r.name}" ${msg}`);
  };
  if (!AREAS.includes(r.area as Area)) problem(`has unknown area "${r.area}"`);
  // Made-up restaurants must live in the made-up area, and real ones must not.
  if (Boolean(r.isMock) !== (r.area === MOCK_AREA)) {
    problem(`must be in "${MOCK_AREA}" if and only if it is made up`);
  }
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

// Run the check once, when the app loads. Real restaurants first, then made-up ones.
const restaurants: Restaurant[] = [...rawRestaurants, ...rawMockRestaurants].map(checkRestaurant);

// Also make sure no two restaurants share an id (like a PRIMARY KEY).
const ids = new Set(restaurants.map((r) => r.id));
if (ids.size !== restaurants.length) {
  throw new Error("restaurants.json: two restaurants share the same id");
}

// Returns all restaurants. Callers do their own filtering.
export function getRestaurants(): Restaurant[] {
  return restaurants;
}

// The ONE place the app gets restaurant data from.
// Every screen calls getRestaurants() instead of reading the JSON file directly.
// Later, if we switch to Google Places, only this file needs to change.

import rawRestaurants from "./restaurants.json"; // the 20 real, owner-supplied restaurants
import rawMockRestaurants from "./mock-restaurants.json"; // made-up ones (isMock: true)
import rawDetails from "./restaurant-details.json"; // menus and review themes, by id
import rawDetailsTh from "./restaurant-details.th.json"; // the same, translated to Thai
import {
  AREAS,
  CUISINE_LABELS,
  MOCK_AREA,
  type Area,
  type CuisineLabel,
  type Restaurant,
  type RestaurantDetails,
} from "@/types/restaurant";

// Look up the menu and review themes for one restaurant id (like a JOIN on id).
// Every restaurant must have an entry; missing lists become empty lists.
const detailsById = rawDetails.details as Record<string, Partial<RestaurantDetails>>;
function detailsFor(id: string, isMock: boolean): RestaurantDetails {
  const d = detailsById[id];
  if (!d) throw new Error(`restaurant-details.json: no entry for "${id}"`);
  if (isMock !== (d.source === "made-up")) {
    throw new Error(`restaurant-details.json: "${id}" source must be "made-up" only for made-up places`);
  }
  return {
    source: d.source ?? "not-found",
    menuHighlights: d.menuHighlights ?? [],
    goodThemes: d.goodThemes ?? [],
    watchOuts: d.watchOuts ?? [],
    sources: d.sources ?? [],
  };
}

// The Thai translation of one restaurant's lists. It must say the same thing
// as the English: same number of lines in each list (checked here), so a
// translation can't quietly add or drop a claim.
type ThaiLists = Pick<RestaurantDetails, "menuHighlights" | "goodThemes" | "watchOuts">;
const detailsThById = rawDetailsTh.details as Record<string, ThaiLists>;
function detailsThFor(id: string, en: RestaurantDetails): ThaiLists | null {
  const th = detailsThById[id];
  if (en.source === "not-found") {
    if (th) throw new Error(`restaurant-details.th.json: "${id}" has no English summary to translate`);
    return null;
  }
  if (!th) throw new Error(`restaurant-details.th.json: no Thai entry for "${id}"`);
  for (const key of ["menuHighlights", "goodThemes", "watchOuts"] as const) {
    if (th[key].length !== en[key].length) {
      throw new Error(`restaurant-details.th.json: "${id}" ${key} has ${th[key].length} lines, English has ${en[key].length}`);
    }
  }
  return th;
}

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
  const details = detailsFor(r.id, Boolean(r.isMock));
  return { ...r, details, detailsTh: detailsThFor(r.id, details) } as Restaurant;
}

// Run the check once, when the app loads. Real restaurants first, then made-up ones.
const restaurants: Restaurant[] = [...rawRestaurants, ...rawMockRestaurants].map(checkRestaurant);

// Also make sure no two restaurants share an id (like a PRIMARY KEY).
const ids = new Set(restaurants.map((r) => r.id));
if (ids.size !== restaurants.length) {
  throw new Error("restaurants.json: two restaurants share the same id");
}
// And that the details file has no entries for restaurants that don't exist.
for (const id of Object.keys(detailsById)) {
  if (!ids.has(id)) throw new Error(`restaurant-details.json: unknown id "${id}"`);
}
for (const id of Object.keys(detailsThById)) {
  if (!ids.has(id)) throw new Error(`restaurant-details.th.json: unknown id "${id}"`);
}

// Returns all restaurants. Callers do their own filtering.
export function getRestaurants(): Restaurant[] {
  return restaurants;
}

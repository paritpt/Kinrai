// The Randomizer's rules, kept separate from the screen so they are easy to
// read and check (AGENTS.md section 5: no hidden ranking, just filter + random).
//
// 1. Filter the restaurants by the chosen cuisine and budget.
// 2. Pick one at random.
// 3. "Nah, next one" removes it from the pool and picks again.
// 4. When the pool is empty, say so.

import type { Strings } from "@/i18n/strings";
import { fitsBudget } from "@/features/restaurants/budget";
import type { CuisineLabel, Restaurant } from "@/types/restaurant";

export type RandomizerChoices = {
  cuisine: CuisineLabel | "any";
  budgetMax: number | null; // null = any budget
};

// Step 1. Like:  SELECT * FROM restaurants WHERE <cuisine matches> AND budget_min <= X
export function findCandidates(all: Restaurant[], choices: RandomizerChoices): Restaurant[] {
  return all.filter(
    (r) =>
      (choices.cuisine === "any" || r.cuisine.includes(choices.cuisine)) &&
      fitsBudget(r, choices.budgetMax),
  );
}

// Step 2/3. Pick one at random and return it with the rest of the pool.
// `random` can be swapped for a fixed number when checking the logic.
export function pickOne(
  pool: Restaurant[],
  random: () => number = Math.random,
): { pick: Restaurant; rest: Restaurant[] } | null {
  if (pool.length === 0) return null;
  const index = Math.floor(random() * pool.length);
  return { pick: pool[index], rest: pool.filter((_, i) => i !== index) };
}

// "Why it matches": built ONLY from what the person actually chose.
export function matchReasons(r: Restaurant, choices: RandomizerChoices, t: Strings): string[] {
  const reasons: string[] = [];
  if (choices.cuisine !== "any" && r.cuisine.includes(choices.cuisine)) {
    reasons.push(t.reasons.cuisine(t.cuisines[choices.cuisine]));
  }
  if (choices.budgetMax !== null && fitsBudget(r, choices.budgetMax)) {
    reasons.push(t.reasons.budget(choices.budgetMax));
  }
  return reasons;
}

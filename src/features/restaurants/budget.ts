// Budget choices and the budget matching rule, shared by BOTH experiences.
//
// Rule (owner decision 2026-12-18): "Up to ฿X" matches a restaurant when the
// CHEAPEST end of its price range is ฿X or less.
// Example: Pasta Ama is ฿200–400, so it matches "Up to ฿200".
// In SQL terms:  WHERE budget_min <= X

import type { Restaurant } from "@/types/restaurant";

export type BudgetOption = {
  id: string;
  label: string;
  max: number | null; // null = any budget
};

export const BUDGET_OPTIONS: BudgetOption[] = [
  { id: "any", label: "Any", max: null },
  { id: "200", label: "Up to ฿200", max: 200 },
  { id: "400", label: "Up to ฿400", max: 400 },
  { id: "600", label: "Up to ฿600", max: 600 },
  { id: "1000", label: "Up to ฿1,000", max: 1000 },
];

export function fitsBudget(r: Restaurant, max: number | null): boolean {
  return max === null || r.budgetMin <= max;
}

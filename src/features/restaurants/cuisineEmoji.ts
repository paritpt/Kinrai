// One emoji per cuisine label, used on filter chips and restaurant cards.
// We have no real photos, so emoji add some life without inventing images.

import type { Strings } from "@/i18n/strings";
import type { CuisineLabel } from "@/types/restaurant";

export const CUISINE_EMOJI: Record<CuisineLabel, string> = {
  Thai: "🍛",
  "Northern Thai": "🍜",
  "Isan (Northeastern Thai)": "🥗",
  "Thai-Chinese": "🥟",
  Japanese: "🍣",
  Italian: "🍝",
  "Middle Eastern": "🧆",
  Seafood: "🦐",
  "Hot pot / Shabu": "🍲",
  "Café / Breakfast": "☕",
};

// The emoji for a restaurant (its first cuisine), or a plate if unknown.
export function emojiFor(cuisine: CuisineLabel[]): string {
  return cuisine.length > 0 ? CUISINE_EMOJI[cuisine[0]] : "🍽️";
}

// Chip options for a cuisine filter: "Any" plus every label with its emoji.
// The VALUE stays the English label (that's what is filtered and recorded);
// only the text on the chip is translated.
export function cuisineChipOptions(labels: readonly CuisineLabel[], t: Strings) {
  return [
    { value: "any", label: t.filters.anyCuisine },
    ...labels.map((c) => ({ value: c, label: `${CUISINE_EMOJI[c]} ${t.cuisines[c]}` })),
  ];
}

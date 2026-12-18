// A compact restaurant summary for lists (Discovery results) and for the
// Randomizer's suggestion. Tapping it opens the full detail view.
// Used by client screens only (it receives an onOpen function).

import { Star } from "@/components/icons";
import MockBadge from "@/components/MockBadge";
import {
  formatBudget,
  formatCuisine,
  formatRating,
  formatReviews,
} from "@/features/restaurants/format";
import type { Restaurant } from "@/types/restaurant";

type Props = {
  restaurant: Restaurant;
  onOpen: (restaurant: Restaurant) => void;
};

export default function RestaurantCard({ restaurant: r, onOpen }: Props) {
  return (
    // The whole card is one button, so it is easy to tap and works with keyboards.
    <button
      type="button"
      onClick={() => onOpen(r)}
      className="flex w-full flex-col gap-1 rounded-2xl border border-zinc-300 p-4 text-left active:bg-zinc-100 dark:border-zinc-700 dark:active:bg-zinc-900"
    >
      <span className="text-lg font-semibold leading-snug">
        {r.name}
        {r.isMock && <MockBadge />}
      </span>
      <span className="text-sm text-zinc-600 dark:text-zinc-400">
        {formatCuisine(r)} · {r.area}
      </span>
      <span className="flex items-center gap-3 text-sm">
        <span className="flex items-center gap-1">
          <Star />
          <span className="font-medium">{formatRating(r)}</span>
          <span className="text-zinc-600 dark:text-zinc-400">({formatReviews(r)})</span>
        </span>
        <span>{formatBudget(r)}</span>
      </span>
    </button>
  );
}

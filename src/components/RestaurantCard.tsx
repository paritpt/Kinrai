"use client";

// A compact restaurant summary for lists (Discovery results) and for the
// Randomizer's suggestion. Tapping it opens the full detail view.
// It shows the top "people like" and "watch out" theme, so people can compare
// places without opening each one (the core idea being tested in Discovery).
// Used by client screens only (it receives an onOpen function).


import { Star } from "@/components/icons";
import { emojiFor } from "@/features/restaurants/cuisineEmoji";
import { useLanguage, useT } from "@/i18n/LanguageProvider";
import {
  detailLists,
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
  const t = useT();
  const { lang } = useLanguage();
  const lists = detailLists(r, lang);
  const topGood = lists.goodThemes[0];
  const topWatchOut = lists.watchOuts[0];

  return (
    // The whole card is one button, so it is easy to tap and works with keyboards.
    <button
      type="button"
      onClick={() => onOpen(r)}
      className="flex w-full gap-3 rounded-2xl bg-white p-4 text-left shadow-sm ring-1 ring-stone-200 transition active:scale-[0.99] active:bg-stone-50"
    >
      {/* Cuisine emoji tile (stands in for a photo) */}
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-2xl"
      >
        {emojiFor(r.cuisine)}
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="text-base font-semibold leading-snug">{r.name}</span>
        <span className="text-sm text-stone-600">
          {formatCuisine(r, t)} · {r.area}
        </span>

        {/* Rating badge and budget pill */}
        <span className="flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5">
            <Star />
            <span className="font-semibold">{formatRating(r)}</span>
            <span className="text-stone-600">({formatReviews(r, t)})</span>
          </span>
          <span className="rounded-full bg-stone-100 px-2 py-0.5 font-medium text-stone-700">
            {formatBudget(r, t)}
          </span>
        </span>

        {/* Review themes at a glance */}
        {r.details.source === "not-found" ? (
          <span className="text-sm text-stone-500">{t.restaurant.notAvailableShort}</span>
        ) : (
          <span className="flex flex-col gap-1 text-sm">
            {topGood && (
              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-900">
                <span aria-hidden="true">👍 </span>
                <span className="sr-only">{t.restaurant.srPeopleLike}</span>
                {topGood}
              </span>
            )}
            {topWatchOut && (
              <span className="rounded-lg bg-amber-50 px-2 py-1 text-amber-900">
                <span aria-hidden="true">⚠️ </span>
                <span className="sr-only">{t.restaurant.srHeadsUp}</span>
                {topWatchOut}
              </span>
            )}
          </span>
        )}
      </span>
    </button>
  );
}

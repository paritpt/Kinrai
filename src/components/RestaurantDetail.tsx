"use client";

// The full restaurant detail view, shown as a full-screen panel over the
// current screen. BOTH experiences use this same component, so participants
// see identical information in each (fair comparison).
//
// Each experience adds its own buttons through `actions`
// (Randomizer: Accept / Shuffle; Discovery: "I'd choose this").

import { useEffect, useRef, type ReactNode } from "react";
import { Close, Star } from "@/components/icons";
import MockBadge from "@/components/MockBadge";
import {
  formatBudget,
  formatCuisine,
  formatRating,
  formatReviews,
} from "@/features/restaurants/format";
import type { Restaurant } from "@/types/restaurant";

type Props = {
  restaurant: Restaurant | null; // null = panel closed
  onClose: () => void;
  // Optional "why it matches" lines. Experiences must build these only from
  // the filters the person actually chose (AGENTS.md section 7).
  matchReasons?: string[];
  actions?: ReactNode;
};

export default function RestaurantDetail({ restaurant, onClose, matchReasons, actions }: Props) {
  // We use the browser's built-in <dialog>: it keeps keyboard focus inside the
  // panel and closes with the Escape key for free.
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (restaurant && !dialog.open) dialog.showModal();
    if (!restaurant && dialog.open) dialog.close();
  }, [restaurant]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose} // fires for Escape and the phone's back gesture in some browsers
      aria-labelledby="restaurant-detail-title"
      className="m-0 h-full max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-black/40 sm:m-auto sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl"
    >
      {restaurant && (
        <div className="flex min-h-full flex-col gap-6 px-5 py-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id="restaurant-detail-title" className="text-2xl font-semibold leading-tight">
              {restaurant.name}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="-mr-2 rounded-full p-2 active:bg-zinc-100 dark:active:bg-zinc-900"
            >
              <Close />
            </button>
          </div>

          {/* The known facts, as a simple label/value list. */}
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3">
            <dt className="text-zinc-600 dark:text-zinc-400">Cuisine</dt>
            <dd>{formatCuisine(restaurant)}</dd>

            <dt className="text-zinc-600 dark:text-zinc-400">Rating</dt>
            <dd className="flex items-center gap-1">
              <Star />
              <span className="font-medium">{formatRating(restaurant)}</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                ({formatReviews(restaurant)})
              </span>
            </dd>

            <dt className="text-zinc-600 dark:text-zinc-400">Budget</dt>
            <dd>{formatBudget(restaurant)} per person</dd>

            <dt className="text-zinc-600 dark:text-zinc-400">Area</dt>
            <dd>{restaurant.area}</dd>

            <dt className="text-zinc-600 dark:text-zinc-400">Hours</dt>
            <dd>{restaurant.hours}</dd>
          </dl>

          {matchReasons && matchReasons.length > 0 && (
            <section className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-900">
              <h3 className="font-medium">Why it matches</h3>
              <ul className="mt-2 list-disc pl-5 text-sm">
                {matchReasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Be honest about where the data comes from and what is missing. */}
          {restaurant.isMock ? (
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              <MockBadge /> This is a made-up restaurant for the prototype. It isn&apos;t a
              real place.
            </p>
          ) : (
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Rating, reviews, budget and hours come from a list prepared for this test and
              may not be up to date. Address, menu and photos aren&apos;t available in this
              prototype.
            </p>
          )}

          {actions && <div className="mt-auto flex flex-col gap-3">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}

"use client";

// The full restaurant detail view, shown as a full-screen panel over the
// current screen. BOTH experiences use this same component, so participants
// see identical information in each (fair comparison).
//
// Each experience adds its own buttons through `actions`
// (Randomizer: "Let's go here" / "Show me another"; Discovery: "Let's go here" / "Back to results").

import { useEffect, useRef, type ReactNode } from "react";
import { Close, Star } from "@/components/icons";
import {
  formatBudget,
  formatCuisine,
  formatRating,
  formatReviews,
} from "@/features/restaurants/format";
import type { Restaurant } from "@/types/restaurant";

// A titled bullet list, used for menu highlights and review themes.
function DetailList({ title, items, emptyText }: { title: string; items: string[]; emptyText?: string }) {
  if (items.length === 0 && !emptyText) return null;
  return (
    <section>
      <h3 className="font-medium">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-1 list-disc pl-5">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{emptyText}</p>
      )}
    </section>
  );
}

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

          {/* Menu and review themes. Same layout for every restaurant. */}
          {restaurant.details.source === "not-found" ? (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Menu highlights and review summary aren&apos;t available for this restaurant.
            </p>
          ) : (
            <>
              <DetailList title="Menu highlights" items={restaurant.details.menuHighlights} />
              <DetailList title="👍 People like" items={restaurant.details.goodThemes} />
              <DetailList
                title="⚠️ Watch out for"
                items={restaurant.details.watchOuts}
                emptyText="No common complaints found."
              />
            </>
          )}

          {/* Be honest about where the data comes from and what is missing. */}
          {/* Made-up restaurants are not labelled (owner decision): their area,
              "Mountain of Madness", already makes that clear. */}
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Rating, reviews, budget and hours come from a list prepared for this test and
            may not be up to date. Menu and review themes are short summaries and may not be
            exact. Address and photos aren&apos;t available in this prototype.
          </p>

          {actions && <div className="mt-auto flex flex-col gap-3">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}

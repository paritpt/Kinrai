"use client";

// The full restaurant detail view, shown as a full-screen panel over the
// current screen. BOTH experiences use this same component, so participants
// see identical information in each (fair comparison).
//
// Each experience adds its own buttons through `actions`
// (Randomizer: "Let's go here" / "Show me another"; Discovery: "Let's go here" / "Back to results").
// The buttons stay fixed at the bottom of the screen, within thumb reach.

import { useEffect, useRef, type ReactNode } from "react";
import { Close, Star } from "@/components/icons";
import { emojiFor } from "@/features/restaurants/cuisineEmoji";
import {
  formatBudget,
  formatCuisine,
  formatRating,
  formatReviews,
} from "@/features/restaurants/format";
import type { Restaurant } from "@/types/restaurant";

// A titled list in a white card, used for menu highlights and review themes.
// `tone` gives the box a soft colour (green for likes, amber for watch-outs).
function DetailList({
  title,
  items,
  emptyText,
  tone = "plain",
}: {
  title: string;
  items: string[];
  emptyText?: string;
  tone?: "plain" | "good" | "warn";
}) {
  if (items.length === 0 && !emptyText) return null;
  const toneClass =
    tone === "good"
      ? "bg-emerald-50 ring-emerald-200 text-emerald-950"
      : tone === "warn"
        ? "bg-amber-50 ring-amber-200 text-amber-950"
        : "bg-white ring-stone-200";
  return (
    <section className={`rounded-2xl p-4 ring-1 ${toneClass}`}>
      <h3 className="font-semibold">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-2 flex flex-col gap-1 pl-5 [list-style:disc]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-sm opacity-80">{emptyText}</p>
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
      className="m-0 h-full max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-black/40 sm:m-auto sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-3xl"
    >
      {restaurant && (
        <div className="flex min-h-full flex-col gap-4 px-5 pt-5">
          {/* Header: emoji tile, name, cuisine and area, close button */}
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-3xl"
            >
              {emojiFor(restaurant.cuisine)}
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="restaurant-detail-title" className="text-2xl font-bold leading-tight tracking-tight">
                {restaurant.name}
              </h2>
              <p className="mt-0.5 text-stone-600">
                {formatCuisine(restaurant)} · {restaurant.area}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="-mr-2 rounded-full bg-white p-2 shadow-sm ring-1 ring-stone-200 active:bg-stone-100"
            >
              <Close />
            </button>
          </div>

          {/* The known facts */}
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
            <dt className="text-stone-600">Rating</dt>
            <dd className="flex items-center gap-1">
              <Star />
              <span className="font-semibold">{formatRating(restaurant)}</span>
              <span className="text-stone-600">({formatReviews(restaurant)})</span>
            </dd>

            <dt className="text-stone-600">Budget</dt>
            <dd>{formatBudget(restaurant)} per person</dd>

            <dt className="text-stone-600">Hours</dt>
            <dd>{restaurant.hours}</dd>
          </dl>

          {matchReasons && matchReasons.length > 0 && (
            <section className="rounded-2xl bg-accent-soft p-4 ring-1 ring-orange-200">
              <h3 className="font-semibold">Why it matches</h3>
              <ul className="mt-2 flex flex-col gap-1 pl-5 text-sm [list-style:disc]">
                {matchReasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Menu and review themes. Same layout for every restaurant. */}
          {restaurant.details.source === "not-found" ? (
            <p className="rounded-2xl bg-white p-4 text-sm text-stone-600 ring-1 ring-stone-200">
              Menu highlights and review summary aren&apos;t available for this restaurant.
            </p>
          ) : (
            <>
              <DetailList title="Menu highlights" items={restaurant.details.menuHighlights} />
              <DetailList title="👍 People like" items={restaurant.details.goodThemes} tone="good" />
              <DetailList
                title="⚠️ Watch out for"
                items={restaurant.details.watchOuts}
                emptyText="No common complaints found."
                tone="warn"
              />
            </>
          )}

          {/* Be honest about where the data comes from and what is missing. */}
          {/* Made-up restaurants are not labelled (owner decision): their area,
              "Mountain of Madness", already makes that clear. */}
          <p className="text-xs text-stone-500">
            Rating, reviews, budget and hours come from a list prepared for this test and
            may not be up to date. Menu and review themes are short summaries and may not be
            exact. Address and photos aren&apos;t available in this prototype.
          </p>

          {/* Action buttons, stuck to the bottom of the screen while scrolling */}
          {actions ? (
            <div className="sticky bottom-0 -mx-5 mt-auto flex flex-col gap-2 border-t border-stone-200 bg-background/95 px-5 pb-6 pt-3 backdrop-blur">
              {actions}
            </div>
          ) : (
            <div className="pb-6" />
          )}
        </div>
      )}
    </dialog>
  );
}

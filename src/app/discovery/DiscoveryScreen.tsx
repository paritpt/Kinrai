"use client";

// Experience B: Discovery. Search + filters + a results list, all on one screen.
// Results update instantly as you type or tap a filter.

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import FilterChips from "@/components/FilterChips";
import RestaurantCard from "@/components/RestaurantCard";
import RestaurantDetail from "@/components/RestaurantDetail";
import { getRestaurants } from "@/data/restaurants";
import {
  discoveryMatchReasons,
  findRestaurants,
  RATING_OPTIONS,
  type DiscoveryFilters,
} from "@/features/discovery/search";
import { BUDGET_OPTIONS } from "@/features/restaurants/budget";
import { finishPart, isActivePart } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";
import { track } from "@/tracking/events";
import { CUISINE_LABELS, type CuisineLabel, type Restaurant } from "@/types/restaurant";

const CUISINE_OPTIONS = [
  { value: "any", label: "Any" },
  ...CUISINE_LABELS.map((c) => ({ value: c, label: c })),
];
const BUDGET_CHIP_OPTIONS = BUDGET_OPTIONS.map((b) => ({ value: b.id, label: b.label }));
const RATING_CHIP_OPTIONS = RATING_OPTIONS.map((r) => ({ value: r.id, label: r.label }));

const primaryButton = "h-12 w-full rounded-full bg-foreground font-medium text-background";
const secondaryButton = "h-12 w-full rounded-full border border-foreground font-medium";

export default function DiscoveryScreen() {
  const router = useRouter();
  const session = useStudySession();
  const inTest = isActivePart(session, "discovery");

  const [query, setQuery] = useState("");
  const [cuisineId, setCuisineId] = useState("any");
  const [budgetId, setBudgetId] = useState("any");
  const [ratingId, setRatingId] = useState("any");
  const [open, setOpen] = useState<Restaurant | null>(null); // restaurant in the detail view
  const [chosen, setChosen] = useState<Restaurant | null>(null); // demo view: after "I'd choose this"

  // Turn the chip ids into the filter values the search rules need.
  const filters: DiscoveryFilters = useMemo(
    () => ({
      query,
      cuisine: cuisineId as CuisineLabel | "any",
      budgetMax: BUDGET_OPTIONS.find((b) => b.id === budgetId)?.max ?? null,
      minRating: RATING_OPTIONS.find((r) => r.id === ratingId)?.min ?? null,
    }),
    [query, cuisineId, budgetId, ratingId],
  );
  const results = useMemo(() => findRestaurants(getRestaurants(), filters), [filters]);

  // Record what the person ends up looking at. We wait until they stop typing
  // or tapping for 0.8 seconds, so each keystroke isn't recorded separately.
  const lastQuery = useRef("");
  useEffect(() => {
    const timer = setTimeout(() => {
      const q = query.trim();
      if (q !== lastQuery.current) {
        if (q) track("search_submitted", { experience: "discovery", query: q, resultCount: results.length });
        lastQuery.current = q;
      }
      track("results_viewed", {
        experience: "discovery",
        resultCount: results.length,
        query: q,
        cuisine: cuisineId,
        budget: budgetId,
        minRating: ratingId,
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [query, cuisineId, budgetId, ratingId, results.length]);

  // A filter chip was tapped.
  function changeFilter(filterType: string, value: string, set: (v: string) => void) {
    set(value);
    track("filter_applied", { experience: "discovery", filterType, value });
  }

  const anyFilterOn = query !== "" || cuisineId !== "any" || budgetId !== "any" || ratingId !== "any";

  function clearAll() {
    setQuery("");
    setCuisineId("any");
    setBudgetId("any");
    setRatingId("any");
    track("filter_applied", { experience: "discovery", filterType: "clear_all", value: null });
  }

  function openDetail(r: Restaurant) {
    track("restaurant_opened", { experience: "discovery", restaurantId: r.id });
    setOpen(r);
  }

  // "I'd choose this".
  function choose() {
    if (!open) return;
    track("restaurant_accepted", { experience: "discovery", restaurantId: open.id });
    const picked = open;
    setOpen(null);
    if (inTest && session) {
      router.push(finishPart(session, "accepted")); // ends this part of the test
    } else {
      setChosen(picked);
    }
  }

  // Demo view only: confirmation after choosing.
  if (chosen) {
    return (
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Enjoy your meal at {chosen.name}!</h2>
        <button type="button" onClick={() => setChosen(null)} className={secondaryButton}>
          Back to results
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Search box. Pressing Enter just closes the phone keyboard. */}
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <label htmlFor="discovery-search" className="mb-2 block font-medium">
          Search
        </label>
        <input
          id="discovery-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Name, cuisine or area"
          autoComplete="off"
          className="h-12 w-full rounded-full border border-zinc-300 bg-transparent px-5 dark:border-zinc-700"
        />
      </form>

      <FilterChips
        legend="Cuisine"
        name="cuisine"
        options={CUISINE_OPTIONS}
        value={cuisineId}
        onChange={(v) => changeFilter("cuisine", v, setCuisineId)}
        scroll
      />
      <FilterChips
        legend="Budget per person"
        name="budget"
        options={BUDGET_CHIP_OPTIONS}
        value={budgetId}
        onChange={(v) => changeFilter("budget", v, setBudgetId)}
        scroll
      />
      <FilterChips
        legend="Minimum rating"
        name="rating"
        options={RATING_CHIP_OPTIONS}
        value={ratingId}
        onChange={(v) => changeFilter("minRating", v, setRatingId)}
      />

      <div className="flex items-baseline justify-between">
        {/* aria-live: screen readers announce the new count when it changes */}
        <p aria-live="polite" className="font-medium">
          {results.length} {results.length === 1 ? "place" : "places"}
          <span className="font-normal text-zinc-600 dark:text-zinc-400"> · sorted by rating</span>
        </p>
        {anyFilterOn && (
          <button type="button" onClick={clearAll} className="text-sm underline">
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col gap-3 rounded-2xl border border-zinc-300 p-4 dark:border-zinc-700">
          <p className="font-medium">No places match</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Try fewer filters or a different search.</p>
          <button type="button" onClick={clearAll} className={secondaryButton}>
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {results.map((r) => (
            <li key={r.id}>
              <RestaurantCard restaurant={r} onOpen={openDetail} />
            </li>
          ))}
        </ul>
      )}

      <RestaurantDetail
        restaurant={open}
        onClose={() => setOpen(null)}
        matchReasons={open ? discoveryMatchReasons(open, filters) : undefined}
        actions={
          <button type="button" onClick={choose} className={primaryButton}>
            I&apos;d choose this
          </button>
        }
      />
    </div>
  );
}

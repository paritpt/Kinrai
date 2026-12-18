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
  type DiscoveryFilters,
} from "@/features/discovery/search";
import { BUDGET_OPTIONS } from "@/features/restaurants/budget";
import { finishPart, isActivePart } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";
import { track } from "@/tracking/events";
import { CUISINE_LABELS, type CuisineLabel, type Restaurant } from "@/types/restaurant";
import { Search } from "@/components/icons";
import { ui } from "@/components/ui";
import { cuisineChipOptions } from "@/features/restaurants/cuisineEmoji";

const CUISINE_OPTIONS = cuisineChipOptions(CUISINE_LABELS);
const BUDGET_CHIP_OPTIONS = BUDGET_OPTIONS.map((b) => ({ value: b.id, label: b.label }));

const primaryButton = ui.primaryButton;
const secondaryButton = ui.secondaryButton;

export default function DiscoveryScreen() {
  const router = useRouter();
  const session = useStudySession();
  const inTest = isActivePart(session, "discovery");

  const [query, setQuery] = useState("");
  const [cuisineId, setCuisineId] = useState("any");
  const [budgetId, setBudgetId] = useState("any");
  const [open, setOpen] = useState<Restaurant | null>(null); // restaurant in the detail view
  const [chosen, setChosen] = useState<Restaurant | null>(null); // demo view: after "Let's go here"

  // Turn the chip ids into the filter values the search rules need.
  const filters: DiscoveryFilters = useMemo(
    () => ({
      query,
      cuisine: cuisineId as CuisineLabel | "any",
      budgetMax: BUDGET_OPTIONS.find((b) => b.id === budgetId)?.max ?? null,
    }),
    [query, cuisineId, budgetId],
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
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [query, cuisineId, budgetId, results.length]);

  // A filter chip was tapped.
  function changeFilter(filterType: string, value: string, set: (v: string) => void) {
    set(value);
    // "any" means the filter was switched off.
    track("filter_applied", {
      experience: "discovery",
      filterType,
      value,
      action: value === "any" ? "removed" : "applied",
    });
  }

  const anyFilterOn = query !== "" || cuisineId !== "any" || budgetId !== "any";

  function clearAll() {
    setQuery("");
    setCuisineId("any");
    setBudgetId("any");
    track("filter_applied", { experience: "discovery", filterType: "clear_all", value: null, action: "removed" });
  }

  function openDetail(r: Restaurant) {
    track("restaurant_opened", { experience: "discovery", restaurantId: r.id });
    setOpen(r);
  }

  // "Let's go here" (same label as the Randomizer).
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
      <div className={`${ui.panel} flex flex-col gap-4 text-center`}>
        <span aria-hidden="true" className="text-5xl">🎉</span>
        <h2 className="text-2xl font-bold">Enjoy your meal at {chosen.name}! 🍽️</h2>
        <button type="button" onClick={() => setChosen(null)} className={secondaryButton}>
          Back to the list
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
        <label htmlFor="discovery-search" className="sr-only">
          Search
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
            <Search />
          </span>
          <input
            id="discovery-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, cuisine or area"
            autoComplete="off"
            className="h-12 w-full rounded-full bg-white pl-11 pr-5 shadow-sm ring-1 ring-stone-200 outline-none placeholder:text-stone-400 focus:ring-2 focus:ring-accent"
          />
        </div>
      </form>

      <FilterChips
        legend="What are you craving?"
        name="cuisine"
        options={CUISINE_OPTIONS}
        value={cuisineId}
        onChange={(v) => changeFilter("cuisine", v, setCuisineId)}
        scroll
      />
      <FilterChips
        legend="How much are you spending? (per person)"
        name="budget"
        options={BUDGET_CHIP_OPTIONS}
        value={budgetId}
        onChange={(v) => changeFilter("budget", v, setBudgetId)}
        scroll
      />

      <div className="flex items-baseline justify-between">
        {/* aria-live: screen readers announce the new count when it changes */}
        <p aria-live="polite" className="font-semibold">
          {results.length} {results.length === 1 ? "place" : "places"}
          <span className="font-normal text-stone-500"> · sorted by rating</span>
        </p>
        {anyFilterOn && (
          <button type="button" onClick={clearAll} className="text-sm font-medium text-accent underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className={`${ui.panel} flex flex-col gap-3`}>
          <p className="text-lg font-bold">Nothing matches 😭</p>
          <p className="text-sm text-stone-600">Try fewer filters or a different search.</p>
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
          // Same choose label as the Randomizer, so both experiences match.
          // "Nah, back to the list" is Discovery's equivalent of "Nah, next one".
          <>
            <button type="button" onClick={choose} className={primaryButton}>
              Let&apos;s go here
            </button>
            <button type="button" onClick={() => setOpen(null)} className={secondaryButton}>
              Nah, back to the list
            </button>
          </>
        }
      />
    </div>
  );
}

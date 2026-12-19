"use client";

// Experience A: Randomizer.
// Stage "choose"   -> pick cuisine and budget, tap "Suggest a place"
// Stage "suggest"  -> one restaurant (or a "no matches" / "seen them all" message)
// Stage "accepted" -> demo view only: "Enjoy!" (in a test, accepting ends the part)

import { useState } from "react";
import { useRouter } from "next/navigation";
import FilterChips from "@/components/FilterChips";
import RestaurantCard from "@/components/RestaurantCard";
import RestaurantDetail from "@/components/RestaurantDetail";
import { getRestaurants } from "@/data/restaurants";
import {
  findCandidates,
  matchReasons,
  pickOne,
  type RandomizerChoices,
} from "@/features/randomizer/randomizer";
import { BUDGET_OPTIONS, budgetChipOptions } from "@/features/restaurants/budget";
import { cuisineChipOptions } from "@/features/restaurants/cuisineEmoji";
import { finishPart, isActivePart } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";
import { track } from "@/tracking/events";
import { ui } from "@/components/ui";
import { useT } from "@/i18n/LanguageProvider";
import { CUISINE_LABELS, type CuisineLabel, type Restaurant } from "@/types/restaurant";


function budgetMaxFor(id: string): number | null {
  return BUDGET_OPTIONS.find((b) => b.id === id)?.max ?? null;
}

const primaryButton = ui.primaryButton;
const secondaryButton = ui.secondaryButton;

export default function RandomizerScreen() {
  const router = useRouter();
  const t = useT();
  const session = useStudySession();
  const inTest = isActivePart(session, "randomizer");

  // What the person picked on the "choose" screen.
  const [cuisineId, setCuisineId] = useState("any");
  const [budgetId, setBudgetId] = useState("any");

  const [stage, setStage] = useState<"choose" | "suggest" | "accepted">("choose");
  const [choices, setChoices] = useState<RandomizerChoices | null>(null);
  const [lastMode, setLastMode] = useState<"chosen" | "surprise">("chosen"); // for "Start over"
  const [current, setCurrent] = useState<Restaurant | null>(null); // the suggestion on screen
  const [pool, setPool] = useState<Restaurant[]>([]); // matches not yet shown
  const [totalMatches, setTotalMatches] = useState(0);
  const [rejections, setRejections] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);

  // Show a new suggestion from the pool (or none if the pool is empty).
  function showNext(fromPool: Restaurant[]) {
    const result = pickOne(fromPool);
    setCurrent(result?.pick ?? null);
    setPool(result?.rest ?? []);
    if (result) {
      track("suggestion_generated", {
        experience: "randomizer",
        restaurantId: result.pick.id,
        remainingInPool: result.rest.length,
      });
    }
  }

  // "Suggest a place" (and "Start over" with the same choices).
  // mode "surprise" = the one-tap "Surprise me" button: any cuisine, any budget.
  function suggest(mode: "chosen" | "surprise" = "chosen") {
    if (mode === "surprise") {
      setCuisineId("any");
      setBudgetId("any");
    }
    const picked: RandomizerChoices =
      mode === "surprise"
        ? { cuisine: "any", budgetMax: null }
        : { cuisine: cuisineId as CuisineLabel | "any", budgetMax: budgetMaxFor(budgetId) };
    const candidates = findCandidates(getRestaurants(), picked);
    track("preferences_selected", {
      experience: "randomizer",
      mode,
      cuisine: picked.cuisine,
      budget: mode === "surprise" ? "any" : budgetId,
      matchCount: candidates.length,
    });
    setChoices(picked);
    setLastMode(mode);
    setTotalMatches(candidates.length);
    setRejections(0);
    setStage("suggest");
    showNext(candidates);
  }

  // "Nah, next one": drop the current one and pick again.
  function shuffle() {
    if (!current) return;
    const count = rejections + 1;
    track("suggestion_rejected", { experience: "randomizer", restaurantId: current.id });
    track("shuffle_clicked", { experience: "randomizer", previousRejections: count });
    setRejections(count);
    setDetailOpen(false);
    showNext(pool);
  }

  // "Let's go here".
  function accept() {
    if (!current) return;
    track("restaurant_accepted", {
      experience: "randomizer",
      restaurantId: current.id,
      rejectionsBeforeAccepting: rejections,
    });
    setDetailOpen(false);
    if (inTest && session) {
      router.push(finishPart(session, "accepted")); // ends this part of the test
    } else {
      setStage("accepted");
    }
  }

  function openDetail() {
    if (!current) return;
    track("restaurant_opened", { experience: "randomizer", restaurantId: current.id });
    setDetailOpen(true);
  }

  // ---------- Screens ----------

  if (stage === "choose") {
    return (
      <div className="flex flex-col gap-6">
        <p className={ui.muted}>
          {t.randomizer.intro}
        </p>
        <button
          type="button"
          onClick={() => suggest("surprise")}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent-soft font-semibold text-accent-strong ring-1 ring-orange-200 active:bg-orange-100"
        >
          <span aria-hidden="true" className="text-xl">🎲</span> {t.randomizer.surprise}
        </button>
        <div className="flex items-center gap-3 text-sm text-stone-500" aria-hidden="true">
          <span className="h-px flex-1 bg-stone-200" />
          {t.randomizer.orPick}
          <span className="h-px flex-1 bg-stone-200" />
        </div>
        <FilterChips
          legend={t.filters.cuisineLegend}
          name="cuisine"
          options={cuisineChipOptions(CUISINE_LABELS, t)}
          value={cuisineId}
          onChange={setCuisineId}
        />
        <FilterChips
          legend={t.filters.budgetLegend}
          name="budget"
          options={budgetChipOptions(t)}
          value={budgetId}
          onChange={setBudgetId}
        />
        <button type="button" onClick={() => suggest("chosen")} className={primaryButton}>
          {t.randomizer.findFood}
        </button>
      </div>
    );
  }

  if (stage === "accepted" && current) {
    return (
      <div className={`${ui.panel} flex flex-col gap-4 text-center`}>
        <span aria-hidden="true" className="text-5xl">🎉</span>
        <h2 className="text-2xl font-bold">{t.randomizer.enjoy(current.name)}</h2>
        <button type="button" onClick={() => setStage("choose")} className={secondaryButton}>
          {t.randomizer.startAgain}
        </button>
      </div>
    );
  }

  // stage === "suggest"
  const changeChoices = (
    <button type="button" onClick={() => setStage("choose")} className={secondaryButton}>
      {t.randomizer.changePicks}
    </button>
  );

  if (totalMatches === 0) {
    return (
      <div className={`${ui.panel} flex flex-col gap-3`}>
        <h2 className="text-xl font-bold">{t.randomizer.noMatchTitle}</h2>
        <p className={ui.muted}>{t.randomizer.noMatchText}</p>
        {changeChoices}
      </div>
    );
  }

  if (!current) {
    return (
      <div className={`${ui.panel} flex flex-col gap-3`}>
        <h2 className="text-xl font-bold">
          {t.randomizer.seenAllTitle(totalMatches)}
        </h2>
        <p className={ui.muted}>
          {t.randomizer.seenAllText}
        </p>
        <button type="button" onClick={() => suggest(lastMode)} className={primaryButton}>
          {t.randomizer.runItBack}
        </button>
        {changeChoices}
      </div>
    );
  }

  const reasons = choices ? matchReasons(current, choices, t) : [];
  const actionButtons = (
    <>
      <button type="button" onClick={accept} className={primaryButton}>
        {t.randomizer.letsGo}
      </button>
      <button type="button" onClick={shuffle} className={secondaryButton}>
        {t.randomizer.nextOne}
      </button>
    </>
  );

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">{t.randomizer.howAbout}</h2>
      <RestaurantCard restaurant={current} onOpen={openDetail} />
      {reasons.length > 0 && (
        <ul className="flex flex-col gap-1 pl-5 text-sm text-stone-600 [list-style:disc]">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      )}
      <p className="text-center text-sm text-stone-500">{t.randomizer.tapCard}</p>
      {actionButtons}
      <button
        type="button"
        onClick={() => setStage("choose")}
        className="text-sm font-medium text-stone-600 underline underline-offset-4"
      >
        {t.randomizer.changePicks}
      </button>

      <RestaurantDetail
        restaurant={detailOpen ? current : null}
        onClose={() => setDetailOpen(false)}
        matchReasons={reasons}
        actions={actionButtons}
      />
    </div>
  );
}

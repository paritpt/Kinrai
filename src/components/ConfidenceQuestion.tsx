"use client"; // runs in the browser because it reacts to taps

// The 1–5 confidence question asked after each experience.
// Used on both the handoff and done screens so it looks the same each time.

import { useState } from "react";
import { useT } from "@/i18n/LanguageProvider";

type Props = {
  submitLabel: string; // text on the main button, e.g. "Start part 2"
  onSubmit: (score: number | null) => void; // null means the participant skipped
};

const SCORES = [1, 2, 3, 4, 5];

export default function ConfidenceQuestion({ submitLabel, onSubmit }: Props) {
  const [score, setScore] = useState<number | null>(null);
  const t = useT();

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-lg font-medium">
          {t.rate.question}
        </legend>
        {/* Five round buttons. They are real radio inputs, so screen readers
            and keyboards work too. */}
        <div className="flex justify-between gap-2">
          {SCORES.map((n) => (
            <label
              key={n}
              className={`relative flex h-12 flex-1 cursor-pointer items-center justify-center rounded-full border text-lg font-medium ${
                score === n
                  ? "border-accent bg-accent text-white"
                  : "border-stone-300 bg-white"
              }`}
            >
              <input
                type="radio"
                name="confidence"
                value={n}
                checked={score === n}
                onChange={() => setScore(n)}
                className="sr-only"
              />
              {n}
            </label>
          ))}
        </div>
        <div className="flex justify-between text-sm text-stone-600">
          <span>{t.rate.low}</span>
          <span>{t.rate.high}</span>
        </div>
      </fieldset>

      <button
        type="button"
        disabled={score === null}
        onClick={() => onSubmit(score)}
        className="flex h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-white shadow-sm active:bg-accent-strong disabled:opacity-40"
      >
        {submitLabel}
      </button>
      <button
        type="button"
        onClick={() => onSubmit(null)}
        className="text-sm text-stone-600 underline underline-offset-4"
      >
        {t.rate.skip}
      </button>
    </div>
  );
}

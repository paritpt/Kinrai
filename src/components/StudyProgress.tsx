"use client";

// "Part 1 of 2" with a simple two-segment progress bar, for the test screens.
// The current part's segment is filled in.

import { useT } from "@/i18n/LanguageProvider";

export default function StudyProgress({ part, done = false }: { part: 1 | 2; done?: boolean }) {
  const t = useT();
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-sm font-medium text-stone-600">
        {done ? t.progress.partDone(part) : t.progress.part(part)}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {[1, 2].map((n) => (
          <span
            key={n}
            className={`h-1.5 flex-1 rounded-full ${n <= part ? "bg-accent" : "bg-stone-200"}`}
          />
        ))}
      </div>
    </div>
  );
}

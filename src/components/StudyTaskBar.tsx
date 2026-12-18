"use client";

// The task reminder shown at the top of an experience during a test.
// It only appears when a participant is doing THIS experience as their
// current part. In the owner demo view it shows nothing.

import { useRouter } from "next/navigation";
import { finishPart, isActivePart } from "@/features/study/session";
import type { Experience } from "@/features/study/storage";
import { useStudySession } from "@/features/study/useStudySession";

export default function StudyTaskBar({ experience }: { experience: Experience }) {
  const router = useRouter();
  const session = useStudySession();

  if (!session || !isActivePart(session, experience)) return null;

  return (
    <section
      aria-label="Your task"
      className="rounded-2xl border border-zinc-300 p-4 dark:border-zinc-700"
    >
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Part {session.part} of 2
      </p>
      <p className="mt-1">
        It&apos;s lunchtime and you haven&apos;t decided where to eat. Your budget is
        about ฿200, and you can get to any of the areas shown. Use this screen to find a
        place you would go to.
      </p>
      {/* Choosing a restaurant normally ends the part. This link lets a
          participant end it without choosing, recorded as "abandoned", so we
          can measure completion vs. giving up. */}
      <button
        type="button"
        onClick={() => router.push(finishPart(session, "abandoned"))}
        className="mt-2 text-sm text-zinc-600 underline dark:text-zinc-400"
      >
        I wouldn&apos;t choose any of these
      </button>
    </section>
  );
}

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
      {/* TEMPORARY: until the experiences are built, this button ends the part
          so the whole test flow can be tried. Later, choosing a restaurant
          will end the part instead. */}
      <button
        type="button"
        onClick={() => router.push(finishPart(session, "finished_placeholder"))}
        className="mt-3 h-10 w-full rounded-full border border-foreground text-sm font-medium"
      >
        I&apos;ve finished this part
      </button>
    </section>
  );
}

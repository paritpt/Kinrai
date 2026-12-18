"use client";

// The task reminder shown at the top of an experience during a test.
// It only appears when a participant is doing THIS experience as their
// current part. In the owner demo view it shows nothing.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { finishPart, isActivePart } from "@/features/study/session";
import type { Experience } from "@/features/study/storage";
import { TASK_TEXT } from "@/features/study/task";
import { useStudySession } from "@/features/study/useStudySession";
import { track } from "@/tracking/events";

export default function StudyTaskBar({ experience }: { experience: Experience }) {
  const router = useRouter();
  const session = useStudySession();
  const active = !!session && isActivePart(session, experience);
  const part = session?.part ?? null;
  const startedAt = session?.partStartedAt ?? null;

  // Detect leaving mid-part: switching app, locking the phone, closing the tab.
  // We record when the page is hidden and when it comes back, so abandonment
  // can be told apart from a quick check of another app.
  useEffect(() => {
    if (!active) return;
    function onVisibilityChange() {
      const msIntoPart = startedAt ? Date.now() - startedAt : null;
      if (document.visibilityState === "hidden") {
        track("experience_left", { experience, part, msIntoPart });
      } else {
        track("experience_returned", { experience, part, msIntoPart });
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [active, experience, part, startedAt]);

  if (!session || !active) return null;

  // Ending the part without choosing. Recorded as its own event, and the
  // participant skips the confidence question.
  function cantFind() {
    if (!session) return;
    track("no_suitable_option", { experience, part: session.part });
    router.push(finishPart(session, "no_suitable_option"));
  }

  return (
    <section
      aria-label="Your task"
      className="rounded-2xl border border-zinc-300 p-4 dark:border-zinc-700"
    >
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Part {session.part} of 2
      </p>
      <p className="mt-1">{TASK_TEXT}</p>
      <button
        type="button"
        onClick={cantFind}
        className="mt-3 h-10 w-full rounded-full border border-zinc-400 text-sm font-medium dark:border-zinc-600"
      >
        I can&apos;t find a suitable option
      </button>
    </section>
  );
}

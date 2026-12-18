"use client";

// Intro screen shown before EACH part: which experience it is, how it works,
// the task, and one question. Tapping "Start part N" starts the timer.

import { useState } from "react";
import { useRouter } from "next/navigation";
import FilterChips from "@/components/FilterChips";
import StudyMessage from "@/components/StudyMessage";
import { currentExperience, startPart } from "@/features/study/session";
import {
  EXPERIENCE_HOW_TO,
  EXPERIENCE_NAMES,
  GIVE_UP_HINT,
  KNOWS_OPTIONS,
  TASK_TEXT,
} from "@/features/study/task";
import { useStudySession } from "@/features/study/useStudySession";
import StudyProgress from "@/components/StudyProgress";

export default function StudyPartIntro() {
  const router = useRouter();
  const session = useStudySession();
  const [knows, setKnows] = useState("");

  if (session === undefined) return <StudyMessage title="Loading…" />;

  const experience = currentExperience(session);
  if (!session || session.partStatus !== "intro" || !experience) {
    return (
      <StudyMessage
        title="Nothing to continue here"
        text="Please open the link you were given to start the test."
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <header>
        <StudyProgress part={session.part} />
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{EXPERIENCE_NAMES[experience]}</h1>
      </header>

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
        <h2 className="font-semibold">Your task</h2>
        <p className="mt-1">{TASK_TEXT}</p>
      </section>

      <section>
        <h2 className="font-semibold">How it works</h2>
        <ul className="mt-1 list-disc pl-5">
          {EXPERIENCE_HOW_TO[experience].map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-stone-600">{GIVE_UP_HINT}</p>
      </section>

      <FilterChips
        legend="Right now, do you already know what you feel like eating?"
        name="knows"
        options={KNOWS_OPTIONS}
        value={knows}
        onChange={setKnows}
      />

      <button
        type="button"
        disabled={!knows}
        onClick={() => router.push(startPart(session, knows))}
        className="flex h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-white shadow-sm active:bg-accent-strong disabled:opacity-40"
      >
        Start part {session.part}
      </button>
    </main>
  );
}

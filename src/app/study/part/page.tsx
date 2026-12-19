"use client";

// Intro screen shown before EACH part: which experience it is, how it works,
// the task, and one question. Tapping "Start part N" starts the timer.

import { useState } from "react";
import { useRouter } from "next/navigation";
import FilterChips from "@/components/FilterChips";
import StudyMessage from "@/components/StudyMessage";
import { currentExperience, startPart } from "@/features/study/session";
import { useT } from "@/i18n/LanguageProvider";
import { useStudySession } from "@/features/study/useStudySession";
import StudyProgress from "@/components/StudyProgress";

export default function StudyPartIntro() {
  const router = useRouter();
  const session = useStudySession();
  const [knows, setKnows] = useState("");
  const t = useT();

  if (session === undefined) return <StudyMessage title={t.common.loading} />;

  const experience = currentExperience(session);
  if (!session || session.partStatus !== "intro" || !experience) {
    return (
      <StudyMessage
        title={t.common.nothingTitle}
        text={t.common.nothingText}
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <header>
        <StudyProgress part={session.part} />
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{t.experienceNames[experience]}</h1>
      </header>

      <section className="rounded-2xl bg-white p-4">
        <h2 className="font-semibold">{t.intro.mission}</h2>
        <p className="mt-1">{t.task.text}</p>
      </section>

      <section>
        <h2 className="font-semibold">{t.intro.howTitle}</h2>
        <ul className="mt-1 list-disc pl-5">
          {t.intro.howTo[experience].map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-stone-600">{t.intro.giveUpHint}</p>
      </section>

      <FilterChips
        legend={t.intro.knowsQuestion}
        name="knows"
        options={t.intro.knowsOptions}
        value={knows}
        onChange={setKnows}
      />

      <button
        type="button"
        disabled={!knows}
        onClick={() => router.push(startPart(session, knows))}
        className="flex h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-white shadow-sm active:bg-accent-strong disabled:opacity-40"
      >
        {t.intro.startPart(session.part)}
      </button>
    </main>
  );
}

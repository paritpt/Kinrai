"use client";

// The 1–5 confidence question, shown after a part ONLY if the participant
// chose a restaurant (owner decision: skip it for people who found nothing).

import { useRouter } from "next/navigation";
import ConfidenceQuestion from "@/components/ConfidenceQuestion";
import StudyMessage from "@/components/StudyMessage";
import { rateConfidence } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";
import StudyProgress from "@/components/StudyProgress";
import { useT } from "@/i18n/LanguageProvider";

export default function StudyRate() {
  const router = useRouter();
  const session = useStudySession();
  const t = useT();

  if (session === undefined) return <StudyMessage title={t.common.loading} />;

  const ready =
    session && !session.finished && session.partStatus === "done" && session.lastOutcome === "accepted";
  if (!ready) {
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
        <StudyProgress part={session.part} done />
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{t.rate.title}</h1>
      </header>
      <ConfidenceQuestion
        submitLabel={session.part === 1 ? t.rate.toPart2 : t.rate.finish}
        onSubmit={(score) => router.push(rateConfidence(session, score))}
      />
    </main>
  );
}

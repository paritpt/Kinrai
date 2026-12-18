"use client";

// Between the two parts: "Part 1 done", confidence question, then start part 2.

import { useRouter } from "next/navigation";
import ConfidenceQuestion from "@/components/ConfidenceQuestion";
import StudyMessage from "@/components/StudyMessage";
import { rateConfidence, startPartTwo } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";

export default function StudyHandoff() {
  const router = useRouter();
  const session = useStudySession();

  if (session === undefined) return <StudyMessage title="Loading…" />;

  // Only show this screen right after part 1 has ended.
  const readyForHandoff =
    session && !session.finished && session.part === 1 && session.partStartedAt === null;
  if (!readyForHandoff) {
    return (
      <StudyMessage
        title="Nothing to continue here"
        text="Please open the link you were given to start the test."
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 py-10">
      <header>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Part 1 of 2 done</p>
        <h1 className="mt-1 text-3xl font-semibold">Thanks, halfway there</h1>
      </header>
      <ConfidenceQuestion
        submitLabel="Start part 2"
        onSubmit={(score) => {
          rateConfidence(session, score);
          router.push(startPartTwo(session));
        }}
      />
    </main>
  );
}

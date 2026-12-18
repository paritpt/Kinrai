"use client";

// After part 2: confidence question, then "All done".

import ConfidenceQuestion from "@/components/ConfidenceQuestion";
import StudyMessage from "@/components/StudyMessage";
import { finishStudy, rateConfidence } from "@/features/study/session";
import { useStudySession } from "@/features/study/useStudySession";

export default function StudyDone() {
  const session = useStudySession();

  if (session === undefined) return <StudyMessage title="Loading…" />;

  // Already finished (e.g. after a reload): just say thank you.
  // Wording works whether or not a moderator is present (still undecided).
  if (session?.finished) {
    return (
      <StudyMessage
        title="All done, thank you!"
        text="If someone is running this session with you, let them know you've finished. Otherwise you can close this page."
      />
    );
  }

  // Only ask the question right after part 2 has ended.
  const readyForDone = session && session.part === 2 && session.partStartedAt === null;
  if (!readyForDone) {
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
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Part 2 of 2 done</p>
        <h1 className="mt-1 text-3xl font-semibold">Last question</h1>
      </header>
      <ConfidenceQuestion
        submitLabel="Finish"
        onSubmit={(score) => {
          rateConfidence(session, score);
          finishStudy(session); // screen re-draws as "All done"
        }}
      />
    </main>
  );
}

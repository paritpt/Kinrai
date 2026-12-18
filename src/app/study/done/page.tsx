"use client";

// Final screen after both parts.
// Wording works whether or not a moderator is present (still undecided).

import StudyMessage from "@/components/StudyMessage";
import { useStudySession } from "@/features/study/useStudySession";

export default function StudyDone() {
  const session = useStudySession();

  if (session === undefined) return <StudyMessage title="Loading…" />;

  if (!session?.finished) {
    return (
      <StudyMessage
        title="Nothing to continue here"
        text="Please open the link you were given to start the test."
      />
    );
  }

  return (
    <StudyMessage
      emoji="🙏"
      title="That's a wrap, you ate! 🙏"
      text="Thank you, you're all done. If someone is running this session with you, tell them you've finished. Otherwise you can close this page."
    />
  );
}

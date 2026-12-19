"use client";

// Final screen after both parts.
// Wording works whether or not a moderator is present (still undecided).

import StudyMessage from "@/components/StudyMessage";
import { useStudySession } from "@/features/study/useStudySession";
import { useT } from "@/i18n/LanguageProvider";

export default function StudyDone() {
  const session = useStudySession();
  const t = useT();

  if (session === undefined) return <StudyMessage title={t.common.loading} />;

  if (!session?.finished) {
    return (
      <StudyMessage
        title={t.common.nothingTitle}
        text={t.common.nothingText}
      />
    );
  }

  return (
    <StudyMessage
      emoji="🙏"
      title={t.done.title}
      text={t.done.text}
    />
  );
}

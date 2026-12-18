// A simple full-screen message, used for loading, "nothing here" and the
// final "All done" screen on the test pages.

import { ui } from "@/components/ui";

export default function StudyMessage({
  title,
  text,
  emoji,
}: {
  title: string;
  text?: string;
  emoji?: string;
}) {
  return (
    <main className={ui.page}>
      <div className={`${ui.panel} mt-4 flex flex-col gap-3 text-center`}>
        {emoji && (
          <span aria-hidden="true" className="text-5xl">
            {emoji}
          </span>
        )}
        <h1 className="text-2xl font-bold">{title}</h1>
        {text && <p className={ui.muted}>{text}</p>}
      </div>
    </main>
  );
}

// Participant welcome screen: /study?p=P03&order=AB
// This page is drawn on the server. It reads the link and checks it is valid.

import { parseStudyLink } from "@/features/study/session";
import StartStudyButton from "./StartStudyButton";

export default async function StudyWelcome({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { p, order } = await searchParams;
  const link = parseStudyLink(p, order);

  // Broken or mistyped link: say so, and record nothing.
  if (!link) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-5 pb-10 pt-2">
        <h1 className="text-2xl font-bold">This link is broken 💀</h1>
        <p className="text-stone-600">
          Ask whoever sent it for a fresh one.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2">
      <header>
        <p className="text-sm text-stone-600">
          Participant {link.participantId}
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Hey bestie 👋 welcome to Kinrai</h1>
      </header>

      <p>
        Kinrai is an early prototype that helps people in Bangkok pick where to eat,
        because &ldquo;anything is fine&rdquo; is never actually fine. You&apos;ll try two
        versions, one after the other.
      </p>
      <p>No wrong answers. We&apos;re testing the app, not you. Be brutally honest, it can take it (probably).</p>

      {/* PLACEHOLDER wording: what participants must be told about data is
          still an open decision (AGENTS.md section 12). */}
      <section className="rounded-2xl bg-white p-4 text-sm">
        <h2 className="font-semibold">What we record (no cap)</h2>
        <p className="mt-1 text-stone-600">
          Your participant number, what you tap, and how long each part takes. NOT your
          name, contacts or location. We&apos;re nosy, not creepy. Restaurant info comes
          from a list made for this test and might be a bit out of date.
        </p>
      </section>

      <StartStudyButton participantId={link.participantId} order={link.order} />
    </main>
  );
}

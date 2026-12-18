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
        <h1 className="text-2xl font-bold">This link doesn&apos;t work</h1>
        <p className="text-stone-600">
          Please ask the person who sent it for a new link.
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
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Welcome to Kinrai</h1>
      </header>

      <p>
        Thanks for helping test Kinrai, an early prototype that helps people in Bangkok
        decide where to eat. You&apos;ll try two versions, one after the other.
      </p>
      <p>There are no right or wrong answers. We&apos;re testing the app, not you.</p>

      {/* PLACEHOLDER wording: what participants must be told about data is
          still an open decision (AGENTS.md section 12). */}
      <section className="rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-stone-200">
        <h2 className="font-semibold">What we record</h2>
        <p className="mt-1 text-stone-600">
          Your participant number, what you tap in the app, and how long each part
          takes. We don&apos;t record your name, contact details or location. Restaurant
          details come from a list prepared for this test and may not be fully up to
          date.
        </p>
      </section>

      <StartStudyButton participantId={link.participantId} order={link.order} />
    </main>
  );
}

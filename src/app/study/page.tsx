// Participant welcome page: /study?p=P03&order=AB
// Reads the link on the server, then shows the language choice and welcome
// screen (WelcomeScreen). Nothing is recorded until the participant taps start.

import { parseStudyLink } from "@/features/study/session";
import { STRINGS } from "@/i18n/strings";
import WelcomeScreen from "./WelcomeScreen";

export default async function StudyWelcome({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { p, order } = await searchParams;
  const link = parseStudyLink(p, order);

  // Broken or mistyped link: say so in both languages (none chosen yet), and
  // record nothing.
  if (!link) {
    return (
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-5 pb-10 pt-2">
        {(["en", "th"] as const).map((lang) => (
          <div key={lang} lang={lang}>
            <h1 className="text-2xl font-bold">{STRINGS[lang].welcome.brokenTitle}</h1>
            <p className="mt-1 text-stone-600">{STRINGS[lang].welcome.brokenText}</p>
          </div>
        ))}
      </main>
    );
  }

  return <WelcomeScreen participantId={link.participantId} order={link.order} />;
}

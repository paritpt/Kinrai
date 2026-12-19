"use client";

// Step 1: choose English or Thai (always asked, so each participant picks).
// Step 2: the welcome text in that language, and the start button.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { startStudy } from "@/features/study/session";
import type { ExperienceOrder } from "@/features/study/storage";
import { useLanguage, useT } from "@/i18n/LanguageProvider";
import type { Language } from "@/i18n/language";
import { ui } from "@/components/ui";

export default function WelcomeScreen({
  participantId,
  order,
}: {
  participantId: string;
  order: ExperienceOrder;
}) {
  const router = useRouter();
  const t = useT();
  const { lang, setLanguage } = useLanguage();
  const [languageChosen, setLanguageChosen] = useState(false);

  function choose(next: Language) {
    setLanguage(next);
    setLanguageChosen(true);
    window.scrollTo(0, 0);
  }

  // ---------- Step 1: language ----------
  if (!languageChosen) {
    return (
      <main className={ui.page}>
        <header>
          <p className="text-sm text-stone-600">
            Participant {participantId} · ผู้เข้าร่วม {participantId}
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            Choose your language
            <span className="block text-2xl" lang="th">
              เลือกภาษา
            </span>
          </h1>
        </header>
        <div className="flex flex-col gap-3">
          <button type="button" onClick={() => choose("en")} className={ui.primaryButton}>
            English
          </button>
          <button type="button" onClick={() => choose("th")} lang="th" className={ui.primaryButton}>
            ภาษาไทย
          </button>
        </div>
      </main>
    );
  }

  // ---------- Step 2: welcome ----------
  return (
    <main className={ui.page}>
      <header>
        <p className="text-sm text-stone-600">{t.welcome.participant(participantId)}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">{t.welcome.title}</h1>
      </header>

      <p>{t.welcome.intro}</p>
      <p>{t.welcome.noWrong}</p>

      <section className="rounded-2xl bg-white p-4 text-sm">
        <h2 className="font-semibold">{t.welcome.recordTitle}</h2>
        <p className="mt-1 text-stone-600">{t.welcome.recordText}</p>
      </section>

      <button
        type="button"
        onClick={() => router.push(startStudy(participantId, order, lang))}
        className={ui.primaryButton}
      >
        {t.welcome.start}
      </button>
    </main>
  );
}

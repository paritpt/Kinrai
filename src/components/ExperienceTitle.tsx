"use client";

// The big title on each experience page ("Randomizer" / "สุ่มร้าน").

import type { Experience } from "@/features/study/storage";
import { useT } from "@/i18n/LanguageProvider";

export default function ExperienceTitle({ experience }: { experience: Experience }) {
  const t = useT();
  return <h1 className="text-3xl font-bold tracking-tight">{t.experienceNames[experience]}</h1>;
}

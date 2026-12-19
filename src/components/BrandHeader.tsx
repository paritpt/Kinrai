"use client";

// Brand header on every screen. Not a link, so participants can't wander off
// to the owner page by accident.

import { useT } from "@/i18n/LanguageProvider";

export default function BrandHeader() {
  const t = useT();
  return (
    <header className="mx-auto flex w-full max-w-md items-baseline gap-2 px-5 pb-2 pt-5">
      <span className="text-xl font-extrabold tracking-tight text-accent">Kinrai</span>
      <span className="text-sm text-stone-500">กินไรดี? · {t.common.tagline}</span>
    </header>
  );
}

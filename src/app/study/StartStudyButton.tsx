"use client";

// The "Start" button on the welcome screen. It needs the browser (to save the
// session and record the start), so it lives in its own small file.

import { useRouter } from "next/navigation";
import { startStudy } from "@/features/study/session";
import type { ExperienceOrder } from "@/features/study/storage";

export default function StartStudyButton({
  participantId,
  order,
}: {
  participantId: string;
  order: ExperienceOrder;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.push(startStudy(participantId, order))}
      className="flex h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-white shadow-sm active:bg-accent-strong"
    >
      Let&apos;s gooo
    </button>
  );
}

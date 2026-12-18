// The rules of a test session, kept apart from the screens so they are easy
// to read and test. Screens call these functions when a button is tapped.
//
// The flow:  welcome -> part 1 -> handoff (confidence) -> part 2 -> done (confidence)

import { track } from "@/tracking/events";
import {
  saveStudySession,
  type Experience,
  type ExperienceOrder,
  type StudySession,
} from "./storage";

// ---------- Reading the link (/study?p=P03&order=AB) ----------

// Returns the participant ID and order if the link is valid, otherwise null.
// Valid: p is P01 to P99, order is AB or BA. Small letters are accepted too.
export function parseStudyLink(
  p: unknown,
  order: unknown,
): { participantId: string; order: ExperienceOrder } | null {
  if (typeof p !== "string" || typeof order !== "string") return null;
  const participantId = p.trim().toUpperCase();
  const cleanOrder = order.trim().toUpperCase();
  if (!/^P(0[1-9]|[1-9][0-9])$/.test(participantId)) return null;
  if (cleanOrder !== "AB" && cleanOrder !== "BA") return null;
  return { participantId, order: cleanOrder };
}

// ---------- Which experience comes when ----------

// AB: part 1 = Randomizer, part 2 = Discovery. BA: the other way round.
export function experienceForPart(order: ExperienceOrder, part: 1 | 2): Experience {
  const first: Experience = order === "AB" ? "randomizer" : "discovery";
  const second: Experience = order === "AB" ? "discovery" : "randomizer";
  return part === 1 ? first : second;
}

export function experiencePath(experience: Experience): string {
  return experience === "randomizer" ? "/randomizer" : "/discovery";
}

// True if this experience page is the one the participant should be doing now.
export function isActivePart(session: StudySession | null | undefined, experience: Experience): boolean {
  if (!session || session.finished || session.partStartedAt === null) return false;
  return experienceForPart(session.order, session.part) === experience;
}

// ---------- Actions (called when buttons are tapped) ----------

// A simple random id. (We avoid crypto.randomUUID because some phones only
// allow it on https pages, and we will test on plain http first.)
function makeSessionId(): string {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

function startPart(session: StudySession, part: 1 | 2): StudySession {
  const next: StudySession = { ...session, part, partStartedAt: Date.now() };
  saveStudySession(next);
  track("session_started", {
    experience: experienceForPart(next.order, part),
    experienceOrder: next.order,
    part,
  });
  return next;
}

// Welcome screen "Start": create the session and begin part 1.
// Returns the page to go to next.
export function startStudy(participantId: string, order: ExperienceOrder): string {
  const session: StudySession = {
    participantId,
    order,
    sessionId: makeSessionId(),
    part: 1,
    partStartedAt: null,
    finished: false,
  };
  const started = startPart(session, 1);
  return experiencePath(experienceForPart(started.order, 1));
}

// End the current experience. `outcome` says how it ended, e.g. "accepted".
// Returns the page to go to next (handoff after part 1, done after part 2).
export function finishPart(session: StudySession, outcome: string): string {
  const durationMs = session.partStartedAt ? Date.now() - session.partStartedAt : null;
  track("session_completed", {
    experience: experienceForPart(session.order, session.part),
    part: session.part,
    durationMs,
    outcome,
  });
  saveStudySession({ ...session, partStartedAt: null });
  return session.part === 1 ? "/study/handoff" : "/study/done";
}

// Save the 1–5 confidence answer for the part just finished (null = skipped).
export function rateConfidence(session: StudySession, score: number | null): void {
  track("confidence_rated", {
    experience: experienceForPart(session.order, session.part),
    part: session.part,
    score,
    scale: 5,
  });
}

// Handoff screen "Start part 2". Returns the page to go to.
export function startPartTwo(session: StudySession): string {
  const started = startPart(session, 2);
  return experiencePath(experienceForPart(started.order, 2));
}

// Done screen: mark the whole test as finished.
export function finishStudy(session: StudySession): void {
  saveStudySession({ ...session, finished: true });
}

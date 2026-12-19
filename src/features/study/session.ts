// The rules of a test session, kept apart from the screens so they are easy
// to read and test. Screens call these functions when a button is tapped.
//
// The flow:
//   welcome -> part 1 intro -> part 1 experience -> rating* -> part 2 intro
//           -> part 2 experience -> rating* -> done
//   * the rating is skipped when the participant found no suitable option.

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

// The experience the participant is on right now (null if none).
export function currentExperience(session: StudySession | null | undefined): Experience | null {
  if (!session || session.finished) return null;
  return experienceForPart(session.order, session.part);
}

// True if this experience page is the one the participant is using now.
export function isActivePart(session: StudySession | null | undefined, experience: Experience): boolean {
  return !!session && session.partStatus === "in_progress" && currentExperience(session) === experience;
}

// ---------- Actions (called when buttons are tapped) ----------

// A simple random id. (We avoid crypto.randomUUID because some phones only
// allow it on https pages, and we test on plain http first.)
function makeSessionId(): string {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

// Welcome screen "Start": create the session and record the chosen language.
// Returns the next page (part 1 intro).
export function startStudy(participantId: string, order: ExperienceOrder, language: "en" | "th"): string {
  saveStudySession({
    participantId,
    order,
    sessionId: makeSessionId(),
    part: 1,
    partStatus: "intro",
    partStartedAt: null,
    lastOutcome: null,
    finished: false,
  });
  track("language_selected", { language });
  return "/study/part";
}

// Intro screen "Start part N": the experience (and its timer) begins.
// `knowsWhatToEat` is the answer to "Do you already know what you feel like eating?"
export function startPart(session: StudySession, knowsWhatToEat: string): string {
  const experience = experienceForPart(session.order, session.part);
  track("pre_question_answered", {
    experience,
    part: session.part,
    question: "knows_what_to_eat",
    answer: knowsWhatToEat,
  });
  saveStudySession({ ...session, partStatus: "in_progress", partStartedAt: Date.now() });
  track("session_started", {
    experience,
    experienceOrder: session.order,
    part: session.part,
    knowsWhatToEat,
  });
  return experiencePath(experience);
}

// End the current experience. `outcome` is "accepted" or "no_suitable_option".
// Returns the next page: the rating question after choosing a restaurant,
// otherwise straight on (no rating for people who found nothing suitable).
export function finishPart(session: StudySession, outcome: "accepted" | "no_suitable_option"): string {
  const durationMs = session.partStartedAt ? Date.now() - session.partStartedAt : null;
  track("session_completed", {
    experience: experienceForPart(session.order, session.part),
    part: session.part,
    durationMs,
    outcome,
  });
  const done: StudySession = { ...session, partStatus: "done", lastOutcome: outcome };
  saveStudySession(done);
  return outcome === "accepted" ? "/study/rate" : moveOn(done);
}

// Save the 1–5 confidence answer for the part just finished, then move on.
export function rateConfidence(session: StudySession, score: number | null): string {
  track("confidence_rated", {
    experience: experienceForPart(session.order, session.part),
    part: session.part,
    score, // null = skipped
    scale: 5,
  });
  return moveOn(session);
}

// After part 1: go to part 2's intro. After part 2: the test is finished.
function moveOn(session: StudySession): string {
  if (session.part === 1) {
    saveStudySession({ ...session, part: 2, partStatus: "intro", partStartedAt: null, lastOutcome: null });
    return "/study/part";
  }
  saveStudySession({ ...session, finished: true });
  return "/study/done";
}

// Where the current test session is remembered on the phone.
// We use the browser's "sessionStorage": a small notepad that belongs to this
// browser tab. It survives a page reload, and is cleared when the tab closes.

export type ExperienceOrder = "AB" | "BA"; // AB = Randomizer first, BA = Discovery first
export type Experience = "randomizer" | "discovery";

// Where the participant is within the current part:
//   "intro"       = reading the instructions screen, not started yet
//   "in_progress" = using the experience (the timer is running)
//   "done"        = finished the experience; may still owe the rating question
export type PartStatus = "intro" | "in_progress" | "done";

export type StudySession = {
  participantId: string; // e.g. "P03" (never a name)
  order: ExperienceOrder;
  sessionId: string; // random id for this visit, so repeat visits can be told apart
  part: 1 | 2; // which experience the participant is on
  partStatus: PartStatus;
  partStartedAt: number | null; // when the current part started (ms)
  lastOutcome: string | null; // how the last part ended, e.g. "accepted" or "no_suitable_option"
  finished: boolean; // true once both parts and questions are done
};

export const STUDY_KEY = "kinrai.study";
// A signal we send inside the page when the session changes, so screens update.
export const STUDY_CHANGED_EVENT = "kinrai-study-changed";

// Turn the saved text back into a session. Returns null if nothing usable is saved.
export function parseStoredSession(raw: string | null): StudySession | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StudySession;
  } catch {
    return null;
  }
}

export function readStudySession(): StudySession | null {
  if (typeof window === "undefined") return null; // on the server there is no phone storage
  return parseStoredSession(window.sessionStorage.getItem(STUDY_KEY));
}

export function saveStudySession(session: StudySession): void {
  window.sessionStorage.setItem(STUDY_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event(STUDY_CHANGED_EVENT));
}

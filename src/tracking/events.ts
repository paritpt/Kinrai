// The ONE function every screen uses to record what happens: track(name, payload).
// For now events are kept on the phone (localStorage) and printed to the
// browser console. Later, when the remote event store is approved, only this
// file changes so events are also sent to the server.

import { readStudySession } from "@/features/study/storage";
import { readLanguageCookie } from "@/i18n/language";

// The allowed event names (AGENTS.md section 8). Using a fixed list means
// a typo like "sesion_started" is caught before the app runs.
export type EventName =
  | "session_started" // a part (experience) started
  | "preferences_selected" // Randomizer: choices made (or "Surprise me")
  | "search_submitted" // Discovery: search text, once typing pauses
  | "filter_applied" // Discovery: a filter chip tapped (payload.action = applied / removed)
  | "results_viewed" // Discovery: what the list showed once things settled
  | "restaurant_opened" // a card was tapped and the detail view opened
  | "suggestion_generated" // Randomizer: a suggestion was shown
  | "suggestion_rejected" // Randomizer: "Nah, next one" on a suggestion
  | "shuffle_clicked" // Randomizer: "Nah, next one" tapped
  | "restaurant_accepted" // "Let's go here" (both experiences)
  | "session_completed" // a part ended (payload.outcome, durationMs)
  | "confidence_rated" // 1–5 answer (null = skipped)
  | "pre_question_answered" // "Do you already know what you feel like eating?"
  | "no_suitable_option" // participant tapped "Nothing works for me, I give up"
  | "experience_left" // the page was hidden mid-part (switched app, locked phone, closed tab)
  | "experience_returned" // the page became visible again after experience_left
  | "language_selected"; // participant picked English or Thai at the start

export type TrackedEvent = {
  name: EventName;
  payload: Record<string, unknown>;
  participantId: string | null; // null when the owner is using the demo view
  sessionId: string | null;
  experience: string | null; // "randomizer" / "discovery", added automatically
  part: number | null; // 1 or 2 during a test, otherwise null
  language: "en" | "th"; // the language the app was showing
  clientTimestamp: string; // when it happened, by the phone's clock (ISO format)
};

const EVENTS_KEY = "kinrai.events";
export const EVENTS_CHANGED_EVENT = "kinrai-events-changed";

export function track(name: EventName, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return; // only record in the browser

  const session = readStudySession();
  const inTest = session && !session.finished;
  const event: TrackedEvent = {
    name,
    payload,
    participantId: session?.participantId ?? null,
    sessionId: session?.sessionId ?? null,
    // Prefer what the screen said; otherwise nothing (we don't guess).
    experience: typeof payload.experience === "string" ? payload.experience : null,
    part: inTest ? session.part : null,
    language: readLanguageCookie(),
    clientTimestamp: new Date().toISOString(),
  };

  console.info("[track]", event.name, event);

  // Append to the list saved on the phone. If storage is full or blocked
  // (e.g. some private-browsing modes), we skip saving rather than crash the app.
  try {
    const saved = getTrackedEvents();
    saved.push(event);
    window.localStorage.setItem(EVENTS_KEY, JSON.stringify(saved));
    window.dispatchEvent(new Event(EVENTS_CHANGED_EVENT));
  } catch {
    // Nothing else to do for now; the remote store will add a fallback later.
  }
}

// Everything recorded on this phone so far.
export function getTrackedEvents(): TrackedEvent[] {
  try {
    const raw = window.localStorage.getItem(EVENTS_KEY);
    return raw ? (JSON.parse(raw) as TrackedEvent[]) : [];
  } catch {
    return [];
  }
}

// The raw saved text (used to show a live count on the owner page).
export function getTrackedEventsRaw(): string | null {
  return window.localStorage.getItem(EVENTS_KEY);
}

// Delete everything recorded on this phone (owner page, after confirming).
export function clearTrackedEvents(): void {
  window.localStorage.removeItem(EVENTS_KEY);
  window.dispatchEvent(new Event(EVENTS_CHANGED_EVENT));
}

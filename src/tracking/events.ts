// The ONE function every screen uses to record what happens: track(name, payload).
// For now events are kept on the phone (localStorage) and printed to the
// browser console. Later, when the remote event store is approved, only this
// file changes so events are also sent to the server.

import { readStudySession } from "@/features/study/storage";

// The allowed event names (from AGENTS.md section 8). Using a fixed list means
// a typo like "sesion_started" is caught before the app runs.
export type EventName =
  | "session_started"
  | "preferences_selected"
  | "search_submitted"
  | "filter_applied"
  | "results_viewed"
  | "restaurant_opened"
  | "suggestion_generated"
  | "suggestion_rejected"
  | "shuffle_clicked"
  | "restaurant_accepted"
  | "session_completed"
  | "confidence_rated"
  | "pre_question_answered" // "Do you already know what you feel like eating?"
  | "no_suitable_option"; // participant tapped "I can't find a suitable option"

export type TrackedEvent = {
  name: EventName;
  payload: Record<string, unknown>;
  participantId: string | null; // null when the owner is using the demo view
  sessionId: string | null;
  clientTimestamp: string; // when it happened, by the phone's clock (ISO format)
};

const EVENTS_KEY = "kinrai.events";

export function track(name: EventName, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return; // only record in the browser

  const session = readStudySession();
  const event: TrackedEvent = {
    name,
    payload,
    participantId: session?.participantId ?? null,
    sessionId: session?.sessionId ?? null,
    clientTimestamp: new Date().toISOString(),
  };

  console.info("[track]", event.name, event);

  // Append to the list saved on the phone. If storage is full or blocked
  // (e.g. some private-browsing modes), we skip saving rather than crash the app.
  try {
    const saved = getTrackedEvents();
    saved.push(event);
    window.localStorage.setItem(EVENTS_KEY, JSON.stringify(saved));
  } catch {
    // Nothing else to do for now; the remote store will add a fallback later.
  }
}

// Everything recorded on this phone so far (used later for the export button).
export function getTrackedEvents(): TrackedEvent[] {
  try {
    const raw = window.localStorage.getItem(EVENTS_KEY);
    return raw ? (JSON.parse(raw) as TrackedEvent[]) : [];
  } catch {
    return [];
  }
}

// The ONE function every screen uses to record what happens: track(name, payload).
//
// Every event is saved on the phone first (localStorage), so nothing is lost
// on a weak connection and the owner page can still download it as JSON.
// Events from a TEST (a participant link) also go into an "outbox" that is
// sent to the server (/api/events -> Supabase). Anything that fails to send
// stays in the outbox and is retried: after the next tap, when the page is
// opened again, and when the participant leaves the page.
// Owner demo clicks (no active test) are never sent.

import { readStudySession } from "@/features/study/storage";
import { readLanguageCookie } from "@/i18n/language";

import type { EventName } from "./eventNames";
export type { EventName };

export type TrackedEvent = {
  eventId: string; // random id, so a retried send is never saved twice
  name: EventName;
  payload: Record<string, unknown>;
  participantId: string | null; // null when the owner is using the demo view
  sessionId: string | null;
  experience: string | null; // "randomizer" / "discovery", added automatically
  part: number | null; // 1 or 2 during a test, otherwise null
  language: "en" | "th"; // the language the app was showing
  clientTimestamp: string; // when it happened, by the phone's clock (ISO format)
};

const EVENTS_KEY = "kinrai.events"; // everything recorded on this phone
const OUTBOX_KEY = "kinrai.outbox"; // test events not yet confirmed by the server
export const EVENTS_CHANGED_EVENT = "kinrai-events-changed";

export function track(name: EventName, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return; // only record in the browser

  const session = readStudySession();
  const inTest = session && !session.finished;
  const event: TrackedEvent = {
    eventId: Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10),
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
    // Storage blocked: the event can still be sent below.
  }

  // Test events also go to the server.
  if (inTest) {
    addToOutbox(event);
    // If the page is being hidden (switching app, locking the phone), send
    // right away: timers may not run again. Otherwise wait a moment so
    // several taps go in one send.
    if (document.visibilityState === "hidden") flushOutbox();
    else scheduleFlush();
  }
}

// ---------- Sending to the server ----------

function readOutbox(): TrackedEvent[] {
  try {
    return JSON.parse(window.localStorage.getItem(OUTBOX_KEY) || "[]") as TrackedEvent[];
  } catch {
    return [];
  }
}

function writeOutbox(events: TrackedEvent[]): void {
  try {
    window.localStorage.setItem(OUTBOX_KEY, JSON.stringify(events));
  } catch {
    // Storage blocked: nothing more we can do.
  }
}

function addToOutbox(event: TrackedEvent): void {
  writeOutbox([...readOutbox(), event]);
}

let flushTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleFlush(): void {
  if (flushTimer) clearTimeout(flushTimer);
  flushTimer = setTimeout(flushOutbox, 1000);
}

let sending = false;

// Send up to 50 waiting events. On success they leave the outbox; on any
// failure they stay for the next try. Safe to call often.
export async function flushOutbox(): Promise<void> {
  if (typeof window === "undefined" || sending) return;
  const batch = readOutbox().slice(0, 50);
  if (batch.length === 0) return;
  sending = true;
  try {
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ events: batch }),
      keepalive: true, // lets the send finish even if the page is closing
    });
    if (res.ok) {
      const sentIds = new Set(batch.map((e) => e.eventId));
      writeOutbox(readOutbox().filter((e) => !sentIds.has(e.eventId)));
      window.dispatchEvent(new Event(EVENTS_CHANGED_EVENT));
      if (readOutbox().length > 0) scheduleFlush(); // more waiting: send the next 50
    } else if (res.status === 400) {
      // The server rejected these as invalid. Retrying won't help, and they
      // would block everything behind them, so drop them from the outbox.
      // (They are still in the phone's full list for Download JSON.)
      console.warn("[track] server rejected events", await res.text());
      const badIds = new Set(batch.map((e) => e.eventId));
      writeOutbox(readOutbox().filter((e) => !badIds.has(e.eventId)));
    }
    // Other errors (offline, server down): keep them and try again later.
  } catch {
    // No connection: keep them and try again later.
  } finally {
    sending = false;
  }
}

// How many test events are still waiting to be sent (for the owner page).
export function countUnsentEvents(): number {
  return typeof window === "undefined" ? 0 : readOutbox().length;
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

// Checks events sent to the server before they are saved, so a public URL
// can't be used to fill the database with junk. Think of it as a strict
// CHECK constraint that runs before the INSERT.
// Pure logic (no browser, no database), so it is easy to test.

import { EVENT_NAMES } from "./eventNames";

export const MAX_EVENTS_PER_SEND = 50;
export const MAX_BODY_CHARS = 100_000; // about 100 KB per send
const MAX_PAYLOAD_CHARS = 4_000; // one event's details
const MAX_ID_CHARS = 64;

// One row for the `events` table (column names match supabase/events.sql).
export type EventRow = {
  event_id: string;
  participant_id: string;
  session_id: string;
  experience: "randomizer" | "discovery" | null;
  part: 1 | 2 | null;
  language: "en" | "th";
  event_name: string;
  payload: Record<string, unknown>;
  client_ts: string;
};

const isShortString = (v: unknown): v is string =>
  typeof v === "string" && v.length > 0 && v.length <= MAX_ID_CHARS;

// Turns one incoming event into a table row, or returns the reason it's rejected.
export function toEventRow(e: unknown): EventRow | string {
  if (typeof e !== "object" || e === null) return "not an object";
  const ev = e as Record<string, unknown>;

  if (!isShortString(ev.eventId)) return "bad eventId";
  if (typeof ev.participantId !== "string" || !/^P(0[1-9]|[1-9][0-9])$/.test(ev.participantId)) {
    return "bad participantId";
  }
  if (!isShortString(ev.sessionId)) return "bad sessionId";
  if (!(EVENT_NAMES as readonly unknown[]).includes(ev.name)) return "unknown event name";
  if (ev.experience !== null && ev.experience !== "randomizer" && ev.experience !== "discovery") {
    return "bad experience";
  }
  if (ev.part !== null && ev.part !== 1 && ev.part !== 2) return "bad part";
  if (ev.language !== "en" && ev.language !== "th") return "bad language";
  if (typeof ev.clientTimestamp !== "string" || Number.isNaN(Date.parse(ev.clientTimestamp))) {
    return "bad clientTimestamp";
  }
  if (typeof ev.payload !== "object" || ev.payload === null || Array.isArray(ev.payload)) {
    return "bad payload";
  }
  if (JSON.stringify(ev.payload).length > MAX_PAYLOAD_CHARS) return "payload too big";

  return {
    event_id: ev.eventId,
    participant_id: ev.participantId,
    session_id: ev.sessionId,
    experience: ev.experience,
    part: ev.part,
    language: ev.language,
    event_name: ev.name as string,
    payload: ev.payload as Record<string, unknown>,
    client_ts: ev.clientTimestamp,
  };
}

// Checks a whole send: { events: [...] } with 1–50 valid events.
// All-or-nothing: one bad event rejects the send (so problems are noticed).
export function toEventRows(body: unknown): EventRow[] | string {
  if (typeof body !== "object" || body === null) return "body must be an object";
  const events = (body as Record<string, unknown>).events;
  if (!Array.isArray(events) || events.length === 0) return "events must be a non-empty list";
  if (events.length > MAX_EVENTS_PER_SEND) return `at most ${MAX_EVENTS_PER_SEND} events per send`;
  const rows: EventRow[] = [];
  for (const [i, e] of events.entries()) {
    const row = toEventRow(e);
    if (typeof row === "string") return `event ${i}: ${row}`;
    rows.push(row);
  }
  return rows;
}

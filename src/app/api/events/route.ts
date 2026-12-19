// POST /api/events — the receiver that saves test events to Supabase.
// Runs ONLY on the server, so the secret key never reaches a phone.
//
// It needs two settings (environment variables), kept out of git:
//   SUPABASE_URL         e.g. https://abcd1234.supabase.co
//   SUPABASE_SECRET_KEY  the secret key (sb_secret_...) from Supabase
// On your Mac they live in .env.local; online they go in Vercel's settings.

import { MAX_BODY_CHARS, toEventRows } from "@/tracking/validate";

export async function POST(request: Request) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    // Not set up yet. 503 = "try again later", so phones keep the events.
    return Response.json({ error: "event store not configured" }, { status: 503 });
  }

  // Refuse oversized sends before reading them as JSON.
  const text = await request.text();
  if (text.length > MAX_BODY_CHARS) {
    return Response.json({ error: "too big" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "not JSON" }, { status: 400 });
  }

  const rows = toEventRows(body);
  if (typeof rows === "string") {
    return Response.json({ error: rows }, { status: 400 });
  }

  // INSERT into events. "ignore-duplicates" + on_conflict=event_id means a
  // retried send never creates a second copy (like INSERT ... ON CONFLICT DO NOTHING).
  const res = await fetch(`${url}/rest/v1/events?on_conflict=event_id`, {
    method: "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify(rows),
  });

  if (!res.ok) {
    // Log the details on the server only; the phone just learns "try later".
    console.error("Supabase insert failed", res.status, await res.text());
    return Response.json({ error: "could not save" }, { status: 502 });
  }
  return Response.json({ saved: rows.length });
}

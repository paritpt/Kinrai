// The allowed event names (AGENTS.md section 8), in one list that both the
// app (track) and the server (/api/events) use. A typo like "sesion_started"
// is caught before the app runs, and the server rejects unknown names.

export const EVENT_NAMES = [
  "session_started", // a part (experience) started
  "preferences_selected", // Randomizer: choices made (or "Surprise me")
  "search_submitted", // Discovery: search text, once typing pauses
  "filter_applied", // Discovery: a filter chip tapped (payload.action = applied / removed)
  "results_viewed", // Discovery: what the list showed once things settled
  "restaurant_opened", // a card was tapped and the detail view opened
  "suggestion_generated", // Randomizer: a suggestion was shown
  "suggestion_rejected", // Randomizer: "Nah, next one" on a suggestion
  "shuffle_clicked", // Randomizer: "Nah, next one" tapped
  "restaurant_accepted", // "Let's go here" (both experiences)
  "session_completed", // a part ended (payload.outcome, durationMs)
  "confidence_rated", // 1–5 answer (null = skipped)
  "pre_question_answered", // "Do you already know what you feel like eating?"
  "no_suitable_option", // participant tapped "Nothing works for me, I give up"
  "experience_left", // the page was hidden mid-part (switched app, locked phone, closed tab)
  "experience_returned", // the page became visible again after experience_left
  "language_selected", // participant picked English or Thai at the start
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

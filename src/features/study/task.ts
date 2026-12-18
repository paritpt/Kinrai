// The words participants see. Kept in one place so the task is identical in
// both experiences (owner decision: same task for A and B, no fixed budget).

import type { Experience } from "./storage";

export const TASK_TEXT =
  "It's lunchtime and you haven't decided where to eat. Find a place you'd actually go to today. You can get to any of the areas shown.";

export const EXPERIENCE_NAMES: Record<Experience, string> = {
  randomizer: "Randomizer",
  discovery: "Discovery",
};

// Short "how it works" lines for each experience's intro screen.
export const EXPERIENCE_HOW_TO: Record<Experience, string[]> = {
  randomizer: [
    "Tell it what you feel like, or tap “Surprise me”.",
    "It suggests one place at a time. Tap “Show me another” as often as you like.",
    "When you find a place you'd go to, tap “Let's go here”.",
  ],
  discovery: [
    "Search, filter and compare the list of places.",
    "Tap any place to see its details.",
    "When you find a place you'd go to, tap “I'd choose this”.",
  ],
};

export const GIVE_UP_HINT =
  "If nothing suits you, tap “I can't find a suitable option”. That's a useful answer too.";

// Answers to "Do you already know what you feel like eating?"
export const KNOWS_OPTIONS = [
  { value: "yes", label: "Yes, I know" },
  { value: "kind_of", label: "Kind of" },
  { value: "no", label: "No idea" },
];

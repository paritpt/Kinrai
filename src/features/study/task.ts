// The words participants see. Kept in one place so the task is identical in
// both experiences (owner decision: same task for A and B, no fixed budget).

import type { Experience } from "./storage";

export const TASK_TEXT =
  "It's lunchtime and you still haven't decided where to eat (classic). Find a place you'd actually go to today. Every area shown is fair game, getting there is not a problem.";

export const EXPERIENCE_NAMES: Record<Experience, string> = {
  randomizer: "Randomizer",
  discovery: "Discovery",
};

// Short "how it works" lines for each experience's intro screen.
export const EXPERIENCE_HOW_TO: Record<Experience, string[]> = {
  randomizer: [
    "Tell it what you're craving, or hit “Surprise me” and let fate decide.",
    "It shows one place at a time. Not feeling it? Tap “Nah, next one” as many times as you want.",
    "Found the one? Tap “Let's go here”.",
  ],
  discovery: [
    "Search, filter and scroll through all the places.",
    "Tap any place to see the details: menu, what people like, and heads-ups.",
    "Found the one? Tap “Let's go here”.",
  ],
};

export const GIVE_UP_HINT =
  "If nothing looks good, tap “Nothing works for me, I give up”. Zero judgement, that's useful for us too.";

// Answers to "Do you already know what you feel like eating?"
export const KNOWS_OPTIONS = [
  { value: "yes", label: "Yep, I know" },
  { value: "kind_of", label: "Kinda" },
  { value: "no", label: "No clue 🫠" },
];

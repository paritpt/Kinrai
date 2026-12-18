// Shared look for buttons, cards and pages. BOTH experiences use these same
// styles, so neither looks more polished than the other (fair comparison).

export const ui = {
  // Main action, e.g. "Let's go here"
  primaryButton:
    "flex h-12 w-full items-center justify-center rounded-full bg-accent px-5 font-semibold text-white shadow-sm active:bg-accent-strong disabled:opacity-40",
  // Second action, e.g. "Nah, next one"
  secondaryButton:
    "flex h-12 w-full items-center justify-center rounded-full border border-stone-300 bg-white px-5 font-semibold text-stone-800 active:bg-stone-100 disabled:opacity-40",
  // Plain white info box (no outline: only cards and buttons get outlines)
  panel: "rounded-2xl bg-white p-4",
  // Grey helper text
  muted: "text-stone-600",
  // Standard page column (phone width, centred on bigger screens)
  page: "mx-auto flex w-full max-w-md flex-1 flex-col gap-6 px-5 pb-10 pt-2",
  // Big page title
  title: "text-3xl font-bold tracking-tight",
};

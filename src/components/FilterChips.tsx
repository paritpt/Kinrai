"use client";

// A row of tappable "chips" where exactly one can be selected (like radio
// buttons, styled as pills). Used for cuisine, budget and study questions.

type Option = { value: string; label: string };

type Props = {
  legend: string; // the question shown above the chips, e.g. "Cuisine"
  name: string; // unique name for this group
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  // true = chips sit in one row you can swipe sideways (saves space on phones)
  scroll?: boolean;
};

export default function FilterChips({ legend, name, options, value, onChange, scroll }: Props) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div
        className={
          scroll
            ? "-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [&>label]:shrink-0 [&>label]:whitespace-nowrap"
            : "flex flex-wrap gap-2"
        }
      >
        {options.map((o) => (
          <label
            key={o.value}
            // "relative" keeps the hidden radio input inside the chip. Without it,
            // inputs in a sideways-scrolling row stick out past the screen edge
            // and make the whole page too wide on phones.
            className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
              value === o.value
                ? "border-accent bg-accent text-white"
                : "border-stone-300 bg-white text-stone-800 active:bg-stone-100"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

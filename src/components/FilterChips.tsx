"use client";

// A row of tappable "chips" where exactly one can be selected (like radio
// buttons, styled as pills). Used for cuisine and budget, in both experiences.

type Option = { value: string; label: string };

type Props = {
  legend: string; // the question shown above the chips, e.g. "Cuisine"
  name: string; // unique name for this group
  options: Option[];
  value: string;
  onChange: (value: string) => void;
};

export default function FilterChips({ legend, name, options, value, onChange }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground ${
              value === o.value
                ? "border-foreground bg-foreground text-background"
                : "border-zinc-300 dark:border-zinc-700"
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

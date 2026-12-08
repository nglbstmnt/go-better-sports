"use client";

/**
 * Year filter buttons for the events section (client component).
 */

import { cn } from "@/lib/cn";

interface YearFilterProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

/**
 * A row of toggle buttons, one per year plus "All". The selected button is
 * filled in and announced to screen readers with aria-pressed.
 * @param options - The choices to show, e.g. ["All", "2026", "2025"].
 * @param value - The currently selected choice.
 * @param onChange - Called with the new choice when a button is pressed.
 */
export function YearFilter({ options, value, onChange }: YearFilterProps) {
  return (
    <div role="group" aria-label="Filter events" className="mb-8 flex flex-wrap gap-2.5 md:mb-9">
      {options.map((option) => {
        const selected = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full border-2 border-ink px-5 text-[15px] font-semibold transition-colors",
              selected ? "bg-ink text-paper" : "bg-transparent text-ink hover:bg-ink/5",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Statistic tile for the hero's stat grid.
 */

import type { Stat } from "@/types";

/**
 * Shows one figure and its label.
 * @param value - The figure, e.g. "120+".
 * @param label - What the figure counts, e.g. "Events delivered".
 */
export function StatCard({ value, label }: Stat) {
  return (
    <div className="bg-ink-raised p-5 sm:p-6">
      <p className="font-display text-[28px] font-extrabold sm:text-[34px] text-accent">{value}</p>
      <p className="mt-1.5 text-sm text-on-dark-subtle">{label}</p>
    </div>
  );
}

/**
 * Tile for one date in a multi-date event series.
 */

import type { ScheduleDay } from "@/types";
import { cn } from "@/lib/cn";

/**
 * Tile colours: solid purple for tournaments, light purple for clinics.
 */
const tones: Record<ScheduleDay["type"], string> = {
  Tournament: "bg-grape text-white",
  Clinic: "bg-grape-soft text-grape-ink border border-grape-line",
};

/**
 * Shows one day of a series: its type, date, time and venue.
 * @param date - Short date, e.g. "Sep 12".
 * @param type - `Clinic` or `Tournament`.
 * @param time - Start and end time.
 * @param venue - Where it takes place.
 */
export function ScheduleTile({ date, type, time, venue }: ScheduleDay) {
  return (
    <li className={cn("reveal flex flex-col gap-1.5 rounded-[14px] p-3.5 sm:p-4", tones[type])}>
      <span className="text-[11px] font-bold uppercase tracking-widest opacity-85">{type}</span>
      <span className="font-display text-xl font-black leading-none sm:text-2xl">{date}</span>
      <span className="text-[13px] font-semibold">{time}</span>
      <span className="text-[13px] opacity-85">{venue}</span>
    </li>
  );
}

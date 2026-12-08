/**
 * Full-width card for a multi-date event series.
 */

import type { SportEvent } from "@/types";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { categoryCover } from "./categoryStyles";
import { ScheduleTile } from "./ScheduleTile";

/**
 * Formats a count with the right singular or plural word.
 * @example plural(1, "date") // "1 date"
 * @example plural(3, "date") // "3 dates"
 * @param count - The number to show.
 * @param word - The singular word.
 * @returns The count followed by the word, pluralised when needed.
 */
function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

/**
 * Shows the series' cover, name, description and summary pills, then one tile
 * per date. The clinic and tournament counts are worked out from the schedule.
 * @param event - The event series to show. Its `schedule` provides the tiles.
 */
export function FeaturedEventCard({ event }: { event: SportEvent }) {
  const schedule = event.schedule ?? [];
  const clinics = schedule.filter((day) => day.type === "Clinic").length;
  const tournaments = schedule.length - clinics;

  return (
    <article className="reveal flex flex-wrap overflow-hidden rounded-[18px] border border-line-strong bg-white">
      <div
        className={cn(
          "flex min-h-40 flex-[1_1_260px] flex-col items-end justify-between px-5 py-5 sm:min-h-[220px] sm:px-6",
          categoryCover[event.category],
          "text-white",
        )}
      >
        <Badge variant="dark" className="self-start">
          {event.category} · Series
        </Badge>
        <span className="font-display text-[64px] font-black uppercase leading-none opacity-90">
          {event.year}
        </span>
      </div>

      <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-5 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0 flex-[1_1_320px]">
            <h3 className="mb-2 text-balance font-display text-[22px] font-extrabold leading-tight sm:text-[26px]">{event.name}</h3>
            <p className="text-[15px] leading-normal text-muted">{event.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>{plural(schedule.length, "date")}</Badge>
            <Badge>
              {plural(clinics, "clinic")} · {plural(tournaments, "tournament")}
            </Badge>
            {event.courtsPerDay && <Badge>{plural(event.courtsPerDay, "court")} each day</Badge>}
          </div>
        </div>

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))] sm:gap-3">
          {schedule.map((day) => (
            <ScheduleTile key={day.date} {...day} />
          ))}
        </ul>
      </div>
    </article>
  );
}

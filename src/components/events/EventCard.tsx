/**
 * Standard card for a single-date event.
 */

import type { SportEvent } from "@/types";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { categoryCover } from "./categoryStyles";
import { CharityBadge } from "./CharityBadge";
import { EventMeta } from "./EventMeta";

/**
 * Shows a coloured cover with the category and year, then the event's
 * name, description, optional charity badge, date and location.
 * @param event - The event to show.
 */
export function EventCard({ event }: { event: SportEvent }) {
  return (
    <article className="reveal flex min-w-0 flex-[1_1_320px] flex-col overflow-hidden rounded-[18px] border border-line-strong bg-white">
      <div
        className={cn(
          "relative flex h-40 items-end justify-end px-5 py-5 sm:h-[190px] sm:px-6",
          categoryCover[event.category],
        )}
      >
        <Badge variant="dark" className="absolute left-4 top-4">
          {event.category}
        </Badge>
        <span className="font-display text-[64px] font-black uppercase leading-none opacity-90">
          {event.year}
        </span>
      </div>
      <div className="flex flex-auto flex-col gap-4 p-5 sm:p-6">
        <h3 className="font-display text-[22px] font-extrabold leading-tight">{event.name}</h3>
        <p className="text-[15px] leading-normal text-muted">{event.description}</p>
        {event.charity && <CharityBadge />}
        <div className="mt-auto border-t border-line-soft pt-4">
          <EventMeta when={event.when} location={event.location} />
        </div>
      </div>
    </article>
  );
}

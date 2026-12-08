"use client";

/**
 * The "Our events" section. A client component because it keeps track of
 * the selected year filter.
 */

import { useMemo, useState } from "react";
import type { SportEvent } from "@/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventCard } from "./EventCard";
import { FeaturedEventCard } from "./FeaturedEventCard";
import { YearFilter } from "./YearFilter";

const ALL = "All";

/**
 * Lists events newest first, with a year filter above them.
 * Multi-date series appear as full-width featured cards at the top; other
 * events follow as cards that wrap three to a row on wide screens. A hidden
 * live region tells screen readers how many events are shown after filtering.
 * @param events - Every event to choose from (see src/data/events.ts).
 */
export function EventsSection({ events }: { events: SportEvent[] }) {
  const [year, setYear] = useState(ALL);

  const years = useMemo(
    () => [ALL, ...Array.from(new Set(events.map((e) => e.year))).sort((a, b) => b.localeCompare(a))],
    [events],
  );

  const visible = useMemo(
    () =>
      events
        .filter((e) => year === ALL || e.year === year)
        .sort((a, b) => b.sortKey.localeCompare(a.sortKey)),
    [events, year],
  );

  const featured = visible.filter((e) => e.schedule?.length);
  const regular = visible.filter((e) => !e.schedule?.length);
  const status = `Showing ${visible.length} ${visible.length === 1 ? "event" : "events"}${
    year === ALL ? "" : ` from ${year}`
  }`;

  return (
    <Section id="work" tone="mist" labelledBy="work-title">
      <SectionHeading
        id="work-title"
        title="Our events"
        intro="Events we have run and what is coming up. Filter by year."
      />
      <YearFilter options={years} value={year} onChange={setYear} />
      <p className="sr-only" aria-live="polite">
        {status}
      </p>

      {visible.length === 0 && <p className="text-muted">No events to show yet.</p>}
      <div className="flex flex-col gap-6">
        {featured.map((event) => (
          <FeaturedEventCard key={event.id} event={event} />
        ))}
        <div className="flex flex-wrap gap-6">
          {regular.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </Section>
  );
}

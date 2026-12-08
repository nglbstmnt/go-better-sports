/**
 * Date and location lines shown at the bottom of event cards.
 */

import { CalendarIcon, PinIcon } from "@/components/ui/icons";

interface EventMetaProps {
  when: string;
  location: string;
}

/**
 * Shows an event's date and location, each with an icon. Uses a description
 * list so screen readers hear "Date" and "Location" before each value.
 * @param when - The date text.
 * @param location - The venue and place.
 */
export function EventMeta({ when, location }: EventMetaProps) {
  return (
    <dl className="flex flex-col gap-2 text-sm font-semibold text-meta">
      <div className="flex items-start gap-2">
        <dt className="sr-only">Date</dt>
        <CalendarIcon size={16} className="mt-0.5 shrink-0" />
        <dd>{when}</dd>
      </div>
      <div className="flex items-start gap-2">
        <dt className="sr-only">Location</dt>
        <PinIcon size={16} className="mt-0.5 shrink-0" />
        <dd>{location}</dd>
      </div>
    </dl>
  );
}

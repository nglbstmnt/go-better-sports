/**
 * Cover colours for each event category.
 */

import type { EventCategory } from "@/types";

/**
 * Background and text colour classes per category. Written out in full so
 * Tailwind can find them when it scans the code. Add a line here when you add
 * a new category.
 */
export const categoryCover: Record<EventCategory, string> = {
  "Trail running": "bg-ink text-accent",
  Pickleball: "bg-grape text-white",
  "Community outreach": "bg-forest text-white",
  "Running clinic": "bg-ember text-white",
};

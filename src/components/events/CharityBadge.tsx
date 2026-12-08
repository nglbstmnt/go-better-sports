/**
 * Badge marking charity events.
 */

import { HeartIcon } from "@/components/ui/icons";

/**
 * Labels an event as a charity run and links to the "Giving back" section.
 */
export function CharityBadge() {
  return (
    <a
      href="#giving"
      className="inline-flex items-center gap-2 self-start rounded-full bg-charity px-3.5 py-2 text-[13px] font-bold text-charity-ink no-underline"
    >
      <HeartIcon />
      Charity run: proceeds to animal rescue
    </a>
  );
}

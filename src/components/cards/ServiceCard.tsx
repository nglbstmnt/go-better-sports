/**
 * Card for one service in the "What we organise" section.
 */

import type { Service } from "@/types";

interface ServiceCardProps extends Service {
  index: number;
}

/**
 * Shows a numbered service with its title and description.
 * @param index - Position in the list, shown as a two-digit number (01, 02…).
 * @param title - Service name.
 * @param body - Short description.
 */
export function ServiceCard({ index, title, body }: ServiceCardProps) {
  return (
    <article className="reveal flex flex-col gap-3.5 rounded-2xl border border-line bg-white p-6 sm:p-7">
      <p className="font-display text-[15px] font-extrabold text-subtle">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="font-display text-2xl font-extrabold leading-tight">{title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{body}</p>
    </article>
  );
}

/**
 * One step in the "How we work" list.
 */

import type { ProcessStepData } from "@/types";

interface ProcessStepProps extends ProcessStepData {
  index: number;
}

/**
 * Shows a numbered step with its title and description.
 * @param index - Position in the list, shown as a two-digit number (01, 02…).
 * @param title - Step name.
 * @param body - Short description.
 */
export function ProcessStep({ index, title, body }: ProcessStepProps) {
  return (
    <li className="reveal border-t-4 border-ink pt-5">
      <p className="font-display text-[44px] font-black">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="my-2 font-display text-[22px] font-extrabold">{title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{body}</p>
    </li>
  );
}

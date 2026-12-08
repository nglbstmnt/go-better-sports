/**
 * Section title block (eyebrow, heading and optional intro) plus the shared
 * classes for big uppercase display headings.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  id?: string;
  title: ReactNode;
  eyebrow?: ReactNode;
  eyebrowTone?: "accent" | "rust";
  /** Supporting paragraph. In the "split" layout it sits to the right. */
  intro?: ReactNode;
  layout?: "stack" | "split";
  className?: string;
}

/**
 * Shared classes for the large uppercase section headings. Font size scales
 * with the screen between 36px and 56px.
 */
export const displayHeading =
  "font-display font-black uppercase leading-none text-[clamp(36px,5vw,56px)]";

/**
 * Renders a section's title, animated on scroll.
 * @param id - Id for the <h2>, referenced by the section's `labelledBy`.
 * @param title - Heading text.
 * @param eyebrow - Optional small label above the heading.
 * @param eyebrowTone - Colour of the eyebrow: `accent` or `rust`.
 * @param intro - Optional supporting paragraph.
 * @param layout - `stack` puts the intro under the heading; `split` puts it beside
 *   the heading on wide screens and below it on phones.
 * @param className - Extra classes for the wrapper, e.g. to change the bottom margin.
 */
export function SectionHeading({
  id,
  title,
  eyebrow,
  eyebrowTone,
  intro,
  layout = "stack",
  className,
}: SectionHeadingProps) {
  const heading = (
    <div className={cn(layout === "split" && "min-w-0 flex-[1_1_520px]")}>
      {eyebrow && <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={cn("reveal max-w-[620px] text-balance", displayHeading)}>
        {title}
      </h2>
    </div>
  );

  if (layout === "split") {
    return (
      <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 md:mb-12", className)}>
        {heading}
        {intro && (
          <p className="m-0 max-w-[440px] flex-[1_1_340px] text-base leading-relaxed text-muted sm:text-[17px]">
            {intro}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={cn("mb-8", className)}>
      {heading}
      {intro && <p className="mt-3 text-[17px] text-muted">{intro}</p>}
    </div>
  );
}

/**
 * Layout building block: a full-width coloured band wrapping a Container.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

const tones = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  cream: "bg-cream text-ink",
  ink: "bg-ink text-paper",
  accent: "bg-accent text-ink",
} as const;

export type SectionTone = keyof typeof tones;

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  /** Vertical padding for the inner container. */
  padding?: string;
  /** Extra layout classes for the inner container. */
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}

/**
 * Renders a <section> with a background tone and a centred inner container.
 * @param id - Anchor id that the menu links jump to.
 * @param tone - Background and text colour pair: paper, mist, cream, ink or accent.
 * @param padding - Vertical padding classes. Defaults to 64px on phones and 96px from `md`.
 * @param className - Extra layout classes for the inner container.
 * @param labelledBy - Id of the heading that names the section for screen readers.
 * @param children - Section content.
 */
export function Section({
  id,
  tone = "paper",
  padding = "py-16 md:py-24",
  className,
  labelledBy,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={tones[tone]}>
      <Container className={cn(padding, className)}>{children}</Container>
    </section>
  );
}

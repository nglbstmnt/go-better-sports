/**
 * Small rounded label for event categories and event facts.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  /** Dark chip used on event covers. */
  dark: "bg-ink text-paper text-xs font-semibold uppercase tracking-[0.08em] px-3 py-1.5",
  /** Light pill used for event facts. */
  pill: "bg-pill text-ink text-[13px] font-bold px-3 py-2",
} as const;

interface BadgeProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}

/**
 * Renders a rounded label.
 * @param children - Label text.
 * @param variant - `dark` (uppercase chip on event covers) or `pill` (light fact pill).
 * @param className - Extra classes, e.g. for positioning.
 */
export function Badge({ children, variant = "pill", className }: BadgeProps) {
  return <span className={cn("rounded-full", variants[variant], className)}>{children}</span>;
}

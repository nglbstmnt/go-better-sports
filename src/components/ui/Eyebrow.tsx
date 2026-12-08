/**
 * Small uppercase label shown above section headings.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  accent: "text-accent font-semibold",
  rust: "text-rust font-bold",
} as const;

interface EyebrowProps {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}

/**
 * Renders a short uppercase label.
 * @param children - Label text.
 * @param tone - `accent` (lime, for dark backgrounds) or `rust` (for light backgrounds).
 * @param className - Extra classes, e.g. to change the bottom margin.
 */
export function Eyebrow({ children, tone = "accent", className }: EyebrowProps) {
  return (
    <p className={cn("mb-4 text-sm uppercase tracking-[0.14em]", tones[tone], className)}>
      {children}
    </p>
  );
}

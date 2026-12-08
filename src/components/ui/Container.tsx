/**
 * Layout building block: the centred page column used by every section.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centres content in a column up to 1200px wide. Side padding is 20px on
 * phones and 32px from the `sm` breakpoint.
 * @param children - Content to centre.
 * @param className - Extra classes for layout inside the column.
 */
export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>;
}

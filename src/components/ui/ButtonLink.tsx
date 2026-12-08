/**
 * A link styled as a pill-shaped button, with colour and size variants.
 */

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowUpRightIcon } from "./icons";

const variants = {
  accent: "bg-accent text-ink hover:brightness-95",
  outline: "border-2 border-field-line text-paper hover:bg-white/5",
  dark: "bg-ink text-paper hover:bg-meta",
} as const;

const sizes = {
  md: "min-h-11 px-[22px] text-[15px]",
  lg: "min-h-[52px] px-7 text-base",
} as const;

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Adds an arrow icon, for links that leave the site. */
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

/**
 * Renders an <a> that looks like a button.
 * @param href - Where the link goes (a page anchor like "#contact" or a full URL).
 * @param children - Button text.
 * @param variant - `accent` (lime), `outline` (for dark backgrounds) or `dark`.
 * @param size - `md` (44px tall) or `lg` (52px tall).
 * @param external - Adds an arrow icon, for links that leave the site.
 * @param className - Extra classes, e.g. to make the button full width.
 * @param onClick - Optional click handler, e.g. to close the mobile menu.
 */
export function ButtonLink({
  href,
  children,
  variant = "accent",
  size = "md",
  external = false,
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full font-bold no-underline transition",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
      {external && <ArrowUpRightIcon size={16} />}
    </a>
  );
}

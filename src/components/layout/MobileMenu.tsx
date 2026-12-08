"use client";

/**
 * Mobile navigation. A client component because it keeps track of whether
 * the menu is open.
 */

import { useEffect, useId, useState } from "react";
import type { NavItem } from "@/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

/**
 * Menu button and drop-down panel shown below the `lg` breakpoint.
 * The panel closes when a link is tapped or Escape is pressed, and the button
 * tells screen readers whether it is open (aria-expanded).
 * @param items - The navigation links to show.
 */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    /**
     * Closes the menu when the Escape key is pressed.
     */
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  /**
   * Closes the menu. Called after a link is tapped so the page is visible again.
   */
  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-field-line text-paper"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-20 border-t border-ink-line bg-ink px-5 pb-6 pt-2 shadow-xl sm:px-8"
      >
        <nav aria-label="Main">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="flex min-h-12 items-center border-b border-ink-line text-lg font-medium text-on-dark no-underline hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="#contact" size="lg" onClick={close} className="mt-5 w-full justify-center">
          Plan your event
        </ButtonLink>
      </div>
    </div>
  );
}

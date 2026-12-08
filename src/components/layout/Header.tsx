/**
 * Site header: logo, desktop navigation and call-to-action button, plus the
 * mobile menu on smaller screens.
 */

import { navItems } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/**
 * Shows the full menu bar from the `lg` breakpoint (1024px). Below that the
 * menu bar and button are hidden and MobileMenu takes their place.
 */
export function Header() {
  return (
    <header className="relative bg-ink text-paper">
      <Container className="flex items-center justify-between gap-4 py-4 lg:py-5">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden gap-7 text-[15px] font-medium lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-on-dark no-underline hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden shrink-0 lg:block">
          <ButtonLink href="#contact">Plan your event</ButtonLink>
        </div>

        {/* Phones and tablets */}
        <MobileMenu items={navItems} />
      </Container>
    </header>
  );
}

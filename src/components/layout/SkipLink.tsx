/**
 * Skip link for keyboard and screen-reader users.
 */

/**
 * Hidden above the page until it receives keyboard focus, then lets users
 * jump past the header straight to the main content (WCAG 2.4.1).
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="absolute -top-24 left-4 z-10 rounded-lg bg-white px-5 py-3 font-bold text-ink focus:top-4"
    >
      Skip to main content
    </a>
  );
}

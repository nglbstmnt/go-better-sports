/**
 * Inline SVG icons. All are decorative (hidden from screen readers) and take
 * their colour from the surrounding text via `currentColor`.
 */

import type { ReactNode } from "react";

interface IconProps {
  size?: number;
  className?: string;
}

/**
 * Shared wrapper that sets the size, viewBox and stroke style for every icon.
 * @param size - Width and height in pixels. Defaults to 24.
 * @param className - Extra classes, e.g. a text colour.
 * @param children - The icon's SVG shapes.
 */
function Icon({ size = 24, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

/**
 * Calendar icon, used next to event dates.
 */
export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Icon>
  );
}

/**
 * Map pin icon, used next to event locations.
 */
export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>
  );
}

/**
 * Diagonal arrow, used on buttons that link to other sites.
 */
export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 17L17 7M9 7h8v8" />
    </Icon>
  );
}

/**
 * Camera icon for the event photography service.
 */
export function CameraIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </Icon>
  );
}

/**
 * Video camera icon for the video and highlight reels service.
 */
export function VideoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="M16 10l5-3v10l-5-3z" />
    </Icon>
  );
}

/**
 * Phone icon for the social media content service.
 */
export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M10 18h4" />
    </Icon>
  );
}

/**
 * Three-line "hamburger" icon on the button that opens the mobile menu.
 */
export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

/**
 * X icon on the button that closes the mobile menu.
 */
export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icon>
  );
}

/**
 * Filled heart, used on the charity run badge.
 */
export function HeartIcon({ size = 14, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="currentColor"
      />
    </svg>
  );
}

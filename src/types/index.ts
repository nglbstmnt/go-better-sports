/**
 * Shared TypeScript types for the site's content: events, services,
 * donations, navigation and the other data in src/data.
 */

export type EventCategory =
  | "Trail running"
  | "Pickleball"
  | "Community outreach"
  | "Running clinic";

export interface ScheduleDay {
  date: string;
  type: "Clinic" | "Tournament";
  time: string;
  venue: string;
}

export interface SportEvent {
  id: string;
  year: string;
  category: EventCategory;
  /** ISO date used for sorting (the event's last day). */
  sortKey: string;
  name: string;
  description: string;
  location: string;
  when: string;
  /** Shows the "Charity run" badge linking to the Giving section. */
  charity?: boolean;
  /** Multi-date series render as a full-width featured card. */
  schedule?: ScheduleDay[];
  courtsPerDay?: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  title: string;
  body: string;
}

export interface ProcessStepData {
  title: string;
  body: string;
}

export type MediaIcon = "camera" | "video" | "phone";

export interface MediaFeatureData {
  label: string;
  icon: MediaIcon;
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Donation {
  id: string;
  context: string;
  amount: string;
  amountLabel: string;
  description: string;
  tone: "rust" | "teal";
  image: ImageAsset & { position?: "top" | "center" };
  link?: { href: string; label: string };
}

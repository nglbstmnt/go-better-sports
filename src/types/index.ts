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

/** Contact details shown in the contact section. */
export interface ContactDetails {
  email: string;
  phone?: string;
  address?: string;
}

/**
 * All content that can be edited from the admin page. The public site reads
 * this from the database, falling back to the defaults in src/data.
 */
export interface SiteContent {
  events: SportEvent[];
  donations: Donation[];
  stats: Stat[];
  services: Service[];
  processSteps: ProcessStepData[];
  mediaFeatures: MediaFeatureData[];
  clients: string[];
  contact: ContactDetails;
}

/** Key of one editable part of the site content. */
export type SectionId = keyof SiteContent;

/** A message sent through the contact form. */
export interface Enquiry {
  id: string;
  /** ISO date and time the enquiry arrived. */
  receivedAt: string;
  name: string;
  email: string;
  eventType: string;
  details: string;
}

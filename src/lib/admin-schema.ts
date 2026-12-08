/**
 * Describes every editable section of the site: its fields, labels and rules.
 * One description drives both the admin forms (what inputs to show) and the
 * server-side checks (what is allowed to be saved). Safe to import anywhere.
 */

import type { SectionId } from "@/types";

/** Input types for single-value fields. */
export type ScalarType = "text" | "textarea" | "number" | "date" | "checkbox" | "select" | "url";

interface BaseField {
  /** Property name in the saved data. */
  key: string;
  /** Visible label in the admin form. */
  label: string;
  /** Optional hint shown under the input. */
  help?: string;
  required?: boolean;
}

/** A single value: text, number, date, checkbox, drop-down or link. */
export interface ScalarField extends BaseField {
  type: ScalarType;
  /** Choices for `select` fields. An empty string means "none". */
  options?: readonly string[];
  placeholder?: string;
}

/** A repeatable list of items, each with its own fields (e.g. schedule dates). */
export interface ListField extends BaseField {
  type: "list";
  itemLabel: string;
  fields: Field[];
}

/** A group of fields saved as one object (e.g. a donation's image). */
export interface GroupField extends BaseField {
  type: "group";
  fields: Field[];
  /** When every field in the group is empty, the group is left out. */
  optional?: boolean;
}

export type Field = ScalarField | ListField | GroupField;

/** One editable section, shown as a tab on the admin page. */
export interface SectionDef {
  id: SectionId;
  title: string;
  description: string;
  /** `list` of objects, a single `object`, or a list of plain `strings`. */
  kind: "list" | "object" | "strings";
  itemLabel?: string;
  fields: Field[];
  /** Builds the one-line title shown for each item in a list. */
  summary?: (item: Record<string, unknown>) => string;
  /** Generates each item's `id` from this field when saving. */
  idFrom?: string;
}

export const eventCategories = [
  "Trail running",
  "Pickleball",
  "Community outreach",
  "Running clinic",
] as const;

/** Every editable section, in tab order. */
export const sections: SectionDef[] = [
  {
    id: "events",
    title: "Events",
    description:
      "Events shown in \"Our events\", newest first by sort date. Add schedule dates to show an event as a full-width series card.",
    kind: "list",
    itemLabel: "event",
    idFrom: "name",
    summary: (item) => [item.year, item.name].filter(Boolean).join(" · "),
    fields: [
      { key: "name", label: "Event name", type: "text", required: true },
      { key: "category", label: "Category", type: "select", options: eventCategories, required: true, help: "Sets the cover colour." },
      { key: "year", label: "Year", type: "text", required: true, placeholder: "2026", help: "Used by the year filter." },
      { key: "when", label: "Date as shown", type: "text", required: true, placeholder: "September 6, 2026" },
      { key: "sortKey", label: "Sort date", type: "date", required: true, help: "The event's last day. Events are sorted by this." },
      { key: "location", label: "Location", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "charity", label: "Charity run (shows the badge linking to Giving back)", type: "checkbox" },
      { key: "courtsPerDay", label: "Courts per day", type: "number", help: "Optional. Shown on series cards." },
      {
        key: "schedule",
        label: "Schedule",
        type: "list",
        itemLabel: "date",
        help: "Optional. Each date becomes a tile on the series card.",
        fields: [
          { key: "date", label: "Date", type: "text", required: true, placeholder: "Sep 12" },
          { key: "type", label: "Type", type: "select", options: ["Clinic", "Tournament"], required: true },
          { key: "time", label: "Time", type: "text", required: true, placeholder: "9AM – 1PM" },
          { key: "venue", label: "Venue", type: "text", required: true },
        ],
      },
    ],
  },
  {
    id: "donations",
    title: "Donations",
    description: "Cards in the \"Giving back\" section.",
    kind: "list",
    itemLabel: "donation",
    idFrom: "context",
    summary: (item) => [item.amount, item.context].filter(Boolean).join(" · "),
    fields: [
      { key: "context", label: "Event and recipient", type: "text", required: true, placeholder: "Merrell Trail Challenge · The Cat House" },
      { key: "amount", label: "Amount", type: "text", required: true, placeholder: "₱60,000" },
      { key: "amountLabel", label: "Text under the amount", type: "text", required: true, placeholder: "donated" },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "tone", label: "Amount colour", type: "select", options: ["rust", "teal"], required: true },
      {
        key: "image",
        label: "Image",
        type: "group",
        fields: [
          { key: "src", label: "Image address", type: "text", required: true, help: "A file in public/images (e.g. /images/poster.jpg) or a full https:// address." },
          { key: "alt", label: "Image description (alt text)", type: "textarea", required: true },
          { key: "width", label: "Width (px)", type: "number", required: true },
          { key: "height", label: "Height (px)", type: "number", required: true },
          { key: "position", label: "Crop from", type: "select", options: ["", "top", "center"], help: "Leave empty to crop from the centre." },
        ],
      },
      {
        key: "link",
        label: "Button link (optional)",
        type: "group",
        optional: true,
        fields: [
          { key: "label", label: "Button text", type: "text", placeholder: "See the post on Facebook" },
          { key: "href", label: "Link address", type: "url", placeholder: "https://…" },
        ],
      },
    ],
  },
  {
    id: "stats",
    title: "Stats",
    description: "Figures in the grid at the top of the page.",
    kind: "list",
    itemLabel: "stat",
    summary: (item) => [item.value, item.label].filter(Boolean).join(" "),
    fields: [
      { key: "value", label: "Figure", type: "text", required: true, placeholder: "120+" },
      { key: "label", label: "Label", type: "text", required: true, placeholder: "Events delivered" },
    ],
  },
  {
    id: "services",
    title: "Services",
    description: "Cards in \"What we organise\". They are numbered automatically.",
    kind: "list",
    itemLabel: "service",
    summary: (item) => String(item.title ?? ""),
    fields: [
      { key: "title", label: "Service", type: "text", required: true },
      { key: "body", label: "Description", type: "textarea", required: true },
    ],
  },
  {
    id: "processSteps",
    title: "How we work",
    description: "Numbered steps in the \"How we work\" section.",
    kind: "list",
    itemLabel: "step",
    summary: (item) => String(item.title ?? ""),
    fields: [
      { key: "title", label: "Step", type: "text", required: true },
      { key: "body", label: "Description", type: "textarea", required: true },
    ],
  },
  {
    id: "mediaFeatures",
    title: "Media",
    description: "Services listed in the event media section.",
    kind: "list",
    itemLabel: "media service",
    summary: (item) => String(item.label ?? ""),
    fields: [
      { key: "label", label: "Service", type: "text", required: true },
      { key: "icon", label: "Icon", type: "select", options: ["camera", "video", "phone"], required: true },
    ],
  },
  {
    id: "clients",
    title: "Clients",
    description: "Names in the \"Trusted by\" strip.",
    kind: "strings",
    itemLabel: "client",
    fields: [{ key: "value", label: "Client name", type: "text", required: true }],
  },
  {
    id: "contact",
    title: "Contact",
    description: "Details shown in the contact section.",
    kind: "object",
    fields: [
      { key: "email", label: "Email", type: "text", required: true },
      { key: "phone", label: "Phone", type: "text" },
      { key: "address", label: "Address", type: "textarea" },
    ],
  },
];

/**
 * Finds a section's description by id.
 * @param id - The section id, e.g. "events".
 * @returns The section, or undefined if there is no section with that id.
 */
export function getSection(id: string): SectionDef | undefined {
  return sections.find((section) => section.id === id);
}

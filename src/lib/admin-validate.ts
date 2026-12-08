/**
 * Server-side checks for content submitted from the admin page.
 * Walks the section's field descriptions (see admin-schema.ts), trims text,
 * converts numbers, rejects anything invalid and drops unknown properties,
 * so only clean, expected data reaches the database.
 */

import type { Field, ScalarField, SectionDef } from "./admin-schema";

const MAX_TEXT = 4000;
const MAX_ITEMS = 300;

/** A problem with submitted content, written for the person editing it. */
export class ValidationError extends Error {}

type Rec = Record<string, unknown>;

/** True when a value is empty: undefined, null, an empty string or empty list. */
function isEmpty(value: unknown): boolean {
  return value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);
}

/**
 * Checks and converts one single-value field.
 * @param field - The field's description.
 * @param raw - The submitted value.
 * @param where - Where the field is, for error messages (e.g. "Event 2").
 * @returns The clean value, or undefined for an empty optional field.
 */
function cleanScalar(field: ScalarField, raw: unknown, where: string): unknown {
  const label = `${where}"${field.label}"`;

  if (field.type === "checkbox") return raw === true || raw === "true" || raw === "on";

  const text = typeof raw === "number" ? String(raw) : typeof raw === "string" ? raw.trim() : "";
  if (text === "") {
    if (field.required) throw new ValidationError(`${label} is required.`);
    return undefined;
  }
  if (text.length > MAX_TEXT) throw new ValidationError(`${label} is too long.`);

  switch (field.type) {
    case "number": {
      const number = Number(text);
      if (!Number.isFinite(number) || number < 0) throw new ValidationError(`${label} must be a positive number.`);
      return number;
    }
    case "date":
      if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) throw new ValidationError(`${label} must be a date.`);
      return text;
    case "url":
      if (!/^https?:\/\//i.test(text)) throw new ValidationError(`${label} must start with https://`);
      return text;
    case "select":
      if (!field.options?.includes(text)) throw new ValidationError(`${label} has an unknown choice.`);
      return text;
    default:
      return text;
  }
}

/**
 * Checks an object against a list of field descriptions.
 * @param fields - The fields the object should have.
 * @param raw - The submitted object.
 * @param where - Where the object is, for error messages.
 * @returns A new object holding only the described fields, cleaned.
 */
function cleanFields(fields: Field[], raw: unknown, where: string): Rec {
  const input = (raw && typeof raw === "object" ? raw : {}) as Rec;
  const output: Rec = {};
  for (const field of fields) {
    const value = cleanField(field, input[field.key], where);
    if (value !== undefined) output[field.key] = value;
  }
  return output;
}

/**
 * Checks one field of any kind: single value, group or list.
 * @returns The clean value, or undefined when it should be left out.
 */
function cleanField(field: Field, raw: unknown, where: string): unknown {
  if (field.type === "group") {
    const value = cleanFieldsOptional(field.fields, raw, `${where}${field.label}: `, field.optional);
    if (value === undefined && field.required) throw new ValidationError(`${where}"${field.label}" is required.`);
    return value;
  }
  if (field.type === "list") {
    const items = Array.isArray(raw) ? raw : [];
    if (items.length > MAX_ITEMS) throw new ValidationError(`${where}"${field.label}" has too many items.`);
    const cleaned = items.map((item, i) => cleanFields(field.fields, item, `${where}${field.itemLabel} ${i + 1}: `));
    if (cleaned.length === 0) {
      if (field.required) throw new ValidationError(`${where}"${field.label}" needs at least one item.`);
      return undefined;
    }
    return cleaned;
  }
  return cleanScalar(field, raw, where);
}

/**
 * Like cleanFields, but for optional groups: when every value is empty the
 * whole group is left out instead of being checked.
 */
function cleanFieldsOptional(fields: Field[], raw: unknown, where: string, optional?: boolean): Rec | undefined {
  if (optional) {
    const input = (raw && typeof raw === "object" ? raw : {}) as Rec;
    if (fields.every((field) => isEmpty(typeof input[field.key] === "string" ? (input[field.key] as string).trim() : input[field.key]))) {
      return undefined;
    }
    // Once anything is filled in, every field in the group is needed.
    return cleanFields(fields.map((field) => ({ ...field, required: true }) as Field), raw, where);
  }
  return cleanFields(fields, raw, where);
}

/**
 * Turns text into a URL-friendly id, e.g. "Merrell Trail 2026" → "merrell-trail-2026".
 * @param text - Any text.
 */
function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "item"
  );
}

/**
 * Checks a whole submitted section and returns the clean value to save.
 * @param section - The section's description.
 * @param raw - The submitted value (parsed from the form's JSON).
 * @throws ValidationError when something is missing or invalid.
 */
export function cleanSection(section: SectionDef, raw: unknown): unknown {
  if (section.kind === "object") return cleanFields(section.fields, raw, "");

  if (!Array.isArray(raw)) throw new ValidationError("The submitted content isn't a list.");
  if (raw.length > MAX_ITEMS) throw new ValidationError("Too many items.");
  const label = section.itemLabel ?? "item";
  const capitalised = label.charAt(0).toUpperCase() + label.slice(1);

  if (section.kind === "strings") {
    return raw.map((value, i) => {
      const text = typeof value === "string" ? value.trim() : "";
      if (!text) throw new ValidationError(`${capitalised} ${i + 1} is empty.`);
      if (text.length > MAX_TEXT) throw new ValidationError(`${capitalised} ${i + 1} is too long.`);
      return text;
    });
  }

  const usedIds = new Set<string>();
  return raw.map((item, i) => {
    const cleaned = cleanFields(section.fields, item, `${capitalised} ${i + 1}: `);
    if (section.idFrom) {
      const base = slugify(String(cleaned[section.idFrom] ?? label));
      let id = base;
      for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
      usedIds.add(id);
      cleaned.id = id;
    }
    return cleaned;
  });
}

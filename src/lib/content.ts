/**
 * Reading and saving the editable site content. Server-side only.
 */

import { connection } from "next/server";
import type { SectionId, SiteContent } from "@/types";
import { defaultContent } from "@/data/defaults";
import { getJSON, setJSON } from "./store";

const CONTENT_KEY = "gbs:content";

/**
 * Returns the content to show on the site: saved sections from the database,
 * with the defaults from src/data filling in anything not saved yet.
 * Waits for a real request, so the page always shows the latest saved content.
 */
export async function getContent(): Promise<SiteContent> {
  await connection();
  let saved: Partial<SiteContent> | null = null;
  try {
    saved = await getJSON<Partial<SiteContent>>(CONTENT_KEY);
  } catch (error) {
    // If the database is unreachable, keep the site up with the defaults.
    console.error("Could not load saved content, showing defaults.", error);
  }
  return { ...defaultContent, ...(saved ?? {}) };
}

/**
 * Saves one section of the content, leaving the other sections as they are.
 * @param id - Which section to save.
 * @param value - The section's new, already validated content.
 */
export async function saveSection<K extends SectionId>(id: K, value: SiteContent[K]): Promise<void> {
  const saved = (await getJSON<Partial<SiteContent>>(CONTENT_KEY)) ?? {};
  saved[id] = value;
  await setJSON(CONTENT_KEY, saved);
}

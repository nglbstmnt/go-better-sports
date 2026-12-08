/**
 * Storing and reading contact-form enquiries. Server-side only.
 */

import { randomUUID } from "crypto";
import type { Enquiry } from "@/types";
import { listAll, listPrepend, listRemove } from "./store";

const ENQUIRIES_KEY = "gbs:enquiries";

/**
 * Saves a new enquiry. Keeps the 500 most recent.
 * @param input - The visitor's name, email, event type and message.
 * @returns The saved enquiry, with its id and time received.
 */
export async function addEnquiry(input: Omit<Enquiry, "id" | "receivedAt">): Promise<Enquiry> {
  const enquiry: Enquiry = { id: randomUUID(), receivedAt: new Date().toISOString(), ...input };
  await listPrepend(ENQUIRIES_KEY, enquiry);
  return enquiry;
}

/** Returns every saved enquiry, newest first. */
export async function listEnquiries(): Promise<Enquiry[]> {
  return listAll<Enquiry>(ENQUIRIES_KEY);
}

/**
 * Deletes one enquiry.
 * @param id - The enquiry's id.
 */
export async function deleteEnquiry(id: string): Promise<void> {
  await listRemove<Enquiry>(ENQUIRIES_KEY, (enquiry) => enquiry.id === id);
}

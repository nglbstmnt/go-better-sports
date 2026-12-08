"use server";

/**
 * Public server actions, used by forms on the main site.
 */

import { addEnquiry } from "@/lib/enquiries";
import type { EnquiryState } from "@/lib/form-states";

/** Loose email check: something@something.something. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Reads a text field from a form, trimmed and limited in length.
 * @param formData - The submitted form.
 * @param name - Field name.
 * @param max - Longest allowed length; longer text is cut off.
 */
function text(formData: FormData, name: string, max: number): string {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

/**
 * Checks and saves a contact-form enquiry so it appears in the admin inbox.
 * @param _previous - The form's previous result (unused).
 * @param formData - The contact form.
 * @returns A success message, or which fields need fixing.
 */
export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Hidden "company" field: people never see it, but spam bots fill it in.
  if (text(formData, "company", 200)) {
    return { status: "success", message: "Thanks! We'll get back to you soon." };
  }

  const name = text(formData, "name", 200);
  const email = text(formData, "email", 320);
  const eventType = text(formData, "event-type", 100);
  const details = text(formData, "details", 5000);

  const fieldErrors: EnquiryState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Enter your name.";
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = "Enter an email address like name@example.com.";
  if (!details) fieldErrors.details = "Tell us a little about your event.";
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  try {
    await addEnquiry({ name, email, eventType, details });
  } catch (error) {
    console.error("Could not save enquiry.", error);
    return {
      status: "error",
      message: "Sorry, your message couldn't be sent. Please email us instead.",
    };
  }
  return { status: "success", message: "Thanks! Your enquiry was sent. We'll get back to you soon." };
}

"use server";

/**
 * Server actions for the admin page. Each one checks access itself, because
 * server actions can be called directly, not only from the admin forms.
 */

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SectionId, SiteContent } from "@/types";
import { getSection } from "@/lib/admin-schema";
import { ValidationError, cleanSection } from "@/lib/admin-validate";
import { checkPassword, createSession, destroySession, isValidLink, requireAdmin } from "@/lib/auth";
import { saveSection } from "@/lib/content";
import { deleteEnquiry } from "@/lib/enquiries";
import type { DeleteResult, LoginState, SaveState } from "@/lib/form-states";

/** Waits a moment, to slow down repeated password guesses. */
function pause(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Signs the admin in. Needs both the secret link and the password.
 * @param secret - The secret from the admin link (bound by the page).
 * @param _previous - The form's previous result (unused).
 * @param formData - The sign-in form, with a `password` field.
 */
export async function login(secret: string, _previous: LoginState, formData: FormData): Promise<LoginState> {
  if (!isValidLink(secret) || !checkPassword(formData.get("password"))) {
    await pause(800);
    return { error: "That password isn't right. Try again." };
  }
  await createSession();
  redirect(`/admin/${secret}`);
}

/**
 * Signs the admin out and returns to the sign-in form.
 * @param secret - The secret from the admin link (bound by the page).
 */
export async function logout(secret: string): Promise<void> {
  await destroySession();
  redirect(`/admin/${secret}`);
}

/**
 * Checks and saves one section of the site content, then refreshes the
 * public page so visitors see the change.
 * @param sectionId - Which section is being saved (bound by the page).
 * @param _previous - The form's previous result (unused).
 * @param formData - The editor form, with the section as JSON in `payload`.
 */
export async function saveSectionAction(
  sectionId: SectionId,
  _previous: SaveState,
  formData: FormData,
): Promise<SaveState> {
  try {
    await requireAdmin();
    const section = getSection(sectionId);
    if (!section) return { status: "error", message: "Unknown section." };

    let raw: unknown;
    try {
      raw = JSON.parse(String(formData.get("payload") ?? ""));
    } catch {
      return { status: "error", message: "The form couldn't be read. Reload the page and try again." };
    }

    const value = cleanSection(section, raw) as SiteContent[typeof sectionId];
    await saveSection(sectionId, value);
    revalidatePath("/");
    return {
      status: "saved",
      message: "Saved. The live site now shows these changes.",
      value,
      savedAt: Date.now(),
    };
  } catch (error) {
    const message =
      error instanceof ValidationError || error instanceof Error ? error.message : "Something went wrong while saving.";
    return { status: "error", message, savedAt: Date.now() };
  }
}

/**
 * Deletes one enquiry from the inbox. Called from the inbox after the admin
 * confirms. Refreshing the admin route updates the tab's enquiry count
 * without reloading the page.
 * @param secret - The secret from the admin link (bound by the page).
 * @param id - The enquiry's id.
 * @returns Whether it worked, with a message if it didn't.
 */
export async function deleteEnquiryAction(secret: string, id: string): Promise<DeleteResult> {
  try {
    await requireAdmin();
    if (typeof id !== "string" || !id) return { ok: false, error: "No enquiry was selected." };
    await deleteEnquiry(id);
    revalidatePath(`/admin/${secret}`);
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "The enquiry couldn't be deleted." };
  }
}

/**
 * Result shapes returned by server actions to the forms that call them.
 * Kept in their own file so client components can import the types.
 */

/** Result of the admin sign-in form. */
export interface LoginState {
  error?: string;
}

/** Result of saving one admin section. */
export interface SaveState {
  status: "idle" | "saved" | "error";
  message?: string;
  /** The cleaned content as saved, so the editor can show generated ids. */
  value?: unknown;
  /** Changes on every save, so the editor knows a new result arrived. */
  savedAt?: number;
}

/** Result of the public contact form. */
export interface EnquiryState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "details", string>>;
}

/** Result of deleting an enquiry from the admin inbox. */
export interface DeleteResult {
  ok: boolean;
  error?: string;
}

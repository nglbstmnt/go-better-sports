"use client";

/**
 * Enquiry form. Sends messages to the `submitEnquiry` server action, which
 * saves them to the admin page's Enquiries inbox.
 */

import { useActionState, useEffect, useRef } from "react";
import { submitEnquiry } from "@/app/actions";
import { eventTypeOptions } from "@/data/site";
import type { EnquiryState } from "@/lib/form-states";
import { SelectField, TextAreaField, TextField } from "@/components/ui/FormField";

const initialState: EnquiryState = { status: "idle" };

/**
 * Name, email, event type and details fields with a submit button.
 * Shows errors next to the fields that need fixing, a message after sending,
 * and clears the form once an enquiry is sent.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the fields after a successful send.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const errors = state.fieldErrors ?? {};

  return (
    <form
      ref={formRef}
      action={formAction}
      aria-label="Event enquiry"
      noValidate
      className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] rounded-[20px] bg-ink p-5 text-paper sm:p-8"
    >
      <TextField label="Your name" name="name" autoComplete="name" placeholder="Full name" required error={errors.name} />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        required
        error={errors.email}
      />
      <SelectField label="Type of event" name="event-type" options={eventTypeOptions} />
      <TextAreaField
        label="Tell us more"
        name="details"
        rows={4}
        placeholder="Date, location, expected participants…"
        required
        error={errors.details}
      />

      {/* Spam trap: hidden from people, but bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="h-[52px] cursor-pointer rounded-full bg-accent text-base font-bold text-ink hover:brightness-95 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>

      <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold">
        {state.status === "success" && <span className="text-accent">{state.message}</span>}
        {state.status === "error" && <span className="text-error-on-dark">{state.message}</span>}
      </p>
    </form>
  );
}

"use client";

/**
 * Enquiry form. A client component so it can handle submission in the browser.
 */

import type { FormEvent } from "react";
import { eventTypeOptions } from "@/data/site";
import { SelectField, TextAreaField, TextField } from "@/components/ui/FormField";

/**
 * Name, email, event type and details fields with a submit button.
 * Not connected yet: see handleSubmit.
 */
export function ContactForm() {
  /**
   * Stops the browser's default page reload. Replace the TODO with code that
   * sends the form data to an API route, server action or form service.
   * @param event - The form's submit event.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send new FormData(event.currentTarget) to your backend.
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Event enquiry"
      className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px] rounded-[20px] bg-ink p-5 text-paper sm:p-8"
    >
      <TextField label="Your name" name="name" autoComplete="name" placeholder="Full name" />
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
      />
      <SelectField label="Type of event" name="event-type" options={eventTypeOptions} />
      <TextAreaField
        label="Tell us more"
        name="details"
        rows={4}
        placeholder="Date, location, expected participants…"
      />
      <button
        type="submit"
        className="h-[52px] cursor-pointer rounded-full bg-accent text-base font-bold text-ink hover:brightness-95"
      >
        Send enquiry
      </button>
    </form>
  );
}

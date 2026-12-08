/**
 * Inbox of messages sent through the contact form.
 */

import type { Enquiry } from "@/types";

interface EnquiriesInboxProps {
  enquiries: Enquiry[];
  /** The delete server action with the link secret already bound. */
  deleteAction: (formData: FormData) => Promise<void>;
}

/**
 * Formats a stored ISO time for display in Philippine time.
 * @param iso - Time the enquiry arrived.
 */
function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Manila",
  }).format(new Date(iso));
}

/**
 * Lists enquiries newest first, each with a reply link and a delete button.
 * @param enquiries - The saved enquiries.
 * @param deleteAction - Server action that deletes one enquiry by id.
 */
export function EnquiriesInbox({ enquiries, deleteAction }: EnquiriesInboxProps) {
  if (enquiries.length === 0) {
    return (
      <p className="rounded-2xl border border-line bg-white p-6 text-muted">
        No enquiries yet. Messages sent through the contact form will appear here.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {enquiries.map((enquiry) => (
        <li key={enquiry.id} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-extrabold">{enquiry.name}</h3>
              <p className="text-sm text-muted">
                <time dateTime={enquiry.receivedAt}>{formatTime(enquiry.receivedAt)}</time>
                {enquiry.eventType && <> · {enquiry.eventType}</>}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${enquiry.email}?subject=${encodeURIComponent("Your Go Better Sports enquiry")}`}
                className="inline-flex min-h-10 items-center rounded-full bg-ink px-4 text-sm font-bold text-paper no-underline hover:bg-meta"
              >
                Reply
              </a>
              <form action={deleteAction}>
                <input type="hidden" name="id" value={enquiry.id} />
                <button
                  type="submit"
                  aria-label={`Delete enquiry from ${enquiry.name}`}
                  className="min-h-10 cursor-pointer rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-ember hover:bg-pill"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
          <p className="mt-2 break-words text-sm font-semibold">{enquiry.email}</p>
          <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-relaxed">{enquiry.details}</p>
        </li>
      ))}
    </ul>
  );
}

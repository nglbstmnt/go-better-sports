"use client";

/**
 * Inbox of messages sent through the contact form, with confirm-before-delete.
 * Deleting removes the enquiry from the list straight away, without reloading
 * the page, and puts it back with a message if the server couldn't delete it.
 */

import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";
import type { Enquiry } from "@/types";
import type { DeleteResult } from "@/lib/form-states";

/** An enquiry plus its arrival time, already formatted on the server. */
export type InboxEnquiry = Enquiry & { receivedLabel: string };

interface EnquiriesInboxProps {
  enquiries: InboxEnquiry[];
  /** The delete server action with the link secret already bound. */
  deleteAction: (id: string) => Promise<DeleteResult>;
}

const buttonBase =
  "min-h-10 cursor-pointer rounded-full px-4 text-sm font-semibold disabled:cursor-wait disabled:opacity-60";

/**
 * Lists enquiries newest first, each with Reply and Delete buttons.
 * Delete asks for confirmation inside the card before anything is removed.
 * @param enquiries - The saved enquiries.
 * @param deleteAction - Server action that deletes one enquiry by id.
 */
export function EnquiriesInbox({ enquiries, deleteAction }: EnquiriesInboxProps) {
  const [visible, removeOptimistic] = useOptimistic(enquiries, (list, id: string) =>
    list.filter((enquiry) => enquiry.id !== id),
  );
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const listRef = useRef<HTMLDivElement>(null);

  /**
   * Removes the enquiry from view, asks the server to delete it, and shows
   * the outcome. If deleting fails, the enquiry reappears.
   * @param enquiry - The enquiry to delete.
   */
  function confirmDelete(enquiry: InboxEnquiry) {
    setConfirmingId(null);
    setStatus(null);
    startTransition(async () => {
      removeOptimistic(enquiry.id);
      const result = await deleteAction(enquiry.id);
      setStatus(
        result.ok
          ? { tone: "ok", text: `Deleted the enquiry from ${enquiry.name}.` }
          : { tone: "error", text: result.error ?? "The enquiry couldn't be deleted." },
      );
      // The deleted card had focus; move it somewhere sensible.
      listRef.current?.focus();
    });
  }

  return (
    <div ref={listRef} tabIndex={-1} className="outline-none">
      <p role="status" aria-live="polite" className="mb-4 min-h-6 text-sm font-semibold">
        {status && <span className={status.tone === "ok" ? "text-forest" : "text-ember"}>{status.text}</span>}
      </p>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-line bg-white p-6 text-muted">
          No enquiries yet. Messages sent through the contact form will appear here.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {visible.map((enquiry) => (
            <EnquiryCard
              key={enquiry.id}
              enquiry={enquiry}
              confirming={confirmingId === enquiry.id}
              busy={pending}
              onAskDelete={() => {
                setStatus(null);
                setConfirmingId(enquiry.id);
              }}
              onCancel={() => setConfirmingId(null)}
              onConfirm={() => confirmDelete(enquiry)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

interface EnquiryCardProps {
  enquiry: InboxEnquiry;
  /** True while this card is asking "Delete this enquiry?". */
  confirming: boolean;
  /** True while a delete is in progress. */
  busy: boolean;
  onAskDelete: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * One enquiry. When `confirming` is true, the buttons are replaced by a
 * confirmation message with "Yes, delete" and "Cancel"; focus moves to
 * Cancel so a stray Enter doesn't delete, and Escape cancels.
 */
function EnquiryCard({ enquiry, confirming, busy, onAskDelete, onCancel, onConfirm }: EnquiryCardProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);
  const wasConfirming = useRef(false);

  // Move focus into the confirmation, and back to Delete when it closes.
  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (wasConfirming.current) deleteRef.current?.focus();
    wasConfirming.current = confirming;
  }, [confirming]);

  const confirmId = `confirm-${enquiry.id}`;

  return (
    <li className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-extrabold">{enquiry.name}</h3>
          <p className="text-sm text-muted">
            <time dateTime={enquiry.receivedAt}>{enquiry.receivedLabel}</time>
            {enquiry.eventType && <> · {enquiry.eventType}</>}
          </p>
        </div>
        {!confirming && (
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${enquiry.email}?subject=${encodeURIComponent("Your Go Better Sports enquiry")}`}
              className="inline-flex min-h-10 items-center rounded-full bg-ink px-4 text-sm font-bold text-paper no-underline hover:bg-meta"
            >
              Reply
            </a>
            <button
              ref={deleteRef}
              type="button"
              disabled={busy}
              onClick={onAskDelete}
              aria-label={`Delete enquiry from ${enquiry.name}`}
              className={`${buttonBase} border border-line-strong bg-white text-ember hover:bg-pill`}
            >
              Delete
            </button>
          </div>
        )}
      </div>

      {confirming && (
        <div
          role="group"
          aria-labelledby={confirmId}
          onKeyDown={(event) => {
            if (event.key === "Escape") onCancel();
          }}
          className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-ember bg-charity p-4"
        >
          <p id={confirmId} className="mr-auto text-sm font-semibold text-charity-ink">
            Delete this enquiry from {enquiry.name}? This can&apos;t be undone.
          </p>
          <button
            type="button"
            onClick={onConfirm}
            className={`${buttonBase} bg-ember font-bold text-white hover:brightness-110`}
          >
            Yes, delete
          </button>
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className={`${buttonBase} border border-line-strong bg-white text-ink hover:bg-pill`}
          >
            Cancel
          </button>
        </div>
      )}

      <p className="mt-2 break-words text-sm font-semibold">{enquiry.email}</p>
      <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-relaxed">{enquiry.details}</p>
    </li>
  );
}

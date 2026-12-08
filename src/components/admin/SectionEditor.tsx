"use client";

/**
 * Editor for one section of site content, with a Save button.
 */

import { useActionState, useEffect, useState } from "react";
import type { SectionId } from "@/types";
import { getSection } from "@/lib/admin-schema";
import type { SaveState } from "@/lib/form-states";
import { FieldsEditor, ListEditor, StringListEditor } from "./editors";

type Rec = Record<string, unknown>;

interface SectionEditorProps {
  sectionId: SectionId;
  /** The section's current saved content. */
  initialValue: unknown;
  /** The save server action with the section id already bound. */
  action: (previous: SaveState, formData: FormData) => Promise<SaveState>;
}

/**
 * Shows the right editor for a section (list, single object or list of
 * names), tracks unsaved changes and sends everything to the server on Save.
 * After saving, it shows the cleaned version returned by the server.
 */
export function SectionEditor({ sectionId, initialValue, action }: SectionEditorProps) {
  const section = getSection(sectionId);
  const [value, setValue] = useState<unknown>(initialValue);
  const [savedJson, setSavedJson] = useState(() => JSON.stringify(initialValue));
  const [state, formAction, pending] = useActionState(action, { status: "idle" });

  // When a save succeeds, show the server's cleaned copy and clear "unsaved".
  useEffect(() => {
    if (state.status === "saved" && state.value !== undefined) {
      setValue(state.value);
      setSavedJson(JSON.stringify(state.value));
    }
  }, [state.savedAt, state.status, state.value]);

  if (!section) return null;
  const dirty = JSON.stringify(value) !== savedJson;

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="payload" value={JSON.stringify(value)} />

      {section.kind === "object" && (
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <FieldsEditor fields={section.fields} value={(value as Rec) ?? {}} onChange={setValue} idPrefix={section.id} />
        </div>
      )}
      {section.kind === "strings" && (
        <StringListEditor
          itemLabel={section.itemLabel ?? "item"}
          value={(value as string[]) ?? []}
          onChange={setValue}
          idPrefix={section.id}
        />
      )}
      {section.kind === "list" && (
        <ListEditor
          fields={section.fields}
          itemLabel={section.itemLabel ?? "item"}
          value={(value as Rec[]) ?? []}
          onChange={setValue}
          idPrefix={section.id}
          summary={section.summary}
        />
      )}

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-4 border-t border-line bg-paper/95 px-5 py-4 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <button
          type="submit"
          disabled={pending || !dirty}
          className="h-11 cursor-pointer rounded-full bg-ink px-6 font-bold text-paper hover:bg-meta disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        <p role="status" aria-live="polite" className="text-sm font-semibold">
          {pending
            ? ""
            : state.status === "error"
              ? <span className="text-ember">{state.message}</span>
              : dirty
                ? <span className="text-muted">You have unsaved changes.</span>
                : state.status === "saved"
                  ? <span className="text-forest">{state.message}</span>
                  : ""}
        </p>
      </div>
    </form>
  );
}

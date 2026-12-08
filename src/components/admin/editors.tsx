"use client";

/**
 * Form editors for the admin page, built from the field descriptions in
 * src/lib/admin-schema.ts. They edit plain values in memory; the
 * SectionEditor sends the result to the server when you press Save.
 */

import { useRef, useState } from "react";
import type { Field, ScalarField } from "@/lib/admin-schema";

type Rec = Record<string, unknown>;

const inputClass =
  "w-full rounded-lg border border-field-line bg-white px-3 py-2 text-[15px] text-ink";
const smallButton =
  "min-h-9 cursor-pointer rounded-full border border-line-strong bg-white px-3 text-sm font-semibold text-ink hover:bg-pill disabled:cursor-not-allowed disabled:opacity-40";

/**
 * The starting value for a new, empty field.
 * @param field - The field's description.
 */
export function emptyValue(field: Field): unknown {
  switch (field.type) {
    case "checkbox":
      return false;
    case "list":
      return [];
    case "group":
      return emptyItem(field.fields);
    case "select":
      return field.required ? (field.options?.[0] ?? "") : "";
    default:
      return "";
  }
}

/**
 * A new item with every field set to its empty value.
 * @param fields - The item's fields.
 */
export function emptyItem(fields: Field[]): Rec {
  return Object.fromEntries(fields.map((field) => [field.key, emptyValue(field)]));
}

/**
 * Returns a copy of a list with one item moved.
 * @param list - The original list.
 * @param from - Index of the item to move.
 * @param to - Index to move it to.
 */
function move<T>(list: T[], from: number, to: number): T[] {
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

/**
 * Keeps a stable React key for each list item, so inputs keep focus and
 * open/closed state when items are added, removed or moved.
 * @param length - Current number of items.
 */
function useItemKeys(length: number) {
  const counter = useRef(0);
  const [keys, setKeys] = useState<number[]>(() => Array.from({ length }, () => counter.current++));
  // If the list was replaced from outside (e.g. after saving), rebuild keys.
  const synced = keys.length === length ? keys : Array.from({ length }, (_, i) => keys[i] ?? counter.current++);
  return {
    keys: synced,
    /** Adds a key for a new item at the end and returns it. */
    add: () => {
      const key = counter.current++;
      setKeys([...synced, key]);
      return key;
    },
    remove: (index: number) => setKeys(synced.filter((_, i) => i !== index)),
    move: (from: number, to: number) => setKeys(move(synced, from, to)),
  };
}

interface ScalarInputProps {
  field: ScalarField;
  value: unknown;
  onChange: (value: unknown) => void;
  id: string;
}

/**
 * One labelled input for a single-value field: text, number, date, checkbox,
 * drop-down or link.
 */
function ScalarInput({ field, value, onChange, id }: ScalarInputProps) {
  const helpId = field.help ? `${id}-help` : undefined;
  const label = (
    <>
      {field.label}
      {field.required && <span className="text-subtle"> (required)</span>}
    </>
  );

  if (field.type === "checkbox") {
    return (
      <label htmlFor={id} className="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input
          id={id}
          type="checkbox"
          checked={value === true}
          onChange={(event) => onChange(event.target.checked)}
          className="size-5 accent-ink"
        />
        {field.label}
      </label>
    );
  }

  const text = value === undefined || value === null ? "" : String(value);
  let control;
  if (field.type === "textarea") {
    control = (
      <textarea
        id={id}
        rows={3}
        value={text}
        placeholder={field.placeholder}
        aria-describedby={helpId}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} resize-y`}
      />
    );
  } else if (field.type === "select") {
    control = (
      <select
        id={id}
        value={text}
        aria-describedby={helpId}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} h-11`}
      >
        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option === "" ? "(none)" : option}
          </option>
        ))}
      </select>
    );
  } else {
    control = (
      <input
        id={id}
        type={field.type === "url" ? "url" : field.type}
        inputMode={field.type === "number" ? "numeric" : undefined}
        min={field.type === "number" ? 0 : undefined}
        value={text}
        placeholder={field.placeholder}
        aria-describedby={helpId}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} h-11`}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {control}
      {field.help && (
        <p id={helpId} className="text-[13px] text-muted">
          {field.help}
        </p>
      )}
    </div>
  );
}

interface FieldsEditorProps {
  fields: Field[];
  value: Rec;
  onChange: (value: Rec) => void;
  /** Prefix for input ids, so every id on the page is unique. */
  idPrefix: string;
}

/**
 * Edits an object: one input per field, with groups and lists nested inside.
 * Single-value fields sit in a two-column grid on wide screens.
 */
export function FieldsEditor({ fields, value, onChange, idPrefix }: FieldsEditorProps) {
  /** Updates one property of the object. */
  const set = (key: string, next: unknown) => onChange({ ...value, [key]: next });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `${idPrefix}-${field.key}`;
        if (field.type === "group") {
          return (
            <fieldset key={field.key} className="rounded-xl border border-line p-4 sm:col-span-2">
              <legend className="px-1 text-sm font-bold">{field.label}</legend>
              <FieldsEditor
                fields={field.fields}
                value={(value[field.key] as Rec) ?? emptyItem(field.fields)}
                onChange={(next) => set(field.key, next)}
                idPrefix={id}
              />
            </fieldset>
          );
        }
        if (field.type === "list") {
          return (
            <fieldset key={field.key} className="rounded-xl border border-line p-4 sm:col-span-2">
              <legend className="px-1 text-sm font-bold">{field.label}</legend>
              {field.help && <p className="mb-3 text-[13px] text-muted">{field.help}</p>}
              <ListEditor
                fields={field.fields}
                itemLabel={field.itemLabel}
                value={(value[field.key] as Rec[]) ?? []}
                onChange={(next) => set(field.key, next)}
                idPrefix={id}
              />
            </fieldset>
          );
        }
        const wide = field.type === "textarea" || field.type === "checkbox";
        return (
          <div key={field.key} className={wide ? "sm:col-span-2" : undefined}>
            <ScalarInput field={field} value={value[field.key]} onChange={(next) => set(field.key, next)} id={id} />
          </div>
        );
      })}
    </div>
  );
}

interface ItemControlsProps {
  index: number;
  count: number;
  itemLabel: string;
  onMove: (to: number) => void;
  onRemove: () => void;
}

/** Move up, move down and remove buttons for one list item. */
function ItemControls({ index, count, itemLabel, onMove, onRemove }: ItemControlsProps) {
  const position = `${itemLabel} ${index + 1}`;
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={smallButton} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move ${position} up`}>
        ↑ Up
      </button>
      <button type="button" className={smallButton} disabled={index === count - 1} onClick={() => onMove(index + 1)} aria-label={`Move ${position} down`}>
        ↓ Down
      </button>
      <button type="button" className={`${smallButton} text-ember`} onClick={onRemove} aria-label={`Remove ${position}`}>
        Remove
      </button>
    </div>
  );
}

interface ListEditorProps {
  fields: Field[];
  itemLabel: string;
  value: Rec[];
  onChange: (value: Rec[]) => void;
  idPrefix: string;
  /** Builds each item's title. When given, items fold open and closed. */
  summary?: (item: Rec) => string;
}

/**
 * Edits a list of objects: add, remove, reorder and edit each item.
 * Top-level lists (with a summary) show each item as a fold-out panel;
 * nested lists, like event schedules, show items as simple cards.
 */
export function ListEditor({ fields, itemLabel, value, onChange, idPrefix, summary }: ListEditorProps) {
  const keys = useItemKeys(value.length);
  const [openKeys, setOpenKeys] = useState<Set<number>>(new Set());

  /** Adds an empty item at the end and opens it. */
  const add = () => {
    const key = keys.add();
    setOpenKeys(new Set(openKeys).add(key));
    onChange([...value, emptyItem(fields)]);
  };
  /** Removes the item at an index. */
  const remove = (index: number) => {
    keys.remove(index);
    onChange(value.filter((_, i) => i !== index));
  };
  /** Moves an item to a new index. */
  const reorder = (from: number, to: number) => {
    keys.move(from, to);
    onChange(move(value, from, to));
  };
  /** Replaces the item at an index. */
  const update = (index: number, next: Rec) => onChange(value.map((item, i) => (i === index ? next : item)));

  return (
    <div className="flex flex-col gap-3">
      {value.length === 0 && <p className="text-sm text-muted">No {itemLabel}s yet.</p>}
      {value.map((item, index) => {
        const key = keys.keys[index];
        const body = (
          <div className="flex flex-col gap-4">
            <FieldsEditor fields={fields} value={item} onChange={(next) => update(index, next)} idPrefix={`${idPrefix}-${key}`} />
            <ItemControls
              index={index}
              count={value.length}
              itemLabel={itemLabel}
              onMove={(to) => reorder(index, to)}
              onRemove={() => remove(index)}
            />
          </div>
        );

        if (!summary) {
          return (
            <div key={key} className="rounded-xl border border-line bg-paper p-4">
              <p className="mb-3 text-sm font-bold text-subtle">
                {itemLabel.charAt(0).toUpperCase() + itemLabel.slice(1)} {index + 1}
              </p>
              {body}
            </div>
          );
        }

        return (
          <details
            key={key}
            open={openKeys.has(key)}
            onToggle={(event) => {
              const next = new Set(openKeys);
              if ((event.currentTarget as HTMLDetailsElement).open) next.add(key);
              else next.delete(key);
              setOpenKeys(next);
            }}
            className="rounded-xl border border-line bg-white"
          >
            <summary className="flex min-h-12 cursor-pointer items-center px-4 py-3 font-semibold">
              {summary(item) || `New ${itemLabel}`}
            </summary>
            <div className="border-t border-line p-4">{body}</div>
          </details>
        );
      })}
      <button type="button" onClick={add} className={`${smallButton} self-start`}>
        + Add {itemLabel}
      </button>
    </div>
  );
}

interface StringListEditorProps {
  itemLabel: string;
  value: string[];
  onChange: (value: string[]) => void;
  idPrefix: string;
}

/** Edits a list of plain text values, such as client names. */
export function StringListEditor({ itemLabel, value, onChange, idPrefix }: StringListEditorProps) {
  const keys = useItemKeys(value.length);
  const label = itemLabel.charAt(0).toUpperCase() + itemLabel.slice(1);

  return (
    <div className="flex flex-col gap-3">
      {value.map((text, index) => {
        const key = keys.keys[index];
        const id = `${idPrefix}-${key}`;
        return (
          <div key={key} className="flex flex-wrap items-end gap-3 rounded-xl border border-line bg-white p-4">
            <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1.5">
              <label htmlFor={id} className="text-sm font-semibold">
                {label} {index + 1}
              </label>
              <input
                id={id}
                type="text"
                value={text}
                onChange={(event) => onChange(value.map((v, i) => (i === index ? event.target.value : v)))}
                className={`${inputClass} h-11`}
              />
            </div>
            <ItemControls
              index={index}
              count={value.length}
              itemLabel={itemLabel}
              onMove={(to) => {
                keys.move(index, to);
                onChange(move(value, index, to));
              }}
              onRemove={() => {
                keys.remove(index);
                onChange(value.filter((_, i) => i !== index));
              }}
            />
          </div>
        );
      })}
      <button
        type="button"
        onClick={() => {
          keys.add();
          onChange([...value, ""]);
        }}
        className={`${smallButton} self-start`}
      >
        + Add {itemLabel}
      </button>
    </div>
  );
}

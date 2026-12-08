/**
 * Labelled form controls styled for the dark enquiry form. Each control sits
 * inside its <label>, so screen readers announce the label with the field.
 */

import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const labelClass = "flex flex-col gap-2 text-sm font-semibold";
const controlClass =
  "rounded-[10px] border border-field-line bg-ink-raised px-3.5 text-paper";

interface BaseProps {
  label: string;
}

/**
 * Single-line text input with a visible label.
 * @param label - Visible label text.
 * @param props - Any standard <input> attributes (name, type, autoComplete, placeholder…).
 */
export function TextField({
  label,
  className,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={labelClass}>
      {label}
      <input className={cn(controlClass, "h-12", className)} {...props} />
    </label>
  );
}

/**
 * Drop-down list with a visible label.
 * @param label - Visible label text.
 * @param options - The choices to list.
 * @param props - Any standard <select> attributes.
 */
export function SelectField({
  label,
  options,
  className,
  ...props
}: BaseProps & { options: string[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={labelClass}>
      {label}
      <select className={cn(controlClass, "h-12", className)} {...props}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

/**
 * Multi-line text box with a visible label.
 * @param label - Visible label text.
 * @param props - Any standard <textarea> attributes (name, rows, placeholder…).
 */
export function TextAreaField({
  label,
  className,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={labelClass}>
      {label}
      <textarea className={cn(controlClass, "resize-y py-3", className)} {...props} />
    </label>
  );
}

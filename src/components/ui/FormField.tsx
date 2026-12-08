/**
 * Labelled form controls styled for the dark enquiry form. Each control sits
 * inside its <label>, so screen readers announce the label with the field.
 * Pass `error` to show a message under the field and mark it as invalid.
 */

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const labelClass = "flex flex-col gap-2 text-sm font-semibold";
const controlClass =
  "rounded-[10px] border border-field-line bg-ink-raised px-3.5 text-paper aria-[invalid=true]:border-error-on-dark";

interface BaseProps {
  label: string;
  /** Message shown under the field when its value needs fixing. */
  error?: string;
}

/**
 * Props that link a control to its error message for screen readers.
 * @param name - The control's name, used to build the message's id.
 * @param error - The error message, if any.
 */
function errorProps(name: string | undefined, error: string | undefined) {
  return error
    ? { "aria-invalid": true as const, "aria-describedby": `${name ?? "field"}-error` }
    : {};
}

/**
 * The error message under a field.
 * @param name - The control's name, used to build the message's id.
 * @param error - The message to show; nothing is rendered without one.
 */
function FieldError({ name, error }: { name?: string; error?: string }): ReactNode {
  if (!error) return null;
  return (
    <span id={`${name ?? "field"}-error`} className="text-sm font-semibold text-error-on-dark">
      {error}
    </span>
  );
}

/**
 * Single-line text input with a visible label.
 * @param label - Visible label text.
 * @param error - Optional message shown when the value needs fixing.
 * @param props - Any standard <input> attributes (name, type, autoComplete, placeholder…).
 */
export function TextField({
  label,
  error,
  className,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={labelClass}>
      {label}
      <input className={cn(controlClass, "h-12", className)} {...errorProps(props.name, error)} {...props} />
      <FieldError name={props.name} error={error} />
    </label>
  );
}

/**
 * Drop-down list with a visible label.
 * @param label - Visible label text.
 * @param options - The choices to list.
 * @param error - Optional message shown when the value needs fixing.
 * @param props - Any standard <select> attributes.
 */
export function SelectField({
  label,
  options,
  error,
  className,
  ...props
}: BaseProps & { options: string[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={labelClass}>
      {label}
      <select className={cn(controlClass, "h-12", className)} {...errorProps(props.name, error)} {...props}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <FieldError name={props.name} error={error} />
    </label>
  );
}

/**
 * Multi-line text box with a visible label.
 * @param label - Visible label text.
 * @param error - Optional message shown when the value needs fixing.
 * @param props - Any standard <textarea> attributes (name, rows, placeholder…).
 */
export function TextAreaField({
  label,
  error,
  className,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={labelClass}>
      {label}
      <textarea className={cn(controlClass, "resize-y py-3", className)} {...errorProps(props.name, error)} {...props} />
      <FieldError name={props.name} error={error} />
    </label>
  );
}

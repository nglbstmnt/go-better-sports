"use client";

/**
 * Password form shown on the admin link before signing in.
 */

import { useActionState } from "react";
import type { LoginState } from "@/lib/form-states";

interface LoginFormProps {
  /** The `login` server action with the link secret already bound. */
  action: (previous: LoginState, formData: FormData) => Promise<LoginState>;
}

/**
 * Asks for the admin password and shows an error if it's wrong.
 * @param action - Server action that checks the password and signs in.
 */
export function LoginForm({ action }: LoginFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          autoFocus
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "login-error" : undefined}
          className="h-12 rounded-lg border border-field-line bg-white px-3.5 text-base text-ink"
        />
      </label>
      {state.error && (
        <p id="login-error" role="alert" className="text-sm font-semibold text-ember">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-12 cursor-pointer rounded-full bg-ink font-bold text-paper hover:bg-meta disabled:opacity-60"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

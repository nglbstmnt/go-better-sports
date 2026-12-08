/**
 * Admin access checks. Server-side only.
 *
 * Getting in takes two things, both set as environment variables:
 * - ADMIN_LINK_SECRET: the secret part of the admin link, /admin/<secret>.
 *   Must be at least 16 characters. Any other address shows "not found".
 * - ADMIN_PASSWORD: the password asked for on that page.
 *
 * After signing in, a signed, http-only cookie keeps the session for 8 hours.
 * ADMIN_SESSION_SECRET (optional) is the key used to sign it.
 */

import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "gbs_admin";
const SESSION_SECONDS = 60 * 60 * 8;

/**
 * Compares two strings in constant time, so the comparison's speed doesn't
 * reveal how much of a guess was right.
 */
function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

/** The key used to sign session cookies. */
function signingKey(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `${process.env.ADMIN_PASSWORD ?? ""}:${process.env.ADMIN_LINK_SECRET ?? ""}`
  );
}

/**
 * Creates the signature for a session that expires at the given time.
 * @param expires - Expiry time in milliseconds since 1970.
 */
function sign(expires: number): string {
  return createHmac("sha256", signingKey()).update(String(expires)).digest("base64url");
}

/**
 * Checks the secret part of an admin link.
 * @param secret - The `[secret]` segment of /admin/[secret].
 * @returns True only when admin access is set up and the secret matches.
 */
export function isValidLink(secret: string): boolean {
  const expected = process.env.ADMIN_LINK_SECRET;
  if (!expected || expected.length < 16 || !process.env.ADMIN_PASSWORD) return false;
  return safeEqual(secret, expected);
}

/**
 * Checks a password typed on the sign-in form.
 * @param password - The submitted value.
 */
export function checkPassword(password: unknown): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  return Boolean(expected) && typeof password === "string" && safeEqual(password, expected as string);
}

/** Starts an 8-hour admin session by setting the signed session cookie. */
export async function createSession(): Promise<void> {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

/** Ends the admin session by clearing the cookie. */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, "", { path: "/admin", maxAge: 0 });
}

/** True when the request carries a valid, unexpired session cookie. */
export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE_NAME)?.value;
  if (!value) return false;
  const [expiresText, signature] = value.split(".");
  const expires = Number(expiresText);
  if (!Number.isFinite(expires) || expires < Date.now() || !signature) return false;
  return safeEqual(signature, sign(expires));
}

/**
 * Stops a server action unless the admin is signed in. Every admin action
 * calls this, because server actions can be called directly, not just from
 * the admin page.
 */
export async function requireAdmin(): Promise<void> {
  if (!(await isAuthenticated())) {
    throw new Error("Your session has ended. Reload the page and sign in again.");
  }
}

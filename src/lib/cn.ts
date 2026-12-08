/**
 * Small class-name helper used throughout the components.
 */

/**
 * Joins class names into one string, skipping falsy values so classes can be added conditionally.
 * @example cn("btn", isActive && "btn-active") // "btn btn-active" when isActive is true
 * @param classes - Class names, or false / null / undefined to skip.
 * @returns A space-separated class string.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

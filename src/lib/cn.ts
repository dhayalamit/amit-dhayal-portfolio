/**
 * Lightweight class name merger without external dependencies.
 */
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs
    .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
    .join(" ");
}


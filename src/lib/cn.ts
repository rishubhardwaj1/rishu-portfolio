/**
 * Tiny classname joiner — no dependency needed.
 * cn("a", condition && "b", undefined) → "a b"
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

"use client";

import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

interface CopyButtonProps {
  /** Text written to the clipboard. */
  text: string;
  /** Accessible label pattern; `{value}` is replaced with the text. */
  label?: string;
}

/**
 * Quiet "copy" chip used next to the email address.
 * Reports success inline for 2s and falls back to a keyboard hint
 * when the Clipboard API is unavailable (e.g. insecure context).
 */
export default function CopyButton({ text, label }: CopyButtonProps) {
  const { state, copy } = useCopyToClipboard();

  const feedback =
    state === "copied" ? "Copied" : state === "error" ? "Ctrl+C" : "Copy";

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={label ?? `Copy ${text} to clipboard`}
      className="inline-flex h-7 shrink-0 items-center rounded border border-line px-2.5 font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted transition-colors hover:border-ink-muted hover:text-ink"
    >
      {feedback}
    </button>
  );
}

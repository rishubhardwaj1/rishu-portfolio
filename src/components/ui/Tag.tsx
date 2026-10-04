import { cn } from "@/lib/cn";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Tech-stack pill. Deliberately quiet (hairline border, no fill) so
 * lists of 6+ tags never visually shout.
 */
export default function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-line bg-surface-muted px-2.5 py-1",
        "font-mono text-[0.7rem] tracking-tight text-ink-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}

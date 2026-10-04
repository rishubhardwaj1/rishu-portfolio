import { cn } from "@/lib/cn";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  /** Adds a pulsing status dot (used for availability). */
  dot?: boolean;
}

/**
 * Small status chip — availability in the hero, category labels on cards.
 */
export default function Badge({ children, className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5",
        "text-xs font-medium text-ink-secondary",
        className,
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
        </span>
      )}
      {children}
    </span>
  );
}

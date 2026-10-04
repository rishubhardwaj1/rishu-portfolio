import type { TimelineEntry } from "@/types";
import { cn } from "@/lib/cn";

interface TimelineItemProps {
  entry: TimelineEntry;
}

/**
 * One career-timeline milestone. Rendered inside the horizontal rail
 * on desktop and a vertical list on mobile (parent controls layout).
 */
export default function TimelineItem({ entry }: TimelineItemProps) {
  const isCurrent = entry.variant === "current";

  return (
    <li className="relative flex-1">
      {/* Rail dot — visible on desktop above the content */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -top-[5px] left-0 hidden h-2.5 w-2.5 rounded-full ring-4 ring-surface lg:block",
          isCurrent ? "bg-accent" : "bg-line-strong",
        )}
      />

      <div className="border-l border-line pl-5 lg:border-l-0 lg:pl-0 lg:pr-6">
        <p
          className={cn(
            "font-mono text-xs tracking-tight",
            isCurrent ? "text-accent" : "text-ink-muted",
          )}
        >
          {entry.period}
        </p>

        <h3 className="mt-2 text-[0.95rem] font-semibold leading-snug tracking-tight text-ink">
          {entry.title}
        </h3>

        <p className="mt-0.5 text-sm font-medium text-ink-secondary">{entry.org}</p>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {entry.description}
        </p>
      </div>
    </li>
  );
}

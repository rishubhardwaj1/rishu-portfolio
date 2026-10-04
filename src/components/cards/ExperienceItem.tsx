import type { ExperienceEntry } from "@/types";
import Tag from "@/components/ui/Tag";

interface ExperienceItemProps {
  entry: ExperienceEntry;
}

/**
 * One professional experience entry: role/company header row,
 * summary, achievement bullets, stack tags.
 * Layout: meta column (period/location) + content column on desktop.
 */
export default function ExperienceItem({ entry }: ExperienceItemProps) {
  return (
    <article className="grid gap-4 border-b border-line pb-10 last:border-b-0 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-8 lg:grid-cols-[14rem_1fr]">
      {/* Meta column */}
      <div className="md:pt-1">
        <p className="font-mono text-xs tracking-tight text-ink-muted">
          {entry.period}
        </p>
        {entry.location && (
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            {entry.location}
          </p>
        )}
      </div>

      {/* Content column */}
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            {entry.role}
          </h3>
          <span className="text-sm font-medium text-accent">{entry.company}</span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {entry.summary}
        </p>

        <ul className="mt-4 space-y-2.5">
          {entry.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
            >
              <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {entry.stack.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

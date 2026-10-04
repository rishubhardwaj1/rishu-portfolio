import { timeline } from "@/content";
import Section from "@/components/layout/Section";
import TimelineItem from "@/components/cards/TimelineItem";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Career Timeline — the compact one-line-per-milestone view of the
 * journey (school → degree → internship → GoTrust). Deliberately
 * lighter than the Experience section: dates, titles, one sentence.
 *
 * Desktop: horizontal rail with dots. Mobile: vertical list with a
 * hairline spine (layout handled by TimelineItem + the rail below).
 */
export default function Timeline() {
  return (
    <Section
      id="timeline"
      ariaLabel="Career timeline"
      tone="surface"
      className="border-b border-line"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Career timeline"
            title="The path so far."
            description="From an engineering degree to owning production features — the milestones in between."
          />
        </Reveal>

        <Reveal index={1}>
          <p className="font-mono text-xs text-ink-muted lg:pb-2">
            2018 — Present
          </p>
        </Reveal>
      </div>

      <Reveal index={2}>
        <ol className="relative mt-12 flex flex-col lg:mt-16 lg:flex-row">
          {/* Desktop rail — dots sit on this line (see TimelineItem). */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 hidden h-px bg-line lg:block"
          />

          {timeline.map((entry) => (
            <TimelineItem key={entry.id} entry={entry} />
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

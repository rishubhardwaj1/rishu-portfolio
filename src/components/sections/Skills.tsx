import { skillGroups } from "@/content";
import Section from "@/components/layout/Section";
import SkillGroupCard from "@/components/cards/SkillGroupCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Technical Skills — grouped tag cards (Frontend / Backend / Data /
 * Tooling). No percentages, no filters: a recruiter scans this in
 * two seconds and trusts it.
 */
export default function Skills() {
  return (
    <Section id="skills" ariaLabel="Technical skills" className="border-b border-line">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Technical skills"
            title="The tools I reach for."
          />
        </Reveal>

        <Reveal index={1}>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted lg:text-right">
            Grouped by where they sit in the stack — the list I actually use in
            day-to-day work, not every library I've ever opened.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal key={group.id} index={index}>
            <SkillGroupCard group={group} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

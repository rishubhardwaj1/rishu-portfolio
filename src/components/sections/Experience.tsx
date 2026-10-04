import { experience } from "@/content";
import Section from "@/components/layout/Section";
import ExperienceItem from "@/components/cards/ExperienceItem";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Professional Experience — chronological entries with achievement
 * bullets. Meta column left, content right; hairline dividers only.
 */
export default function Experience() {
  return (
    <Section id="experience" ariaLabel="Professional experience" tone="surface" className="border-b border-line">
      <Reveal>
        <SectionHeading
          eyebrow="Professional experience"
          title="Where I've worked."
          description="Roles, scope, and the outcomes I was responsible for."
        />
      </Reveal>

      <div className="mt-12 space-y-10 lg:mt-16">
        {experience.map((entry, index) => (
          <Reveal key={entry.id} index={index}>
            <ExperienceItem entry={entry} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

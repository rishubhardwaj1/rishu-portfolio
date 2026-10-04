import { eventStaffCaseStudy as cs } from "@/content";
import Section from "@/components/layout/Section";
import Metric from "@/components/cards/Metric";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";

/**
 * EventStaff case study — the deep-dive section.
 * Structured as Problem → Approach → Architecture → Outcome with a
 * metrics row. All copy lives in content/projects/eventstaff.ts;
 * this component only lays it out.
 */
export default function CaseStudy() {
  const links = [cs.links.live, cs.links.source].filter(Boolean);

  return (
    <Section
      id="case-study"
      ariaLabel="EventStaff case study"
      className="border-b border-line"
    >
      <Reveal>
        <SectionHeading
          eyebrow="Case study"
          title={cs.title}
          description={cs.subtitle}
        />
      </Reveal>

      <div className="mt-10 lg:mt-14">
        {/* Headline metrics — first thing a skimming recruiter sees */}
        <Reveal index={1}>
          <div className="grid gap-6 rounded-lg border border-line bg-surface p-6 sm:grid-cols-3 sm:p-8">
            {cs.metrics.map((metric) => (
              <Metric key={metric.label} metric={metric} />
            ))}
          </div>
        </Reveal>

        {/* Narrative: sticky label column + story column */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal index={2}>
              <h3 className="font-display text-2xl tracking-tight text-ink">
                From spreadsheets to a single source of truth
              </h3>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {cs.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>

              {links.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {cs.links.live && (
                    <Button href={cs.links.live} size="md">
                      View live
                    </Button>
                  )}
                  {cs.links.source && (
                    <Button href={cs.links.source} variant="secondary" size="md">
                      Source code
                    </Button>
                  )}
                </div>
              )}
            </Reveal>
          </div>

          <div className="space-y-10">
            <Reveal index={3}>
              <article>
                <p className="eyebrow">Problem</p>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-secondary">
                  {cs.problem}
                </p>
              </article>
            </Reveal>

            <Reveal index={4}>
              <article>
                <p className="eyebrow">Approach</p>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-secondary">
                  {cs.approach}
                </p>
              </article>
            </Reveal>

            <Reveal index={5}>
              <article>
                <p className="eyebrow">Architecture</p>
                <ul className="mt-4 space-y-3">
                  {cs.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-[1.0625rem] leading-relaxed text-ink-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal index={6}>
              <article>
                <p className="eyebrow">Outcome</p>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-secondary">
                  {cs.outcome}
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

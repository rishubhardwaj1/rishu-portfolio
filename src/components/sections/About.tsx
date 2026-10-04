import { profile } from "@/content";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const FACTS = [
  { label: "Currently", value: "Software Developer at GoTrust" },
  { label: "Education", value: "B.E. Computer Science, AMC Engineering College" },
  { label: "Specialties", value: "Full-stack apps · REST APIs · Data modelling" },
  { label: "Languages", value: "English · Hindi" },
] as const;

/**
 * About — editorial two-column: heading + prose on the left,
 * a quiet facts list on the right. Reads like a profile page,
 * not a card grid.
 */
export default function About() {
  return (
    <section id="about" aria-label="About" className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-20 lg:py-section">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="About"
                title="A developer who treats the whole stack as one system."
              />
            </Reveal>

            <Reveal index={1}>
              <div className="mt-6 max-w-prose space-y-5 text-[1.0625rem] leading-relaxed text-ink-secondary">
                <p>{profile.bio}</p>
                <p>
                  My work at GoTrust spans the layers most projects split apart:
                  designing PostgreSQL schemas, exposing them through clear REST
                  endpoints, and building the React and Next.js interfaces on
                  top. Understanding each layer means fewer hand-off bugs, faster
                  debugging, and features that make sense end to end.
                </p>
                <p>
                  I write code for the next person who reads it — including future
                  me. That means honest naming, small modules, and documentation
                  where it actually earns its keep.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Facts list */}
          <Reveal index={2}>
            <dl className="divide-y divide-line border-y border-line lg:mt-16">
              {FACTS.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

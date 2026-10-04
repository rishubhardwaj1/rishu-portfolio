import { profile } from "@/content";
import { SITE } from "@/constants/site";
import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

/**
 * Resume Download — a single focused CTA band before the contact
 * section (recruiters who skip the form still hit this).
 * One action, one supporting line, no competing links.
 */
export default function Resume() {
  return (
    <Section
      id="resume"
      ariaLabel="Resume download"
      tone="surface"
      className="border-b border-line"
    >
      <Reveal>
        <div className="flex flex-col gap-8 rounded-lg border border-line bg-canvas p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <span className="eyebrow">Resume</span>
            <h2 className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-ink sm:text-4xl">
              Prefer a single page?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              Everything above, formatted for printing — experience, stack, and
              selected work. Updated {SITE.resumeUpdated}.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
            <Button href={profile.resumeUrl} size="lg">
              Download resume
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 2v7M4 6.5L7 9.5l3-3M2.5 11.5h9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <p className="font-mono text-xs text-ink-muted">
              {SITE.resumeUpdated} · PDF
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

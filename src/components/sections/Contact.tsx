import { profile } from "@/content";
import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "./ContactForm";
import CopyButton from "@/components/ui/CopyButton";
import Icon from "@/components/ui/Icon";

/**
 * Contact — two columns: direct channels (email + copy, socials,
 * availability) on the left, the message form on the right.
 * The form posts to /api/contact (nodemailer) with graceful
 * degradation: if mail isn't configured, the API says so and the
 * form falls back to prompting an email instead of failing silently.
 */
export default function Contact() {
  return (
    <Section
      id="contact"
      ariaLabel="Contact"
      className="border-b border-line"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* Left: direct channels */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Contact"
              title="Let's talk."
              description="Open to software developer roles and interesting full-stack problems. The fastest way to reach me is email — or use the form and I'll reply within a day."
            />
          </Reveal>

          <Reveal index={1}>
            <div className="mt-8 rounded-lg border border-line bg-surface p-5 sm:p-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline break-all text-[0.95rem] font-medium text-ink"
                >
                  {profile.email}
                </a>
                <CopyButton text={profile.email} />
              </div>

              <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Based in</dt>
                  <dd className="font-medium text-ink">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Status</dt>
                  <dd className="font-medium text-success">
                    {profile.availability ?? "Not currently looking"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-ink-muted">Reply time</dt>
                  <dd className="font-medium text-ink">Within 24 hours</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal index={2}>
            <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Social profiles">
              {profile.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded border border-line px-3 text-sm text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                  >
                    <Icon name={social.icon} className="h-4 w-4" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: message form (client component) */}
        <Reveal index={1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}

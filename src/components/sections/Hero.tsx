import { profile } from "@/content";
import { experience } from "@/content";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import Container from "@/components/layout/Container";

/**
 * Hero — asymmetric editorial layout: display headline + CTAs on the
 * left, portrait card with quick facts on the right. No gradients,
 * no particles, no typewriter: just typography, whitespace, and one
 * accent line.
 */
export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="border-b border-line bg-canvas pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-44"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          {/* Left: headline */}
          <div>
            <Reveal>
              <span className="eyebrow">{profile.title}</span>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-6 font-display text-[2.75rem] leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.25rem]">
                Rishu Bhardwaj
                <span className="block text-ink-muted">
                  builds software that{" "}
                  <em className="italic text-accent">ships</em>.
                </span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {profile.headline} Currently at {experience[0]?.company ?? "GoTrust"},
                working across React, Next.js, Node.js, and PostgreSQL — from
                database schema to the last pixel.
              </p>
            </Reveal>

            <Reveal index={3}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button href="#projects" size="lg">
                  View selected work
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
                <Button href="#contact" variant="secondary" size="lg">
                  Get in touch
                </Button>
                <Button href={profile.resumeUrl} variant="ghost" size="lg">
                  Résumé
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M7 2v7M4 6.5L7 9.5l3-3M2.5 11.5h9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Button>
              </div>
            </Reveal>

            {profile.availability && (
              <Reveal index={4}>
                <div className="mt-9">
                  <Badge dot>{profile.availability}</Badge>
                </div>
              </Reveal>
            )}
          </div>

          {/* Right: portrait + quick facts */}
          <Reveal index={2} className="lg:pt-3">
            <div className="mx-auto max-w-sm lg:max-w-none">
              <div className="overflow-hidden rounded-lg border border-line bg-surface">
                <div className="aspect-[4/5] bg-surface-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/uploads/profile.png"
                    alt={`${profile.name}, ${profile.title}`}
                    className="h-full w-full object-cover"
                    width={640}
                    height={800}
                    fetchPriority="high"
                  />
                </div>

                <dl className="divide-y divide-line border-t border-line text-sm">
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <dt className="text-ink-muted">Based in</dt>
                    <dd className="font-medium text-ink">{profile.location}</dd>
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <dt className="text-ink-muted">Focus</dt>
                    <dd className="font-medium text-ink">Full-stack web</dd>
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <dt className="text-ink-muted">Core stack</dt>
                    <dd className="font-medium text-ink">React · Node · SQL</dd>
                  </div>
                </dl>
              </div>

              <ul className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
                {profile.socials.slice(0, 4).map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded border border-line text-ink-muted transition-colors hover:border-ink-muted hover:text-ink"
                    >
                      <Icon name={social.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

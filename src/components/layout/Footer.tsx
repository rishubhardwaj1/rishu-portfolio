import { profile } from "@/content";
import { SITE } from "@/constants/site";
import Icon from "@/components/ui/Icon";
import Container from "./Container";

/**
 * Minimal colophon: name, role, socials, resume link, copyright.
 * No newsletter, no sitemap columns — recruiters reach the footer once.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-canvas">
      <Container>
        <div className="flex flex-col gap-8 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              {profile.title}. Building full-stack products in {profile.location}.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <ul className="flex flex-wrap items-center gap-4">
              {profile.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded border border-line text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                  >
                    <Icon name={social.icon} />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 text-sm text-ink-muted">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline text-ink-secondary transition-colors hover:text-ink"
              >
                Résumé
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="link-underline text-ink-secondary transition-colors hover:text-ink"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>
            Built with Next.js, TypeScript &amp; Tailwind CSS — hosted on{" "}
            {new URL(SITE.url).hostname}
          </p>
        </div>
      </Container>
    </footer>
  );
}

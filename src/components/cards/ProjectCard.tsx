import type { Project } from "@/types";
import Tag from "@/components/ui/Tag";
import Icon from "@/components/ui/Icon";

interface ProjectCardProps {
  project: Project;
}

/**
 * Featured-project card.
 * With an image → screenshot header; without one → a typographic
 * monogram panel (keeps grid rhythm when no screenshot exists yet).
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  const links = [project.links.live, project.links.source].filter(Boolean);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift">
      {/* Media */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface-muted">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.imageAlt ?? `${project.name} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-muted">
            <span
              className="font-display text-5xl tracking-tight text-ink-muted/70 sm:text-6xl"
              aria-hidden="true"
            >
              {project.name
                .split(" ")
                .map((w) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
          </div>
        )}

        {project.category && (
          <span className="absolute left-3 top-3 rounded border border-line bg-canvas/90 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink-secondary backdrop-blur-sm">
            {project.category}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold tracking-tight text-ink">
          {project.name}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">{project.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <div className="mt-6 flex items-center gap-5 border-t border-line pt-4">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Live site
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M3 9L9 3M9 3H4.5M9 3v4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            )}
            {project.links.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <Icon name="github" className="h-4 w-4" />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

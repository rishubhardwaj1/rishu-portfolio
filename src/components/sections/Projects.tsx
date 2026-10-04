import { projects } from "@/content";
import Section from "@/components/layout/Section";
import ProjectCard from "@/components/cards/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/data/selectors";

/**
 * Featured Projects — content-driven grid. Adding or removing a
 * project in content/projects/index.ts changes nothing here.
 */
export default function Projects() {
  const featured = getFeaturedProjects();
  const hasImages = featured.some((p) => p.image);

  return (
    <Section
      id="projects"
      ariaLabel="Featured projects"
      tone="surface"
      className="border-b border-line"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow="Featured projects"
            title="Selected work."
            description="Production-minded builds — each one solved a concrete problem end to end."
          />
        </Reveal>

        <Reveal index={1}>
          <p className="font-mono text-xs text-ink-muted lg:pb-2">
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </Reveal>
      </div>

      <div
        className={
          hasImages
            ? "mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14"
            : "mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-2"
        }
      >
        {featured.map((project, index) => (
          <Reveal key={project.id} index={index}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

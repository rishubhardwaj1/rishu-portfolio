import type { SkillGroup } from "@/types";

/**
 * Technical skills, grouped by concern.
 * ➕ Add a skill string to a group, or a whole new group — cards adapt.
 * No percentage bars: honest tags read as senior, not as a quiz app.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces that stay fast and predictable as they grow.",
    skills: ["React", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Servers and services with clear contracts.",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    id: "data",
    label: "Data",
    description: "Schemas and queries designed for real workloads.",
    skills: ["PostgreSQL", "Oracle SQL", "SQL", "Schema Design"],
  },
  {
    id: "tooling",
    label: "Tooling & Practice",
    description: "How the work gets shipped and kept healthy.",
    skills: ["Git", "TypeScript", "Testing", "Agile / Scrum", "CI/CD"],
  },
];

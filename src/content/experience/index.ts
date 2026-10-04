import type { ExperienceEntry } from "@/types";

/**
 * Professional experience — newest first.
 * Edit bullets to match your real achievements; keep them verb-first
 * and outcome-oriented ("Cut X by Y", "Built Z used by N people").
 */
export const experience: ExperienceEntry[] = [
  {
    id: "gotrust",
    role: "Software Developer",
    company: "GoTrust",
    period: "2025 — Present",
    location: "Bengaluru, India",
    summary:
      "Full-stack development on production web applications serving real users.",
    bullets: [
      "Build and maintain features across the stack with Next.js, Node.js, and PostgreSQL.",
      "Design and consume REST APIs, keeping contracts explicit and versioned.",
      "Own database work — schema design, query tuning, and migrations in PostgreSQL.",
      "Review code, ship fixes fast, and keep technical debt visible instead of hidden.",
    ],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    id: "interstech",
    role: "Full-Stack Web Developer (Intern)",
    company: "Interstech Pvt Ltd",
    period: "Internship",
    location: "India",
    summary:
      "Shipped production features on client projects in an agile team.",
    bullets: [
      "Implemented React front-end features and fixed bugs across existing client apps.",
      "Wrote Node.js and Express endpoints consumed by the front-end.",
      "Assisted with deployments and environment configuration.",
      "Learned real-world code review, git workflow, and release discipline.",
    ],
    stack: ["React", "Node.js", "Express.js", "JavaScript"],
  },
];

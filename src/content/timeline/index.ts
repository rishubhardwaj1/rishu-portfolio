import type { TimelineEntry } from "@/types";

/**
 * Career timeline — a compact chronological view.
 * Distinct from the Experience section: one line per milestone, not a full role breakdown.
 * Edit periods/titles freely; ordering is yours to control (top = earliest by convention).
 */
export const timeline: TimelineEntry[] = [
  {
    id: "school",
    period: "2018 — 2021",
    title: "Secondary & Higher Secondary",
    org: "Kishan Inter College",
    description:
      "Strong grounding in mathematics and physics — the start of analytical problem-solving.",
  },
  {
    id: "degree",
    period: "2021 — 2025",
    title: "B.E. in Computer Science",
    org: "AMC Engineering College, Bengaluru",
    description:
      "Built full-stack projects end to end while studying data structures, algorithms, and software engineering.",
  },
  {
    id: "internship",
    period: "2024",
    title: "Full-Stack Web Developer (Intern)",
    org: "Interstech Pvt Ltd",
    description:
      "First professional delivery: React features, Node.js endpoints, and real release cycles.",
  },
  {
    id: "gotrust",
    period: "2025 — Present",
    title: "Software Developer",
    org: "GoTrust",
    description:
      "Full-stack ownership on production applications — APIs, databases, and interfaces.",
    variant: "current",
  },
];

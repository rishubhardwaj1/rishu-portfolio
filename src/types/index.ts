/**
 * Central type definitions for the portfolio.
 * Every content module in `src/content` is typed against these interfaces,
 * so the compiler catches stale copy the moment data shape changes.
 */

export interface SocialLink {
  /** Stable key, also used as React key. */
  id: string;
  label: string;
  href: string;
  /** Icon key resolved in the UI layer — keeps content icon-library agnostic. */
  icon: "github" | "linkedin" | "x" | "leetcode" | "instagram" | "email";
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  /** Current role, e.g. "Software Developer at GoTrust". */
  title: string;
  /** Short one-line positioning statement used in the hero. */
  headline: string;
  /** 2–3 sentence bio used in About and meta description. */
  bio: string;
  location: string;
  email: string;
  /** Resume: external URL (e.g. Google Drive) or a file in /public. */
  resumeUrl: string;
  /** Label shown next to the availability dot, or null when not looking. */
  availability: string | null;
  socials: SocialLink[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  /** e.g. "2024 — Present" or "Jun 2023 — Present". */
  period: string;
  /** Where the work happened, e.g. "Bengaluru, India · Hybrid". */
  location?: string;
  /** One-line scope statement shown under the role. */
  summary: string;
  /** Achievement bullets — verb-first, outcome-oriented. */
  bullets: string[];
  /** Tech used in this role — rendered as tags. */
  stack: string[];
}

export interface Project {
  id: string;
  name: string;
  /** One-line hook used as card subtitle. */
  tagline: string;
  /** 2–3 sentence description. */
  description: string;
  /** Path under /public, e.g. "/uploads/projects/eventstaff.png". null = typographic card. */
  image: string | null;
  /** Alt text for the screenshot — required for a11y/SEO when image is set. */
  imageAlt?: string;
  tech: string[];
  /** null hides the link — no dead CTAs. */
  links: {
    live?: string | null;
    source?: string | null;
  };
  /** Featured projects appear first in the grid and may span wider. */
  featured?: boolean;
  /** Optional category badge, e.g. "Full-stack", "Client work". */
  category?: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  /** Project id this case study belongs to. */
  projectId: string;
  title: string;
  subtitle: string;
  /** Structured narrative — rendered as ordered steps. */
  problem: string;
  approach: string;
  architecture: string[];
  outcome: string;
  metrics: CaseStudyMetric[];
  stack: string[];
  links: Project["links"];
}

export interface SkillGroup {
  id: string;
  /** e.g. "Frontend", "Backend", "Data & APIs". */
  label: string;
  /** One-line context under the label. */
  description: string;
  skills: string[];
}

export interface TimelineEntry {
  id: string;
  /** e.g. "2025" or "2021 — 2025". */
  period: string;
  title: string;
  /** e.g. "GoTrust", "AMC Engineering College". */
  org: string;
  description: string;
  /** current = highlighted milestone dot. */
  variant?: "default" | "current";
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

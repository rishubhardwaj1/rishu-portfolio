/**
 * Site-wide constants: URL, metadata defaults, SEO settings.
 * Change deployment domain here — sitemap, robots, and canonical all read from it.
 */

export const SITE = {
  url: "https://rishubhardwaj1.github.io",
  title: "Rishu Bhardwaj — Software Developer",
  description:
    "Portfolio of Rishu Bhardwaj, Software Developer at GoTrust. Building full-stack web applications with React, Next.js, Node.js, and PostgreSQL.",
  keywords: [
    "Rishu Bhardwaj",
    "Software Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "PostgreSQL",
    "REST APIs",
    "Portfolio",
  ],
  author: "Rishu Bhardwaj",
  twitterHandle: "@rishu_bhardwaj1",
  locale: "en_US",
  /** Last resume update — shown next to the download button. */
  resumeUpdated: "September 2026",
} as const;

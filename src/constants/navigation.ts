import type { NavItem } from "@/types";

/**
 * Single source of truth for page sections.
 * Header, scrollspy, and in-page anchors all read from this list —
 * adding a section = adding one entry here + one component in page.tsx.
 */
export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "case-study", label: "Case Study", href: "#case-study" },
  { id: "timeline", label: "Timeline", href: "#timeline" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/** Section rendered as the landing anchor. */
export const PRIMARY_SECTION_ID = "about";

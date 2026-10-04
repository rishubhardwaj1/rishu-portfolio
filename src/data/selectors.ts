import { projects, skillGroups, profile } from "@/content";
import type { Project, SkillGroup } from "@/types";

/**
 * Derived data — selectors over the content layer.
 * Components ask for *what they need* here instead of
 * re-filtering arrays inline.
 */

/** Featured projects first, preserving content order otherwise. */
export function getFeaturedProjects(): Project[] {
  return [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

/** Projects that should appear in the main grid (all, or a subset later). */
export function getGridProjects(): Project[] {
  return getFeaturedProjects();
}

/** Skills grouped in a stable category order — used by the Skills section. */
export function getSkillsByGroup(): SkillGroup[] {
  return skillGroups;
}

/** Header monogram, e.g. "RB" — derived so renaming profile needs no UI edit. */
export function getMonogram(): string {
  return `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase();
}

"use client";

import { cn } from "@/lib/cn";

type IconName =
  | "github"
  | "linkedin"
  | "x"
  | "leetcode"
  | "instagram"
  | "email";

interface IconProps {
  name: IconName;
  className?: string;
}

/**
 * Icon resolver: content stores an icon *key* (see types/SocialLink),
 * this maps keys → inline SVG paths. Keeps content free of any
 * icon-library import and keeps the bundle at zero icon-library cost.
 */
const ICON_PATHS: Record<IconName, React.ReactNode> = {
  github: (
    <path
      d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  x: (
    <path
      d="M4 4l7.5 9.5L4.5 20M20 4l-7.4 8.2M20 20l-7-8.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  leetcode: (
    <>
      <path d="M14.5 3.5l5 4.8v7.4l-5 4.8h-9l-5-4.8V8.3l5-4.8z" />
      <path d="M9 13.5l2.5 2.5L9 18.5M13.5 13.5L16 16l-2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  instagram: (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  email: (
    <path
      d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM3.5 7l8.5 6 8.5-6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

/**
 * Stroke icons (24px grid) — one consistent line weight across the site.
 */
export default function Icon({ name, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={cn("shrink-0", className)}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

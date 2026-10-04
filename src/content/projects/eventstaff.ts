import type { CaseStudy } from "@/types";

/**
 * ┌──────────────────────────────────────────────────────────────┐
 * │  EVENTSTAFF CASE STUDY — READY FOR YOUR REAL DETAILS         │
 * │                                                              │
 * │  Every field below is a placeholder shaped as a proper       │
 * │  case study (Problem → Approach → Architecture → Outcome).   │
 * │  Replace the strings with EventStaff's real scope,           │
 * │  decisions, and numbers. The section layout adapts to any     │
 * │  length — no component changes needed.                        │
 * └──────────────────────────────────────────────────────────────┘
 */
export const eventStaffCaseStudy: CaseStudy = {
  projectId: "eventstaff",

  title: "EventStaff",
  subtitle:
    "A full-stack staffing platform that replaces spreadsheet chaos for live-event teams.",

  problem:
    "PLACEHOLDER — Describe the real problem EventStaff solves. Example: event organizers coordinate staff over spreadsheets, WhatsApp messages, and memory. Shifts get double-booked, no-shows go unnoticed, and nobody has a single source of truth for who is working where.",

  approach:
    "PLACEHOLDER — Describe how you tackled it. Example: I designed a relational schema around events, shifts, and staff availability, exposed it through a REST API with explicit validation, and built a React interface where organizers can fill shifts in a few clicks and staff can confirm availability from any device.",

  architecture: [
    "PLACEHOLDER — Next.js (App Router) front end with server-rendered pages for fast first load.",
    "PLACEHOLDER — Node.js + Express REST API with explicit request validation and clear error contracts.",
    "PLACEHOLDER — PostgreSQL schema for events, shifts, staff, and assignments, with constraints that prevent double-booking at the database level.",
    "PLACEHOLDER — Auth and role separation between organizers and staff.",
    "PLACEHOLDER — Add anything real here: deployments, caching, background jobs, file uploads, email notifications.",
  ],

  outcome:
    "PLACEHOLDER — Describe the real result. Example: organizers moved from spreadsheets to a single dashboard; shift coverage became visible at a glance and confirmations are tracked automatically.",

  metrics: [
    { label: "PLACEHOLDER", value: "— events managed" },
    { label: "PLACEHOLDER", value: "— staff accounts" },
    { label: "PLACEHOLDER", value: "— API endpoints" },
  ],

  stack: [
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "REST APIs",
    "JavaScript",
  ],

  links: {
    live: null, // e.g. "https://eventstaff.example.com"
    source: null, // e.g. "https://github.com/rishubhardwaj1/eventstaff"
  },
};

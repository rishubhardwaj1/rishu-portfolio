import type { Project } from "@/types";

/**
 * Featured projects — the grid in the "Featured Projects" section.
 *
 * ➕ ADDING A PROJECT: append one object here; the UI picks it up automatically.
 * 🗑️ REMOVING: delete the object. Nothing else to touch.
 * 🖼️ IMAGES: drop a screenshot in `public/uploads/projects/` and set
 *    `image: "/uploads/projects/your-file.png"`. Set `image: null` for a
 *    clean typographic card instead of a screenshot.
 */
export const projects: Project[] = [
  {
    id: "eventstaff",
    name: "EventStaff",
    tagline: "Staffing & scheduling for live events",
    description:
      "Full-stack platform that connects event organizers with available staff, handles shift scheduling, and keeps assignments, availability, and confirmations in sync — built with Next.js, Node.js, and PostgreSQL.",
    image: null, // Add: public/uploads/projects/eventstaff.png
    imageAlt: "EventStaff application interface",
    tech: ["Next.js", "React", "Node.js", "Express.js", "PostgreSQL", "REST APIs"],
    links: {
      live: null, // e.g. "https://eventstaff.example.com"
      source: null, // e.g. "https://github.com/rishubhardwaj1/eventstaff"
    },
    featured: true,
    category: "Full-stack",
  },
  {
    id: "employee-management",
    name: "Employee Management System",
    tagline: "HR records with role-based access",
    description:
      "Employee records dashboard with authentication, role-based access control, and full CRUD operations, plus reporting views for headcount and status.",
    image: "/uploads/projects/employee-management.png",
    imageAlt: "Employee Management System dashboard",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    links: {
      live: null,
      source: "https://github.com/rishubhardwaj1/employee-management-system",
    },
    category: "Full-stack",
  },
  {
    id: "task-manager",
    name: "Task Manager",
    tagline: "Priorities, deadlines, and a dashboard",
    description:
      "Task management app with authentication, priority tagging, due-date tracking, and a productivity dashboard — built on Django with PostgreSQL.",
    image: "/uploads/projects/task-manager.png",
    imageAlt: "Task Manager dashboard view",
    tech: ["Django", "Python", "PostgreSQL", "HTML/CSS"],
    links: {
      live: null,
      source: "https://github.com/rishubhardwaj1/Taskmanger_django",
    },
    category: "Full-stack",
  },
  {
    id: "client-work",
    name: "Client Projects",
    tagline: "Production work for real clients",
    description:
      "A series of delivered client engagements — landing pages, dashboards, and internal tools built to spec, deployed, and maintained. Available on request.",
    image: null,
    imageAlt: undefined,
    tech: ["React", "Next.js", "Node.js", "REST APIs"],
    links: {
      live: null,
      source: null,
    },
    category: "Client work",
  },
];

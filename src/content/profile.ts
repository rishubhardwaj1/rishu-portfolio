import type { Profile } from "@/types";

/**
 * Everything about *you* lives here — name, bio, links, resume.
 * Change a value, refresh, done. No component edits needed.
 */
export const profile: Profile = {
  name: "Rishu Bhardwaj",
  firstName: "Rishu",
  lastName: "Bhardwaj",
  title: "Software Developer at GoTrust",
  headline:
    "I build reliable full-stack products with React, Next.js, and Node.js.",
  bio: "I'm a software developer at GoTrust focused on full-stack web applications — from database schema and REST APIs to the interfaces people actually use. I care about clean architecture, readable code, and shipping things that hold up in production.",
  location: "Bengaluru, India",
  email: "rishu0106singh@gmail.com",
  // Swap for "/uploads/documents/rishu-bhardwaj-resume.pdf" to self-host.
  resumeUrl:
    "https://drive.google.com/file/d/13qnqdpoOsfdjBPCi9o2Gu4lX9Bn01UyU/view?usp=sharing",
  availability: "Open to software developer roles",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/rishubhardwaj1",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rishu-bhardwaj-0106-rb/",
      icon: "linkedin",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/rishu_bhardwaj1",
      icon: "x",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      href: "https://leetcode.com/u/Rishu_bhardwaj1/",
      icon: "leetcode",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/rishu.rajput._/",
      icon: "instagram",
    },
  ],
};

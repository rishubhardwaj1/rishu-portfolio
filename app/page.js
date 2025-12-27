"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";

import { HiMenu } from "react-icons/hi";

import ThemeToggle from "../components/ThemeToggle";
import ResponsiveNav from "../components/ResponsiveNav";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import projects from "../data/projects";

/* =========================
   NAV SECTIONS
========================= */
const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/* =========================
   DATA
========================= */
const skills = [
  "Java",
  "Spring Boot",
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "Python",
];

const experiences = [
  {
    company: "Manava Bharati Heritage School",
    role: "10th Grade (Secondary)",
    duration: "2018 — 2019",
    description: "Early academic foundation and exposure to computing.",
  },
  {
    company: "Kishan Inter College",
    role: "12th Grade (Higher Secondary)",
    duration: "2020 — 2021",
    description: "Strong focus on Mathematics and Physics.",
  },
  {
    company: "AMC Engineering College, Bangalore",
    role: "B.E. — Computer Science",
    duration: "2021 — 2025",
    description: "Hands-on projects in backend and full-stack development.",
  },
  {
    company: "Interstech Pvt Ltd",
    role: "Full-Stack Web Developer (Intern)",
    duration: "Internship",
    description: "Built features using React & Node.js, fixed bugs, deployments.",
  },
];

export default function Home() {
  const containerRef = useRef(null);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const resumeUrl = "/assets/Rishu_Resume.pdf";

  /* =========================
     SCROLL HANDLER
  ========================= */
  const scrollTo = (id) => {
    const el = containerRef.current?.querySelector(
      `[data-section="${id}"]`
    );
    el?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  /* =========================
     ACTIVE SECTION TRACKING
  ========================= */
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(e.target.dataset.section);
          }
        });
      },
      { root, threshold: 0.55 }
    );

    root.querySelectorAll("[data-section]").forEach((sec) =>
      observer.observe(sec)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen flex overflow-hidden bg-[var(--bg-main)]">
      {/* =========================
          LEFT SIDEBAR (DESKTOP)
      ========================= */}
      <aside className="hidden lg:flex w-[350px] p-6 sticky top-0 h-screen">
        <div className="glass-card w-full rounded-3xl p-6 flex flex-col items-center text-center">
          <div className="w-36 h-36 rounded-full overflow-hidden 
                ring-4 ring-purple-500/30 
                transition-transform duration-300 hover:scale-[1.05]">
          <Image
            src="/profile.png"
            alt="Rishu Bhardwaj"
            width={300}
            height={300}
            className="object-cover"
          />
        </div>


          <h2 className="mt-5 text-2xl font-extrabold">
            Rishu{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              Bhardwaj
            </span>
          </h2>

          <p className="text-sm text-[color:var(--text-muted)] mt-1">
            Software Engineer • Full-Stack
          </p>

          <p className="mt-4 text-sm text-[color:var(--text-muted)] leading-relaxed text-center">
            Computer Science graduate focused on backend and full-stack development.
            I enjoy building reliable applications, working with APIs, databases,
            and clean user interfaces. Actively seeking opportunities to grow as a
            software developer.
          </p>



          <div className="flex gap-5 mt-4 text-xl">
            <a
              href="https://github.com/rishubhardwaj1"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-transform duration-200 hover:scale-110 hover:text-slate-200"
            >
              <FaGithub />
            </a>


            <a
              href="https://www.linkedin.com/in/rishu-bhardwaj/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-transform duration-200 hover:scale-110 hover:text-blue-400"
            >
              <FaLinkedin />
            </a>


            <a
              href="https://x.com/rishu_bhardwaj1"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-colors duration-200 hover:scale-110 hover:text-white-400"
            >
              <FaXTwitter />
            </a>

            <a
              href="https://leetcode.com/u/Rishu_bhardwaj1/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-colors duration-200 hover:scale-110 hover:text-[#FFA116]"
            >
              <SiLeetcode />
            </a>

            <a
              href="https://www.instagram.com/rishu.rajput._/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition-colors duration-200 hover:scale-110 hover:text-pink-400"
            >
              <FaInstagram />
            </a>
          </div>

          <a
            href="https://drive.google.com/file/d/1nbHwiTRt9ilFEfPWPv_xmZT_8Cl6uJ11/view"
            target="_blank"
            rel="noreferrer"
            className="mt-5 px-6 py-2.5 rounded-full glass-accent text-sm font-semibold
                      transition-all duration-200
                      hover:scale-[1.04]
                      hover:shadow-[0_10px_30px_rgba(168,85,247,0.35)]"
          >
            Resume
          </a>

        </div>
      </aside>

      {/* =========================
          RIGHT CONTENT
      ========================= */}
      <div
        ref={containerRef}
        className="flex-1 h-screen overflow-y-auto scroll-smooth pt-16 md:pt-0"
      >
        {/* =========================
            TOP NAV (DESKTOP)
        ========================= */}
        <div className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 items-center gap-4">
          <nav className="flex gap-1 bg-black/30 backdrop-blur-xl px-3 py-2 rounded-full border border-white/10">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`px-4 py-1.5 rounded-full text-sm transition ${
                  active === s.id
                    ? "bg-gradient-to-r from-purple-400 to-pink-400 text-black font-semibold"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <ThemeToggle />

          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden p-2 rounded-full glass-card"
          >
            <HiMenu />
          </button>
        </div>

        {/* =========================
            MOBILE TOP BAR
        ========================= */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-black/70 backdrop-blur-xl border-b border-white/10">
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 rounded-lg bg-white/10"
          >
            <HiMenu size={20} />
          </button>

          <span className="text-sm font-semibold">Rishu Bhardwaj</span>
          <ThemeToggle />
        </div>
{/* =========================
    HOME
========================= */}
<section
  data-section="home"
  className="min-h-screen flex flex-col justify-center px-6 md:px-10 lg:px-16 text-center"
>
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="max-w-4xl mx-auto md:max-w-3xl lg:max-w-4xl"
  >
          {/* =========================
          MOBILE / TABLET PROFILE CARD
          (hidden on desktop)
      ========================= */}
      <div className="lg:hidden w-full flex justify-center mb-12">
        <div className="flex flex-col items-center text-center max-w-sm">
          {/* Profile Image */}
          <div className="w-28 h-28 rounded-full overflow-hidden ring-4 ring-purple-500/30 mb-4">
            <Image
              src="/profile.png"
              alt="Rishu Bhardwaj"
              width={200}
              height={200}
              className="object-cover"
              priority
            />
          </div>

          {/* Name */}
          <h2 className="text-xl font-extrabold leading-tight">
            Rishu{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
              Bhardwaj
            </span>
          </h2>

          {/* Role */}
          <p className="text-sm text-[color:var(--text-muted)] mt-1">
            Software Engineer • Full-Stack
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 mt-4 text-xl text-slate-400">
            <a
              href="https://github.com/rishubhardwaj1"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-200"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rishu-bhardwaj/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#0A66C2] transition-colors duration-200"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://x.com/rishu_bhardwaj1"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors duration-200"
            >
              <FaXTwitter />
            </a>

            <a
              href="https://leetcode.com/u/Rishu_bhardwaj1/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FFA116] transition-colors duration-200"
            >
              <SiLeetcode />
            </a>

            <a
              href="https://www.instagram.com/rishu.rajput._/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E1306C] transition-colors duration-200"
            >
              <FaInstagram />
            </a>
          </div>

          {/* Resume Button */}
                    <a
              href="https://drive.google.com/file/d/1nbHwiTRt9ilFEfPWPv_xmZT_8Cl6uJ11/view"
              target="_blank"
              rel="noreferrer"
              className="mt-5 px-6 py-2.5 rounded-full glass-accent text-sm font-semibold
                        transition-all duration-200
                        hover:scale-[1.04]
                        hover:shadow-[0_10px_30px_rgba(168,85,247,0.35)]"
            >
              Resume
            </a>
        </div>
      </div>


    {/* =========================
        HERO TEXT
    ========================= */}
    <p className="text-xs tracking-[0.35em] uppercase text-[color:var(--text-muted)] mb-4">
  Software Developer
</p>


    <h1 className="font-extrabold leading-tight text-3xl sm:text-4xl md:text-4xl lg:text-5xl">
                    I build{" "}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                      reliable full-stack
                    </span>{" "}
                    applications with strong backend foundations.
     </h1>

          <p className="mt-5 md:mt-6 text-sm md:text-base text-[color:var(--text-muted)]">
        Focused on backend development, clean user interfaces, and writing code that scales in real-world projects.
      </p>
  </motion.div>
</section>
          {/* =========================
    PROJECTS
    ========================= */}
    <section
      data-section="projects"
      className="px-6 py-24 md:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center text-slate-900 dark:text-white">
        Projects
        </h2>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2">
      {projects.map((project, index) => (
        <ProjectCard key={index} project={project} />
      ))}
    </div>
  </div>
</section>

        {/* =========================
            SKILLS
        ========================= */}
        <section data-section="skills" className="px-6 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-10">Skills</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {skills.map((s) => (
                <div
                  key={s}
                  className="glass-card rounded-xl py-4 text-sm font-medium"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================
            EXPERIENCE
        ========================= */}
        <section data-section="experience" className="px-6 py-24">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">Experience</h2>

            <div className="relative mt-10 pl-8">
              <div className="absolute left-[14px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/40 via-purple-400/40 to-transparent" />

              {[...experiences].reverse().map((e, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative mb-12"
                >
                  <div className="absolute left-[6px] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />

                  <div className="ml-10 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-semibold">{e.company}</h3>
                      <span className="text-xs text-[color:var(--text-muted)]">
                        {e.duration}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{e.role}</p>
                    <p className="mt-3 text-sm text-[color:var(--text-muted)]">
                      {e.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================
            CONTACT
        ========================= */}
        <section data-section="contact" className="px-6 py-24">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Contact</h2>
              <p className="text-[color:var(--text-muted)] mb-6">
                Email me at{" "}
                <Link href="mailto:rishu0106singh@gmail.com">
                  <span className="text-cyan-400">
                    rishu0106singh@gmail.com
                  </span>
                </Link>
              </p>

              <div className="glass-card rounded-xl p-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <div className="h-24" />
      </div>

      {/* =========================
          MOBILE NAV
      ========================= */}
      <ResponsiveNav
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        scrollTo={scrollTo}
      />
    </main>
  );
}

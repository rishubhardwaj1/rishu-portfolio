"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ThemeToggle from "../components/ThemeToggle";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import projects from "../data/projects";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { useState, useMemo } from "react";
import ResponsiveNav from "../components/ResponsiveNav";
import { FaHome, FaProjectDiagram, FaBriefcase, FaEnvelope } from "react-icons/fa";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [filterTag, setFilterTag] = useState(null);

  const navItems = [
    { id: "home", label: "Home", icon: <FaHome />, href: "#home" },
    { id: "projects", label: "Projects", icon: <FaProjectDiagram />, href: "#projects" },
    { id: "experience", label: "Experience", icon: <FaBriefcase />, href: "#experience" },
    { id: "contact", label: "Contact Me", icon: <FaEnvelope />, href: "#contact" },
  ];

  // filtered projects by tag (if set)
  const filteredProjects = useMemo(() => {
    if (!filterTag) return projects;
    return projects.filter((p) => Array.isArray(p.tags) && p.tags.includes(filterTag));
  }, [filterTag]);

  return (
    <main id="home" className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      {/* HEADER */}
      <header className="sticky top-0 z-20 backdrop-blur bg-slate-50/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <span className="font-bold tracking-tight">
            Rishu <span className="text-cyan-500">Bhardwaj</span>
          </span>

          {/* Desktop Nav (we keep hidden on small and show ResponsiveNav instead) */}
          <div className="hidden sm:flex items-center gap-6">
            <nav className="flex gap-4 text-sm items-center">
              <a
                href="#projects"
                onClick={() => setActiveNav("projects")}
                className="hover:text-cyan-400"
              >
                Projects
              </a>
              <a href="#skills" onClick={() => setActiveNav("skills")} className="hover:text-cyan-400">
                Skills
              </a>
              <a href="#contact" onClick={() => setActiveNav("contact")} className="hover:text-cyan-400">
                Contact
              </a>
            </nav>

            <div className="flex gap-3 ml-4">
              <a
                href="https://github.com/rishubhardwaj1"
                className="text-xl hover:text-cyan-400"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/rishu-bhardwaj/"
                className="text-xl hover:text-cyan-400"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="sm:hidden">
              <button
                className="text-2xl"
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
              >
                {open ? <HiX /> : <HiMenu />}
              </button>
            </div>

            {/* Theme toggle */}
            <ThemeToggle />
          </div>
        </div>

        {/* ResponsiveNav - visible on md+ as compact/label nav and on small screens as icons-only */}
        <div className="max-w-5xl mx-auto px-4 pb-3 hidden md:block">
          <ResponsiveNav
            items={navItems}
            active={activeNav}
            onSelect={(id) => {
              setActiveNav(id);
              // If the nav item has an anchor, scroll will happen inside ResponsiveNav
            }}
          />
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="sm:hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
            <nav className="flex flex-col gap-4 px-4 py-4 text-sm">
              {navItems.map((n) => (
                <a
                  key={n.id}
                  href={n.href}
                  onClick={() => {
                    setActiveNav(n.id);
                    setOpen(false);
                  }}
                  className="hover:text-cyan-400"
                >
                  {n.label}
                </a>
              ))}

              <div className="flex gap-4 mt-2 text-xl">
                <a
                  href="https://github.com/rishubhardwaj1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/rishu-bhardwaj/"
                  className="hover:text-cyan-400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin />
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-4 py-16 grid md:grid-cols-[2fr,1.3fr] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-[720px]"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500 mb-3">Software Developer</p>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Transforming vision into{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]">
               reliable, scalable software.
            </span>

          </h1>

          <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-[60ch]">
            I&apos;m Rishu — a Computer Science graduate focused on building robust, maintainable systems.
            I design backend services with Java and Spring, build user-focused apps using the MERN stack,
            and use Python for automation and prototyping. Currently seeking a Software Engineer role where
            I can ship reliable, scalable features and learn from strong engineering teams.
          </p>

          <div className="flex flex-wrap gap-3">
            
            <motion.a
              whileHover={{ scale: 1.20 }}
              whileTap={{ scale: 1.02 }}
              href="https://drive.google.com/file/d/1nbHwiTRt9ilFEfPWPv_xmZT_8Cl6uJ11/view?usp=drive_link"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white text-sm font-medium shadow-md"
            >
              Resume
            </motion.a>

            
          </div>
        </motion.div>

        {/* PROFILE WITH STUDIO LIGHT */}
        <motion.div
          whileHover={{ scale: 1.09 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.09 }}
          className="flex justify-center"
        >
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Glow + rim */}
            <div className="absolute inset-0 rounded-full pointer-events-none">
              <div
                className="absolute -inset-2 rounded-full blur-3xl"
                style={{ boxShadow: "0 0 60px rgba(147, 16, 187, 0.18)" }}
              />
              <div className="absolute inset-0 rounded-full border-8 border-white/80 dark:border-slate-900/70" />
            </div>

            {/* image container (clipped) */}
            <motion.div
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-56 h-56 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-200 dark:bg-slate-800"
              style={{ zIndex: 10 }}
            >
              <Image
                src="/profile.png"
                alt="Rishu Bhardwaj — Profile"
                width={260}
                height={260}
                className="object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* I build section — enhanced */}
      <section className="max-w-5xl mx-auto px-4 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          whileHover={{ y: -6, boxShadow: "0 18px 50px rgba(65, 12, 83, 0.45)" }}
          className="
            relative
            rounded-3xl
            p-6 md:p-8
            border
            border-slate-200/10 dark:border-white/8
            bg-white/90 dark:bg-slate-900/50
            shadow-[0_8px_24px_rgba(2,6,23,0.18)]
            transition-all
            overflow-hidden
          "
        >
          {/* decorative radial lights */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 -top-10 w-48 h-48 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 60% 60%, rgba(89, 38, 207, 0.06), rgba(110, 65, 216, 0.87) 35%, transparent 60%)",
              filter: "blur(29px)",
              zIndex: 0,
            }}
          />

          <div
            aria-hidden
            className="pointer-events-none absolute -right-14 -bottom-8 w-56 h-56 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 60% 60%, rgba(89, 38, 207, 0.06), rgba(110, 65, 216, 0.87) 35%, transparent 60%)",
              filter: "blur(36px)",
              zIndex: 0,
            }}
          />

          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.02))", mixBlendMode: "overlay", zIndex: 1 }} />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-start">
            {/* LEFT */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.25em] text-slate-500 dark:text-slate-400 mb-3">
                WHAT I LIKE TO BUILD
              </p>

              <h2 className="text-lg md:text-2xl font-bold leading-snug text-slate-900 dark:text-white">
                I build backend-driven web apps,
                <span className="text-cyan-500 dark:text-teal-400 block">design reliable APIs,</span>
                and ship full-stack products that actually work.
              </h2>
            </div>

            {/* RIGHT */}
            <div className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="mb-4">
                Focused on <span className="font-semibold text-slate-900 dark:text-white">Java + Spring</span>,
                the <span className="font-semibold text-slate-900 dark:text-white">MERN</span> stack, and
                <span className="font-semibold text-slate-900 dark:text-white"> Python</span> — building
                production-grade systems with reliability and scale in mind.
              </p>

              <div className="flex flex-wrap gap-3 mt-2">
                {["Java", "Spring Boot", "React", "Next.js", "Node.js", "MongoDB"].map((tech) => (
                  <motion.button
                    key={tech}
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setFilterTag((t) => (t === tech ? null : tech))}
                    className={`
                      px-3 py-1.5 rounded-full text-xs md:text-sm transition
                      ${filterTag === tech
                        ? "bg-cyan-500/10 border border-cyan-400 text-cyan-300"
                        : "bg-slate-100 border border-slate-200 text-slate-700 dark:bg-slate-800/30 dark:border-white/10 dark:text-slate-300"}
                    `}
                  >
                    {tech}
                  </motion.button>
                ))}
              </div>

              {filterTag && (
                <div className="mt-3">
                  <button
                    onClick={() => setFilterTag(null)}
                    className="text-sm underline text-slate-600 dark:text-slate-300"
                  >
                    Clear filter ({filterTag})
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-6">Featured Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((p, i) => (
            <a
              key={i}
              href={p.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <ProjectCard project={p} />
            </a>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-4 py-12 bg-slate-100 dark:bg-slate-900 rounded-3xl my-8">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h3 className="font-medium mb-2">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {["Java", "JavaScript", "Python"].map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Frameworks & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["Spring Boot", "React", "Next.js", "Node.js", "Express", "Tailwind CSS"].map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-2">Databases & AI</h3>
            <div className="flex flex-wrap gap-2">
              {["MongoDB", "PostgreSQL", "Computer Vision", "AI/ML"].map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-5xl mx-auto px-4 py-12 mb-10">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          Interested in working together? Drop a message using the form below or email me at{" "}
          <Link href="mailto:rishu0106singh@gmail.com">
            <span className="text-cyan-500">rishu0106singh@gmail.com</span>
          </Link>.
        </p>
        <ContactForm />
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Rishu Bhardwaj. All rights reserved.
      </footer>
    </main>
  );
}

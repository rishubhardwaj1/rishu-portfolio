"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaDownload } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLeetcode, SiSpringboot, SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiPython } from "react-icons/si";
import { BsArrowUp, BsCodeSlash } from "react-icons/bs";

import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import ContactForm from "../components/ContactForm";
import projects from "../data/projects";

/* =========================
   DATA
========================= */
const skills = [
  { name: "Java", icon: BsCodeSlash, level: 90, category: "Backend" },
  { name: "Spring Boot", icon: SiSpringboot, level: 85, category: "Backend" },
  { name: "React", icon: SiReact, level: 88, category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, level: 82, category: "Frontend" },
  { name: "Node.js", icon: SiNodedotjs, level: 80, category: "Backend" },
  { name: "MongoDB", icon: SiMongodb, level: 75, category: "Database" },
  { name: "Python", icon: SiPython, level: 78, category: "Backend" },
];

const experiences = [
  {
    company: "AMC Engineering College, Bangalore",
    role: "B.E. — Computer Science",
    duration: "2021 — 2025",
    description: "Hands-on projects in backend and full-stack development. Built strong foundations in data structures, algorithms, and software engineering.",
  },
  {
    company: "Interstech Pvt Ltd",
    role: "Full-Stack Web Developer (Intern)",
    duration: "Internship",
    description: "Built features using React & Node.js, fixed bugs, and assisted with deployments. Gained real-world experience in agile development.",
  },
  {
    company: "Kishan Inter College",
    role: "12th Grade (Higher Secondary)",
    duration: "2020 — 2021",
    description: "Strong focus on Mathematics and Physics. Developed analytical and problem-solving skills.",
  },
  {
    company: "Manava Bharati Heritage School",
    role: "10th Grade (Secondary)",
    duration: "2018 — 2019",
    description: "Early academic foundation and exposure to computing. First introduction to programming concepts.",
  },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/rishubhardwaj1", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/rishu-bhardwaj-0106-rb/", label: "LinkedIn" },
  { icon: FaXTwitter, href: "https://x.com/rishu_bhardwaj1", label: "Twitter" },
  { icon: SiLeetcode, href: "https://leetcode.com/u/Rishu_bhardwaj1/", label: "LeetCode" },
  { icon: FaInstagram, href: "https://www.instagram.com/rishu.rajput._/", label: "Instagram" },
];

const roles = [
  "Full-Stack Developer",
  "Backend Engineer",
  "Java Developer",
  "React Developer",
];

export default function Home() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [activeSkillCategory, setActiveSkillCategory] = useState("All");

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Get unique categories
  const skillCategories = ["All", ...new Set(skills.map(s => s.category))];

  // Filter skills by category
  const filteredSkills = activeSkillCategory === "All"
    ? skills
    : skills.filter(s => s.category === activeSkillCategory);

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing
          if (displayedText.length < currentRole.length) {
            setDisplayedText(currentRole.slice(0, displayedText.length + 1));
            setTypingSpeed(100);
          } else {
            // Finished typing, wait then start deleting
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          // Deleting
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, -1));
            setTypingSpeed(50);
          } else {
            // Finished deleting, move to next role
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex, typingSpeed]);

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
      observer.observe(el);
    });

    // Skill bars animation
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll(".skill-bar-fill");
            fills.forEach((fill) => {
              fill.style.width = fill.dataset.width;
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    const skillsSection = document.getElementById("skills-section");
    if (skillsSection) {
      skillObserver.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.querySelector(`[data-section="${id}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] relative" style={{ zIndex: 1 }}>
      {/* Background Effects - Cosmic Aurora */}
      <div className="aurora-bg" style={{ zIndex: 0 }} />
      <div className="particle-bg" style={{ zIndex: 0 }} />
      <div className="dot-grid" style={{ zIndex: 0 }} />

      {/* Navbar - on top */}
      <Navbar />

      {/* =========================
          HERO SECTION
      ========================= */}
      <section
        ref={heroRef}
        data-section="home"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 sm:pt-24 lg:pt-28 animated-gradient"
        style={{ zIndex: 1, isolation: 'isolate' }}
      >
        {/* Hero gradient glow overlay - Aurora effect */}
        <div className="hero-gradient absolute inset-0 pointer-events-none" style={{ zIndex: -1 }} />

        {/* Floating cosmic orbs - Unique visual element */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent)]/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--accent-secondary)]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="container max-w-4xl mx-auto text-center relative"
          style={{ zIndex: 10 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card"
          >
            <span className="w-2 h-2 bg-[var(--success)] rounded-full animate-pulse" />
            <span className="text-sm text-[var(--text-secondary)]">Available for opportunities</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <span className="text-white">Hi, I&apos;m </span>
            <span className="text-gradient font-extrabold">Rishu Bhardwaj</span>
          </motion.h1>

          {/* Typewriter Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium mb-6 min-h-[3rem] sm:min-h-[3.5rem] flex items-center justify-center px-2"
          >
            <span className="text-[var(--text-secondary)]">I build </span>
            <span className="text-[var(--accent)] mx-2 min-w-[150px] sm:min-w-[180px] md:min-w-[200px] text-left break-words">
              {displayedText}
              <span className="typewriter-cursor" />
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            Computer Science graduate focused on backend and full-stack development.
            I create reliable applications with clean code and thoughtful user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="btn btn-primary w-full sm:w-auto"
            >
              View Projects
              <BsCodeSlash />
            </button>
            <a
              href="https://drive.google.com/file/d/13qnqdpoOsfdjBPCi9o2Gu4lX9Bn01UyU/view?usp=sharing"
              target="_blank"
              rel="noreferrer"

              className="btn btn-secondary w-full sm:w-auto"
            >
              Download Resume
              <FaDownload />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center gap-4 mt-12"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="social-icon"
                aria-label={social.label}
              >
                <social.icon />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-[var(--border)] rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* =========================
          ABOUT SECTION
      ========================= */}
      <section
        data-section="about"
        className="section bg-[var(--bg-secondary)]"
      >
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              className="reveal-left flex justify-center lg:justify-start"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-[var(--success)] rounded-2xl opacity-20 blur-2xl" />
                <div className="relative w-full h-full rounded-2xl overflow-hidden glass-card">
                  <Image
                    src="/profile.png"
                    alt="Rishu Bhardwaj"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              className="reveal-right"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="mb-6">
                About <span className="text-gradient">Me</span>
              </h2>
              <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                I&apos;m a Computer Science graduate from AMC Engineering College, Bangalore,
                with a passion for building robust full-stack applications. My journey
                in software development started with curiosity about how things work,
                and has evolved into a career focused on creating scalable, efficient solutions.
              </p>
              <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
                I specialize in Java, Spring Boot, and modern JavaScript frameworks like
                React and Next.js. I believe in writing clean, maintainable code and
                continuously learning new technologies to solve complex problems.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-card p-4 text-center">
                  <div className="text-3xl font-bold text-[var(--accent)] mb-1">4+</div>
                  <div className="text-xs text-[var(--text-secondary)]">Years Learning</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-3xl font-bold text-[var(--accent)] mb-1">10+</div>
                  <div className="text-xs text-[var(--text-secondary)]">Projects Built</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-3xl font-bold text-[var(--accent)] mb-1">1</div>
                  <div className="text-xs text-[var(--text-secondary)]">Internship</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================
          SKILLS SECTION
      ========================= */}
      <section
        id="skills-section"
        data-section="skills"
        className="section"
      >
        <div className="container">
          <motion.h2
            className="text-center mb-4 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h2>
          <motion.p
            className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-8 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Technologies and tools I use to bring ideas to life
          </motion.p>

          {/* Category Filter Buttons */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {skillCategories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveSkillCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSkillCategory === category
                    ? "bg-[var(--accent)] text-[var(--bg-primary)] shadow-lg shadow-[var(--accent-glow)] scale-105"
                    : "glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="popLayout">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="glass-card p-5 reveal group relative overflow-hidden"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ delay: index * 0.08, duration: 0.5, type: "spring", stiffness: 100 }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                  boxShadow: "0 25px 50px rgba(0, 245, 255, 0.2)",
                  borderColor: "rgba(0, 245, 255, 0.6)"
                }}
                layout
              >
                {/* Animated background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-[var(--success)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 border-2 border-[var(--accent)]/30 rounded-2xl blur-md" />
                </div>

                <motion.div
                  className="flex items-center gap-3 mb-3 relative z-10"
                  whileHover={{ scale: 1.15, x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    initial={{ rotate: -15, scale: 0.5, opacity: 0 }}
                    whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1 + 0.2,
                      type: "spring",
                      stiffness: 200,
                      damping: 15
                    }}
                    className="relative"
                  >
                    {/* Icon glow effect */}
                    <div className="absolute inset-0 bg-[var(--accent)]/30 blur-lg rounded-full" />
                    <skill.icon className="text-2xl text-[var(--accent)] relative z-10" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-[var(--accent)] transition-colors">{skill.name}</h3>
                    <motion.span
                      className="text-xs text-[var(--text-muted)]"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {skill.category}
                    </motion.span>
                  </div>
                </motion.div>
                <div className="skill-bar overflow-hidden relative z-10">
                  <motion.div
                    className="skill-bar-fill relative"
                    initial={{ width: 0, opacity: 0.3 }}
                    whileInView={{ width: `${skill.level}%`, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.1 + 0.4,
                      duration: 1.5,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    style={{
                      background: "linear-gradient(90deg, var(--accent), var(--accent-secondary), var(--success))",
                      boxShadow: "0 0 20px rgba(0, 245, 255, 0.6), inset 0 0 10px rgba(0, 245, 255, 0.2)"
                    }}
                  >
                    {/* Animated shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </motion.div>
                </div>
                <motion.div
                  className="text-right text-xs text-[var(--text-muted)] mt-1 relative z-10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.6 }}
                >
                  <motion.span
                    className="inline-block group-hover:text-[var(--accent)] transition-colors"
                    whileHover={{ scale: 1.2 }}
                  >
                    {skill.level}%
                  </motion.span>
                </motion.div>

                {/* Particle sparkle effect on hover */}
                <motion.div
                  className="absolute top-2 right-2 w-1 h-1 bg-[var(--accent)] rounded-full opacity-0 group-hover:opacity-100"
                  animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear"
                  }}
                />
              </motion.div>
            ))}
          </div>
          </AnimatePresence>
        </div>
      </section>

      {/* =========================
          PROJECTS SECTION
      ========================= */}
      <section
        data-section="projects"
        className="section bg-[var(--bg-secondary)]"
      >
        <div className="container">
          <motion.h2
            className="text-center mb-4 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <motion.p
            className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            A selection of projects that showcase my skills and passion for development
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          EXPERIENCE SECTION
      ========================= */}
      <section
        data-section="experience"
        className="section"
      >
        <div className="container max-w-4xl mx-auto">
          <motion.h2
            className="text-center mb-4 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Experience & <span className="text-gradient">Education</span>
          </motion.h2>
          <motion.p
            className="text-center text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            My journey through education and professional experience
          </motion.p>

          <div className="timeline">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="timeline-item reveal-left group"
                initial={{ opacity: 0, x: -60, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2, margin: "-100px" }}
                transition={{
                  delay: index * 0.2,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 80,
                  damping: 20
                }}
                whileHover={{
                  x: 15,
                  scale: 1.03,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
              >
                <motion.div
                  className="glass-card p-6 relative overflow-hidden group/card"
                  whileHover={{
                    borderColor: "rgba(0, 245, 255, 0.6)",
                    boxShadow: "0 0 60px rgba(0, 245, 255, 0.25)",
                  }}
                >
                  {/* Animated gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 via-transparent to-[var(--success)]/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Sliding border effect */}
                  <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
                    <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent" />
                    <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--accent)] to-transparent" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 relative z-10">
                    <motion.h3
                      className="font-semibold text-lg text-white group-hover/card:text-[var(--accent)] transition-colors flex items-center gap-2"
                      whileHover={{ x: 8 }}
                    >
                      {exp.role}
                      {/* Arrow icon appears on hover */}
                      <motion.span
                        className="text-[var(--accent)] opacity-0 group-hover/card:opacity-100 transition-opacity"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                      >
                        →
                      </motion.span>
                    </motion.h3>
                    <motion.span
                      className="text-sm text-[var(--accent)] font-mono bg-[var(--accent)]/10 px-3 py-1 rounded-full border border-[var(--accent)]/20"
                      initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.2 + 0.3,
                        type: "spring",
                        stiffness: 200
                      }}
                      whileHover={{
                        scale: 1.1,
                        boxShadow: "0 0 20px rgba(0, 245, 255, 0.4)"
                      }}
                    >
                      {exp.duration}
                    </motion.span>
                  </div>
                  <motion.div
                    className="text-[var(--accent-secondary)] mb-2 flex items-center gap-2 relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.2 }}
                  >
                    <motion.div
                      className="w-2.5 h-2.5 bg-[var(--success)] rounded-full relative"
                      animate={{
                        scale: [1, 1.3, 1],
                        boxShadow: [
                          "0 0 0 0 rgba(52, 211, 153, 0.4)",
                          "0 0 0 10px rgba(52, 211, 153, 0)",
                          "0 0 0 0 rgba(52, 211, 153, 0)"
                        ]
                      }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                    />
                    <span className="font-medium">{exp.company}</span>
                  </motion.div>
                  <motion.p
                    className="text-[var(--text-secondary)] text-sm leading-relaxed relative z-10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                  >
                    {exp.description}
                  </motion.p>

                  {/* Corner accent on hover */}
                  <motion.div
                    className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: "radial-gradient(circle at top right, rgba(0, 245, 255, 0.2), transparent 70%)"
                    }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          CONTACT SECTION
      ========================= */}
      <section
        data-section="contact"
        className="section bg-[var(--bg-secondary)]"
      >
        <div className="container max-w-2xl mx-auto">
          <motion.h2
            className="text-center mb-4 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.p
            className="text-center text-[var(--text-secondary)] mb-8 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Have a question or want to work together? I&apos;d love to hear from you.
          </motion.p>

          <motion.div
            className="glass-card p-6 md:p-8 reveal"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center justify-center gap-4 mt-10 reveal"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label={social.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon />
              </motion.a>
            ))}
          </motion.div>

          {/* Email */}
          <motion.div
            className="text-center mt-8 reveal"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <a
              href="mailto:rishu0106singh@gmail.com"
              className="text-[var(--accent)] hover:underline text-lg"
            >
              rishu0106singh@gmail.com
            </a>
          </motion.div>
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================= */}
      <footer className="py-8 border-t border-[var(--border)]">
        <div className="container text-center">
          <p className="text-[var(--text-secondary)] text-sm">
            © {new Date().getFullYear()} Rishu Bhardwaj. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </main>
  );
}

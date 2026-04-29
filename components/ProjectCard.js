"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Tech stack mapping for badges
const techStackColors = {
  Java: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Spring Boot": "bg-green-500/20 text-green-400 border-green-500/30",
  React: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  "Next.js": "bg-white/20 text-white border-white/30",
  "Node.js": "bg-green-600/20 text-green-500 border-green-600/30",
  MongoDB: "bg-green-400/20 text-green-300 border-green-400/30",
  Python: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Django: "bg-green-700/20 text-green-400 border-green-700/30",
  Laravel: "bg-red-500/20 text-red-400 border-red-500/30",
  MySQL: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  PostgreSQL: "bg-blue-600/20 text-blue-400 border-blue-600/30",
  TypeScript: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  JavaScript: "bg-yellow-400/20 text-yellow-300 border-yellow-400/30",
};

export default function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);

  // 3D tilt effect motion values
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const zIndex = useMotionValue(1);

  // Spring physics for smooth movement - adjusted for stronger effect
  const springConfig = { damping: 20, stiffness: 150 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);
  const scaleSpring = useSpring(scale, { damping: 25, stiffness: 200 });

  // Transform for glare effect - enhanced ranges
  const glareOpacity = useTransform(rotateX, [-20, 20], [0.05, 0.5]);
  const rotateZ = useTransform(rotateY, [-20, 20], [-8, 8]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate rotation based on cursor position (max 20 degrees for stronger effect)
    const rotateXValue = ((e.clientY - centerY) / (rect.height / 2)) * -20;
    const rotateYValue = ((e.clientX - centerX) / (rect.width / 2)) * 20;

    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
    scale.set(1.05);
    zIndex.set(50);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    zIndex.set(1);
  };

  // Extract tech stack from project or use defaults
  const getTechStack = () => {
    if (project.techStack) {
      return project.techStack;
    }
    // Infer from description
    const tech = [];
    const desc = project.description.toLowerCase();
    if (desc.includes("django")) tech.push("Django");
    if (desc.includes("laravel")) tech.push("Laravel");
    if (desc.includes("react")) tech.push("React");
    if (desc.includes("node")) tech.push("Node.js");
    if (desc.includes("python")) tech.push("Python");
    if (desc.includes("java")) tech.push("Java");
    if (desc.includes("mongodb")) tech.push("MongoDB");
    if (desc.includes("mysql")) tech.push("MySQL");
    if (tech.length === 0) tech.push("JavaScript");
    return tech;
  };

  const techStack = getTechStack();

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: 0, rotateY: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        type: "spring",
        stiffness: 80,
        damping: 20
      }}
      style={{
        perspective: 1200,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Outer glow container */}
      <div className="relative group">
        {/* Animated ambient glow */}
        <motion.div
          className="absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(0, 245, 255, 0.3), transparent 70%)",
            filter: "blur(40px)"
          }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        />

        {/* Rainbow border effect on hover */}
        <div className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)] via-[var(--accent-secondary)] via-[var(--success)] to-[var(--accent)] opacity-50 blur-sm animate-gradient-shift" />
        </div>

        <motion.a
          href={project.github || "#"}
          target="_blank"
          rel="noreferrer"
          style={{
            rotateX: rotateXSpring,
            rotateY: rotateYSpring,
            rotateZ: rotateZ,
            scale: scaleSpring,
            zIndex: zIndex,
            transform: "translateZ(30px)",
          }}
          className="group/card relative block rounded-2xl overflow-hidden"
        >
          {/* Card Background with enhanced border */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-[var(--bg-card)]/98 to-[var(--bg-card-hover)]/98 backdrop-blur-xl border border-[var(--border)] transition-all duration-500 group-hover:border-[rgba(0,245,255,0.7)] group-hover:shadow-[0_25px_50px_-12px_rgba(0,245,255,0.25)]"
          />

          {/* Inner light ring - appears on hover */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
            <div className="absolute inset-2 border border-[rgba(0,245,255,0.15)] rounded-xl" />
          </div>

          {/* Scanning light effect */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden rounded-2xl"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, transparent 0%, rgba(0, 245, 255, 0.1) 50%, transparent 100%)"
              }}
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear", repeatDelay: 1 }}
            />
          </motion.div>

          {/* Glare Effect */}
          <motion.div
            style={{ opacity: glareOpacity }}
            className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent pointer-events-none z-20"
          />

          {/* Content Container */}
          <div className="relative z-10">
            {/* Image with enhanced effects */}
            <div className="relative w-full h-48 overflow-hidden">
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[var(--bg-card)]/20 to-transparent z-10 opacity-60" />

              {/* Shimmer overlay on hover */}
              <motion.div
                className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(45deg, transparent 30%, rgba(0, 245, 255, 0.2) 50%, transparent 70%)"
                }}
                animate={{
                  backgroundPosition: ["-200% 0", "200% 0"]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />

              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-1"
                loading="lazy"
              />

              {/* Corner accent badges */}
              <div className="absolute top-3 right-3 z-20 flex gap-2">
                <motion.div
                  className="px-2 py-1 text-xs font-medium rounded-md bg-[var(--accent)]/90 text-white backdrop-blur-sm"
                  initial={{ opacity: 0, scale: 0.5, y: -10 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.5 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  Project
                </motion.div>
              </div>
            </div>

            {/* Info section */}
            <div className="relative p-5">
              {/* Title with animated underline */}
              <div className="relative">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover/card:text-[var(--accent)] transition-colors duration-300">
                  {project.title}
                </h3>
                {/* Animated underline on hover */}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-[var(--accent)] to-[var(--success)]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Description */}
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Tech Stack Badges - Enhanced */}
              <div className="flex flex-wrap gap-2 mb-4">
                {techStack.slice(0, 4).map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.4 + i * 0.05 }}
                    className={`px-2.5 py-1.5 text-xs rounded-lg border backdrop-blur-sm transition-all duration-300 cursor-default ${
                      techStackColors[tech] || "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border)]"
                    }`}
                    whileHover={{
                      scale: 1.1,
                      y: -3,
                      boxShadow: "0 10px 20px -5px currentColor"
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Links with enhanced hover effects */}
              <div className="flex items-center gap-4">
                {project.github && (
                  <motion.span
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                    >
                      <FaGithub />
                    </motion.div>
                    <span className="font-medium">Code</span>
                  </motion.span>
                )}
                {project.live && (
                  <motion.span
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--accent)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      whileHover={{ rotate: [0, 45, 0] }}
                      transition={{ duration: 0.3 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.div>
                    <span className="font-medium">Live Demo</span>
                  </motion.span>
                )}
                {!project.github && !project.live && (
                  <motion.span
                    className="text-sm text-[var(--text-muted)]"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.6 }}
                  >
                    More details coming soon
                  </motion.span>
                )}
              </div>
            </div>
          </div>

          {/* Bottom glow bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent)] via-[var(--success)] to-[var(--accent)] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
        </motion.a>

        {/* Enhanced floating shadow beneath card */}
        <motion.div
          className="absolute inset-x-2 bottom-[-8px] h-6 rounded-full blur-2xl -z-10"
          style={{
            background: "radial-gradient(ellipse at center, rgba(0, 245, 255, 0.3) 0%, rgba(0, 255, 136, 0.15) 40%, transparent 70%)",
          }}
          animate={{
            opacity: [0.4, 0.8, 0.4],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}

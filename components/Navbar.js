"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/rishubhardwaj1", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/rishu-bhardwaj-0106-rb/", label: "LinkedIn" },
  { icon: FaXTwitter, href: "https://x.com/rishu_bhardwaj1", label: "Twitter" },
  { icon: FaInstagram, href: "https://www.instagram.com/rishu.rajput._/", label: "Instagram" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update scroll progress bar
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      const progressBar = document.getElementById("scrollProgress");
      if (progressBar) {
        progressBar.style.setProperty("--scroll-progress", `${scrollPercent}%`);
      }

      // Update active section
      const sections = NAV_LINKS.map((link) =>
        document.querySelector(`[data-section="${link.id}"]`)
      );

      const current = sections.findIndex((section) => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
      });

      if (current !== -1) {
        setActiveSection(NAV_LINKS[current].id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle back to top button
  useEffect(() => {
    const backToTop = document.getElementById("backToTop");
    if (backToTop) {
      backToTop.onclick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }

    const handleScroll = () => {
      if (backToTop) {
        if (window.scrollY > 300) {
          backToTop.classList.add("visible");
        } else {
          backToTop.classList.remove("visible");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cursor glow effect (desktop only)
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 1024) return;

    const cursorGlow = document.getElementById("cursorGlow");
    if (!cursorGlow) return;

    const handleMouseMove = (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    const element = document.querySelector(`[data-section="${id}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[rgba(10,10,10,0.95)] backdrop-blur-2xl border-b border-[rgba(0,245,255,0.15)] py-3 shadow-lg shadow-black/20"
            : "bg-transparent py-5"
        }`}
      >
        {/* Animated underline glow on scroll */}
        {isScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-30"
          />
        )}

        <div className="container flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--success)] flex items-center justify-center font-bold text-black text-lg shadow-lg">
              RB
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-bold font-heading text-white">Rishu</span>
              <span className="text-gradient">.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                  activeSection === link.id
                    ? "text-[var(--accent)] bg-[rgba(0,245,255,0.1)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[rgba(255,255,255,0.05)]"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[var(--accent)] rounded-full"
                    style={{ boxShadow: "0 0 10px var(--accent)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[99] lg:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-[300px] bg-[rgba(17,17,17,0.98)] backdrop-blur-2xl border-l border-[var(--border)] z-[100] lg:hidden shadow-2xl shadow-black/50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile menu header with logo */}
              <div className="absolute top-0 left-0 right-0 p-6 border-b border-[var(--border)] flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--success)] flex items-center justify-center font-bold text-black text-lg shadow-lg">
                  RB
                </div>
                <span className="text-xl font-bold font-heading">
                  <span className="text-white">Rishu</span>
                  <span className="text-gradient">.</span>
                </span>
              </div>

              <div className="p-6 pt-24">
                <nav className="space-y-3">
                  {NAV_LINKS.map((link, index) => (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => scrollToSection(link.id)}
                      className={`block w-full text-left px-5 py-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                        activeSection === link.id
                          ? "bg-gradient-to-r from-[var(--accent)]/20 to-[var(--accent)]/10 text-[var(--accent)] border-l-3 border-[var(--accent)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)] border-l-3 border-transparent"
                      }`}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </nav>

                {/* Mobile menu footer with social links */}
                <div className="absolute bottom-6 left-0 right-0 px-6">
                  <div className="flex items-center justify-center gap-3 pt-4 border-t border-[var(--border)]">
                    {socialLinks.slice(0, 4).map((social, index) => (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className="social-icon w-10 h-10 text-lg"
                        aria-label={social.label}
                      >
                        <social.icon />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

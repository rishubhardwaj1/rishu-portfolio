"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { NAV_ITEMS } from "@/constants/navigation";
import { profile } from "@/content";
import { getMonogram } from "@/data/selectors";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";
import Container from "./Container";
import ThemeToggle from "@/components/ui/ThemeToggle";

/**
 * Sticky header: monogram, section nav with scrollspy underline,
 * theme toggle, and a compact mobile menu. Hairline border only
 * appears once the page is scrolled — the hero stays edge-to-edge.
 */
export default function Header() {
  const activeId = useActiveSection();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the viewport grows or Escape is pressed.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-canvas/85 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          {/* Monogram / name */}
          <Link
            href="#main-content"
            className="group flex items-center gap-2.5"
            aria-label={`${profile.name} — back to top`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded bg-ink font-mono text-xs font-semibold text-canvas transition-colors group-hover:bg-accent group-hover:text-accent-contrast">
              {getMonogram()}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block">
              {profile.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Sections"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                data-active={activeId === item.id}
                className={cn(
                  "nav-underline pb-0.5 text-sm transition-colors",
                  activeId === item.id
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={toggle} />

            <a
              href="#contact"
              className="hidden h-9 items-center rounded bg-ink px-4 text-sm font-medium text-canvas transition-colors hover:bg-accent lg:inline-flex"
            >
              Get in touch
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded border border-line text-ink lg:hidden"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path
                    d="M3 3l10 10M13 3L3 13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M2 4.5h12M2 11.5h12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile menu — simple disclosure panel, no animation library */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="border-t border-line bg-canvas lg:hidden"
        >
          <Container>
            <ul className="flex flex-col py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-line py-3.5 text-[0.95rem] last:border-b-0",
                      activeId === item.id
                        ? "font-medium text-accent"
                        : "text-ink-secondary",
                    )}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-xs text-ink-muted">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}

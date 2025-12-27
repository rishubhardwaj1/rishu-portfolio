"use client";

import { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  // Load theme ONCE
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const preferred =
      saved ??
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");

    setTheme(preferred);
    document.documentElement.className = preferred;
  }, []);

  // Apply on change
  useEffect(() => {
    if (!theme) return;
    document.documentElement.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  if (!theme) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="p-2 rounded-full
                 bg-black/20 dark:bg-white/10
                 border border-white/10"
    >
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
}

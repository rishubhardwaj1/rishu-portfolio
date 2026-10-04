"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, PRIMARY_SECTION_ID } from "@/constants/navigation";

/**
 * Scrollspy for the header: returns the id of the section currently
 * crossing the reading line, so the nav can mark it active.
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState<string>(PRIMARY_SECTION_ID);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const onScroll = () => {
      const line = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0].id;

      for (const section of sections) {
        if (section.offsetTop <= line) current = section.id;
      }

      // At the very top, show the primary section.
      if (window.scrollY < 80) current = PRIMARY_SECTION_ID;
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return activeId;
}

"use client";

import { cn } from "@/lib/cn";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger index — siblings animate in sequence (0, 1, 2…). */
  index?: number;
}

/**
 * Wraps any block with the scroll-reveal transition.
 * Respects prefers-reduced-motion (see hooks/useReveal + globals.css).
 */
export default function Reveal({ children, className, index = 0 }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      {children}
    </div>
  );
}

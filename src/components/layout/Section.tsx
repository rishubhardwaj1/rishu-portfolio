import { cn } from "@/lib/cn";
import Container from "./Container";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Alternating background for visual rhythm down the page. */
  tone?: "canvas" | "surface" | "muted";
  /** Accessible label for the landmark, defaults to the id. */
  ariaLabel?: string;
}

/**
 * Section landmark shell: id (anchor target for nav/scrollspy),
 * alternating background tone, and consistent vertical rhythm.
 */
export default function Section({
  id,
  children,
  className,
  tone = "canvas",
  ariaLabel,
}: SectionProps) {
  const toneClasses = {
    canvas: "bg-canvas",
    surface: "bg-surface",
    muted: "bg-surface-muted",
  } as const;

  return (
    <section
      id={id}
      aria-label={ariaLabel ?? id}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20 lg:py-section",
        toneClasses[tone],
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

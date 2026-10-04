import { cn } from "@/lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Narrows the shell for text-heavy sections. */
  size?: "default" | "narrow";
}

/**
 * The one place page width + gutters are decided.
 * Every section wraps its content in this — spacing stays consistent
 * site-wide and changing the measure is a one-line edit.
 */
export default function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "default" ? "max-w-shell" : "max-w-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

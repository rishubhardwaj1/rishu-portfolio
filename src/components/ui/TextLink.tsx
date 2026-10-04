import { cn } from "@/lib/cn";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Show an external-arrow affordance for out-bound links. */
  external?: boolean;
}

/**
 * Inline text link with the shared underline draw-in micro-interaction.
 */
export default function TextLink({
  href,
  children,
  className,
  external,
}: TextLinkProps) {
  const isExternal = external ?? href.startsWith("http");

  return (
    <a
      href={href}
      className={cn(
        "link-underline inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover",
        className,
      )}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {children}
      {isExternal && (
        <svg
          aria-hidden="true"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M3 9L9 3M9 3H4.5M9 3v4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </a>
  );
}

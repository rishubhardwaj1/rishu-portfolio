import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
  className?: string;
  /** Set for anchor semantics; ignored when href is present. */
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  /** Downloads the target when used as a link. */
  download?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-contrast hover:bg-accent-hover active:translate-y-px",
  secondary:
    "border border-line-strong bg-surface text-ink hover:border-ink-muted active:translate-y-px",
  ghost:
    "text-ink-secondary hover:text-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

/**
 * Single button implementation used everywhere (primary/secondary/ghost,
 * as <a> or <button>). Keeps hover/active/focus behaviour in one place.
 */
export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  type = "button",
  disabled,
  onClick,
  download,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded font-medium",
    "transition-[background-color,border-color,color,transform] duration-200 ease-out",
    "disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download || undefined}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

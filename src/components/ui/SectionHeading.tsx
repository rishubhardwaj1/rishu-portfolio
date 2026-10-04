import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Optional supporting line under the title. */
  description?: string;
  /** "left" for editorial two-column layouts, "center" for compact sections. */
  align?: "left" | "center";
  id?: string;
}

/**
 * Shared heading block for every section: mono eyebrow + display title.
 * Typographic consistency here is what makes 9 sections read as one site.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        id={id}
        className="mt-4 font-display text-3xl leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

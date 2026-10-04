import type { SkillGroup } from "@/types";
import Tag from "@/components/ui/Tag";

interface SkillGroupCardProps {
  group: SkillGroup;
}

/**
 * Skill group card: category label + context line + tag list.
 * No percentage bars — tags are honest, scannable, and ATS-friendly.
 */
export default function SkillGroupCard({ group }: SkillGroupCardProps) {
  return (
    <div className="flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <h3 className="text-base font-semibold tracking-tight text-ink">
          {group.label}
        </h3>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {group.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${group.label} skills`}>
        {group.skills.map((skill) => (
          <li key={skill}>
            <Tag>{skill}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}

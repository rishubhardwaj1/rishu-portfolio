import type { CaseStudyMetric } from "@/types";

interface MetricProps {
  metric: CaseStudyMetric;
}

/**
 * Case-study stat block: large value over a quiet label.
 * Used in a row of 3 inside the EventStaff section.
 */
export default function Metric({ metric }: MetricProps) {
  return (
    <div className="border-t border-line-strong pt-4">
      <p className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
        {metric.value}
      </p>
      <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted">
        {metric.label}
      </p>
    </div>
  );
}

import { cn } from "../../../../lib/cn";

export interface MeterProps {
  value: number;
  max?: number;
  label?: string;
  /** Value at/above which the fill turns coral — distinguishes `Meter` (a measurement against a danger threshold) from `ProgressBar` (task completion). */
  dangerAt?: number;
  className?: string;
}

export function Meter({ value, max = 100, label, dangerAt, className }: MeterProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const isDanger = dangerAt !== undefined && value >= dangerAt;

  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex justify-between text-xs text-[var(--color-muted)]">
          <span>{label}</span>
          <span>
            {value}/{max}
          </span>
        </div>
      )}
      <div role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-line-strong)]">
        <div
          className={cn("h-full rounded-full transition-[width] duration-300", isDanger ? "bg-[var(--color-coral)]" : "bg-[var(--color-amber)]")}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

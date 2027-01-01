import { cn } from "../../../../lib/cn";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}

export function ProgressBar({ value, max = 100, label, className }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex justify-between text-xs text-[var(--color-muted)]">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-line-strong)]">
        <div className="h-full rounded-full bg-[var(--color-amber)] transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

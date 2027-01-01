import { cn } from "../../../../lib/cn";

export interface TimeValue {
  hour: number;
  minute: number;
}

export interface TimeFieldProps {
  value: TimeValue;
  onChange: (value: TimeValue) => void;
  className?: string;
  "aria-label"?: string;
}

/** A segmented hour:minute entry, 24-hour clock, each segment clamped on blur. */
export function TimeField({ value, onChange, className, "aria-label": ariaLabel = "Time" }: TimeFieldProps) {
  return (
    <div role="group" aria-label={ariaLabel} className={cn("pui-field flex w-fit items-center gap-1 tabular-nums", className)}>
      <input
        aria-label="Hour"
        value={String(value.hour).padStart(2, "0")}
        onChange={(e) => {
          const n = Number(e.target.value.replace(/\D/g, "").slice(-2));
          onChange({ ...value, hour: Number.isNaN(n) ? 0 : Math.min(23, n) });
        }}
        className="w-6 border-0 bg-transparent p-0 text-center outline-none"
      />
      <span className="text-[var(--color-faint)]">:</span>
      <input
        aria-label="Minute"
        value={String(value.minute).padStart(2, "0")}
        onChange={(e) => {
          const n = Number(e.target.value.replace(/\D/g, "").slice(-2));
          onChange({ ...value, minute: Number.isNaN(n) ? 0 : Math.min(59, n) });
        }}
        className="w-6 border-0 bg-transparent p-0 text-center outline-none"
      />
    </div>
  );
}

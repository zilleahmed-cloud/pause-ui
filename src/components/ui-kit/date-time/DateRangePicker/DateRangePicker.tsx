import { useRef, useState } from "react";
import { RangeCalendar, type DateRange } from "../RangeCalendar/RangeCalendar";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
  "aria-label"?: string;
}

/** A button showing "start – end" that opens a `RangeCalendar` in a popover — closes once both ends are picked. */
export function DateRangePicker({ value, onChange, className, "aria-label": ariaLabel = "Choose date range" }: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, open, () => setOpen(false));

  const label = value.start
    ? `${value.start.toLocaleDateString()} – ${value.end ? value.end.toLocaleDateString() : "…"}`
    : "Select a range";

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="pui-field pui-focus-ring flex min-w-[220px] items-center justify-between text-left"
      >
        <span className={value.start ? "text-[var(--color-paper)]" : "text-[var(--color-faint)]"}>{label}</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--color-muted)]" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-20 mt-2">
          <RangeCalendar
            value={value}
            onChange={(range) => {
              onChange(range);
              if (range.start && range.end) setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}

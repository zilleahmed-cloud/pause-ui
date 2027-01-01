import { useRef, useState } from "react";
import { Calendar } from "../Calendar/Calendar";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  className?: string;
  "aria-label"?: string;
}

/** A button showing the selected date that opens a `Calendar` in a popover — closes on select, outside click, or Escape. */
export function DatePicker({ value, onChange, className, "aria-label": ariaLabel = "Choose date" }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, open, () => setOpen(false));

  return (
    <div ref={ref} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="pui-field pui-focus-ring flex min-w-[160px] items-center justify-between text-left"
      >
        <span className={value ? "text-[var(--color-paper)]" : "text-[var(--color-faint)]"}>
          {value ? value.toLocaleDateString() : "Select a date"}
        </span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[var(--color-muted)]" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div className="absolute z-20 mt-2">
          <Calendar
            value={value}
            onChange={(d) => {
              onChange(d);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
